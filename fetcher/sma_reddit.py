"""Social Media Analytics: Reddit accounts via the Reddit API (OAuth).

Two uses of the one workspace Reddit app (a "web app" at reddit.com/prefs/apps):
  - Listening: an app-only token (client credentials) for Reddit search in the daily collection
    (fetch.src_reddit), more reliable than the unauthenticated JSON endpoints.
  - A brand's own Reddit account: OAuth sign-in (identity, read, history, submit) -> profile, karma,
    followers, the account's posts with score and comments, and posting text or link posts.

Reddit doesn't publish views or reach for posts. Data: /var/lib/sentimeter/sma/<brand>/reddit.json.
Tokens and the app secret live in secrets.json (mode 600) and never leave the server.
"""
import base64, json, os, re, secrets as pysecrets, threading, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timezone

import sma

AUTH = os.environ.get("SENTIMETER_RD_AUTH_URL", "https://www.reddit.com/api/v1/authorize")
TOKEN = os.environ.get("SENTIMETER_RD_TOKEN_URL", "https://www.reddit.com/api/v1/access_token")
API = os.environ.get("SENTIMETER_RD_API_BASE", "https://oauth.reddit.com").rstrip("/")
UA = "web:sentimeter:1.0 (social media reporting by Stark Agency)"
REDIRECT_PATH = "/api/sma/reddit/callback"
SCOPES = "identity read history submit"
STATES = {}
APP_TOKEN = {}


def redirect_uri():
    return sma.PUBLIC_URL + REDIRECT_PATH


def cfg(b):
    return (b or {}).get("reddit") or {}


def key(bid):
    return f"reddit:{bid}"


def _path(bid):
    return sma._p(bid, "reddit.json")


def data(bid):
    return sma._load(_path(bid), {})


def save_data(bid, d):
    sma._save(_path(bid), d, 0o640)


def tok(bid):
    s = sma.secrets_all().get(bid, {}) or {}
    return {"access": s.get("rd_access"), "refresh": s.get("rd_refresh"), "expires": s.get("rd_expires") or 0}


def set_cfg(bid, **kv):
    sma.update_brand_record(bid, lambda r: r.setdefault("reddit", {}).update(kv))


def public(b):
    r = dict(cfg(b))
    t = tok(b["id"])
    r["connected"] = bool(t["refresh"]) and bool(r.get("username"))
    r["syncing"] = key(b["id"]) in sma.SYNCING
    r["client_id"] = sma.app_id("reddit")
    r["has_client_secret"] = bool(sma.app_secret("reddit"))
    r["redirect_uri"] = redirect_uri()
    r["app_mismatch"] = sma.app_mismatch("reddit", r, r["connected"])
    r["can_post"] = r["connected"] and "submit" in str(r.get("granted_scopes") or "").split()
    return r


def summary(d):
    if not d.get("profile"):
        return None
    return {"followers": d["profile"].get("followers"), "karma": d["profile"].get("karma"), "posts": len(d.get("posts") or []), "synced_at": d.get("synced_at")}


def friendly(msg):
    low = str(msg or "").lower()
    if "redirect_uri" in low:
        return "Reddit rejected the redirect URL. In the Reddit app (reddit.com/prefs/apps), set the redirect uri to exactly: " + redirect_uri()
    if "access_denied" in low:
        return "Reddit sign-in was cancelled. Click Connect Reddit again and allow access."
    if "invalid_client" in low or "unauthorized" in low and "401" in low:
        return "Reddit did not recognise the Client ID or secret. Copy both again from reddit.com/prefs/apps and save."
    if "invalid_grant" in low:
        return "Reddit ended the connection. Click Connect Reddit again in Brand settings."
    if "ratelimit" in low:
        return "Reddit is limiting how often this account can post. Try again later. (" + str(msg)[:160] + ")"
    if "subreddit_noexist" in low or "subreddit_notallowed" in low or "no_selfs" in low or "no_links" in low:
        return "Reddit refused the post for this subreddit: " + str(msg)[:200]
    return "Reddit: " + str(msg)[:300]


def _err(e):
    body = e.read().decode(errors="replace")[:600]
    try:
        j = json.loads(body)
        body = j.get("message") or j.get("error_description") or j.get("error") or body
    except Exception:
        pass
    return friendly(f"{body} (HTTP {e.code})")


def _token_post(form):
    basic = base64.b64encode(f"{sma.app_id('reddit')}:{sma.app_secret('reddit') or ''}".encode()).decode()
    req = urllib.request.Request(TOKEN, data=urllib.parse.urlencode(form).encode(),
                                 headers={"Authorization": f"Basic {basic}", "Content-Type": "application/x-www-form-urlencoded", "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            j = json.loads(r.read())
    except urllib.error.HTTPError as e:
        raise RuntimeError(_err(e))
    if j.get("error"):
        raise RuntimeError(friendly(j.get("error")))
    return j


def app_token():
    """App-only token (no user) for reading public Reddit, e.g. search. None when the workspace app isn't set."""
    if not sma.app_id("reddit") or not sma.app_secret("reddit"):
        return None
    if APP_TOKEN.get("access") and APP_TOKEN.get("expires", 0) > time.time():
        return APP_TOKEN["access"]
    j = _token_post({"grant_type": "client_credentials"})
    APP_TOKEN.update(access=j["access_token"], expires=time.time() + int(j.get("expires_in") or 3600) - 120)
    return j["access_token"]


def access_token(bid):
    t = tok(bid)
    if t["access"] and t["expires"] > time.time():
        return t["access"]
    if not t["refresh"]:
        raise RuntimeError("The Reddit connection expired. Click Connect Reddit in Brand settings.")
    j = _token_post({"grant_type": "refresh_token", "refresh_token": t["refresh"]})
    sma.set_secrets(bid, rd_access=j["access_token"], rd_expires=time.time() + int(j.get("expires_in") or 3600) - 120)
    return j["access_token"]


def api(bid, path, params=None, form=None, token=None):
    t = token or access_token(bid)
    url = f"{API}{path}?" + urllib.parse.urlencode({"raw_json": 1, **(params or {})})
    req = urllib.request.Request(url, data=urllib.parse.urlencode(form).encode() if form is not None else None, method="POST" if form is not None else "GET",
                                 headers={"Authorization": f"Bearer {t}", "User-Agent": UA, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        raise RuntimeError(_err(e))


def search(query, sort="new", t="week", limit=100):
    """Reddit search with the app-only token. Raises when the workspace app isn't set."""
    tk = app_token()
    if not tk:
        raise RuntimeError("no Reddit app")
    return api(None, "/search", {"q": query, "sort": sort, "t": t, "limit": limit, "type": "link"}, token=tk)


def start(bid, email):
    if not sma.get_brand(bid):
        raise KeyError("Brand not found")
    if not sma.app_id("reddit") or not sma.app_secret("reddit"):
        raise ValueError("Save the workspace Reddit app (Client ID and secret) under Workspace > Platform apps first.")
    now = time.time()
    for k in [k for k, v in STATES.items() if v["exp"] < now]:
        STATES.pop(k, None)
    state = pysecrets.token_urlsafe(24)
    STATES[state] = {"brand": bid, "email": email, "exp": now + 600}
    q = urllib.parse.urlencode({"client_id": sma.app_id("reddit"), "response_type": "code", "state": state, "redirect_uri": redirect_uri(),
                                "duration": "permanent", "scope": SCOPES})
    return f"{AUTH}?{q}"


def callback(params, email):
    st = STATES.pop(params.get("state", ""), None)
    if not st or st["exp"] < time.time():
        return None, "The Reddit sign-in expired or was started elsewhere. Click Connect Reddit again."
    bid = st["brand"]
    if params.get("error"):
        msg = friendly(params["error"])
        set_cfg(bid, last_error=msg)
        return bid, msg
    try:
        j = _token_post({"grant_type": "authorization_code", "code": params.get("code", ""), "redirect_uri": redirect_uri()})
        sma.set_secrets(bid, rd_access=j["access_token"], rd_expires=time.time() + int(j.get("expires_in") or 3600) - 120, rd_refresh=j.get("refresh_token"))
        me = api(bid, "/api/v1/me", token=j["access_token"])
        set_cfg(bid, username=me.get("name", ""), connected_by=email, connected_at=sma.iso(), granted_scopes=j.get("scope", SCOPES),
                last_error="" if j.get("refresh_token") else "Reddit did not issue a lasting token; click Connect Reddit again.", connected_app_id=sma.app_id("reddit"))
        return bid, None
    except Exception as e:
        set_cfg(bid, last_error=str(e)[:400])
        return bid, str(e)


def disconnect(bid):
    t = tok(bid)
    if t["refresh"]:
        try:   # tell Reddit to revoke it too (best effort)
            basic = base64.b64encode(f"{sma.app_id('reddit')}:{sma.app_secret('reddit') or ''}".encode()).decode()
            urllib.request.urlopen(urllib.request.Request(TOKEN.replace("access_token", "revoke_token"), data=urllib.parse.urlencode(
                {"token": t["refresh"], "token_type_hint": "refresh_token"}).encode(), headers={"Authorization": f"Basic {basic}", "User-Agent": UA}), timeout=15)
        except Exception:
            pass
    sma.set_secrets(bid, rd_access=None, rd_refresh=None, rd_expires=None)
    set_cfg(bid, username="", granted_scopes="", connected_at=None)


def set_subreddit(bid, sr):
    sr = re.sub(r"^(https?://(www\.)?reddit\.com)?/?r/", "", str(sr or "").strip()).strip("/")
    if sr and not re.fullmatch(r"[A-Za-z0-9_]{2,21}", sr):
        raise ValueError("Subreddit names are 2-21 letters, digits or underscores, e.g. kerala.")
    set_cfg(bid, subreddit=sr)


def _day(ts):
    return datetime.fromtimestamp(float(ts or 0), timezone.utc).strftime("%Y-%m-%d")


def _listing(bid, path, pages=3):
    out, after = [], None
    for _ in range(pages):
        q = {"limit": 100, "sort": "new"}
        if after:
            q["after"] = after
        j = api(bid, path, q)
        dd = j.get("data") or {}
        out += [c.get("data") or {} for c in dd.get("children") or []]
        after = dd.get("after")
        if not after:
            break
    return out


def sync(bid, full=False):
    k = key(bid)
    if k in sma.SYNCING:
        raise RuntimeError("A Reddit sync for this brand is already running.")
    sma.SYNCING.add(k)
    t0 = time.time()
    try:
        d = data(bid) or {}
        notes, errors = [], []
        today = datetime.now(timezone.utc).date().isoformat()
        name = cfg(sma.get_brand(bid)).get("username")
        try:
            me = api(bid, "/api/v1/me")
            name = me.get("name") or name
            sub = me.get("subreddit") or {}
            d["profile"] = {"username": name, "name": sub.get("title") or name, "handle": "u/" + name, "karma": me.get("total_karma"),
                            "link_karma": me.get("link_karma"), "comment_karma": me.get("comment_karma"), "followers": sub.get("subscribers"),
                            "bio": (sub.get("public_description") or "")[:600], "created": sma.iso(float(me.get("created_utc") or 0)),
                            "url": f"https://www.reddit.com/user/{name}/"}
            d["profile"]["pic"] = sma.cache_profile_img(bid, "rd_pic", (me.get("icon_img") or sub.get("icon_img") or "").split("?")[0])
            hist = d.setdefault("followers_hist", {})
            if sub.get("subscribers") is not None:
                hist[today] = sub["subscribers"]
            d.setdefault("karma_hist", {})[today] = me.get("total_karma")
        except Exception as e:
            errors.append(f"Account: {e}")
        if name:
            try:
                posts = []
                for p in _listing(bid, f"/user/{name}/submitted"):
                    prev = ((p.get("preview") or {}).get("images") or [{}])[0].get("source", {}).get("url", "")
                    pic = prev or (p.get("thumbnail") if str(p.get("thumbnail", "")).startswith("http") else "")
                    posts.append({"id": p.get("id"), "published": sma.iso(float(p.get("created_utc") or 0)), "title": p.get("title", ""),
                                  "text": (p.get("selftext") or "")[:2000], "subreddit": p.get("subreddit_name_prefixed", ""),
                                  "url": "https://www.reddit.com" + (p.get("permalink") or ""), "link": "" if p.get("is_self") else p.get("url", ""),
                                  "score": p.get("score") or 0, "upvote_ratio": p.get("upvote_ratio"), "comments": p.get("num_comments") or 0,
                                  "views": p.get("view_count"), "picture": pic, "format": "Text" if p.get("is_self") else "Video" if p.get("is_video") else "Image" if prev else "Link"})
                for p in posts:
                    p["thumb"] = sma.cache_thumb(bid, "rd", p["id"], p.get("picture", "")) or None
                d["posts"] = sma.merge_posts(d.get("posts"), posts)
            except Exception as e:
                errors.append(f"Posts: {e}")
            try:
                cm = _listing(bid, f"/user/{name}/comments", 2)
                d["my_comments"] = [{"id": c.get("id"), "published": sma.iso(float(c.get("created_utc") or 0)), "score": c.get("score") or 0,
                                     "subreddit": c.get("subreddit_name_prefixed", ""), "text": (c.get("body") or "")[:300],
                                     "url": "https://www.reddit.com" + (c.get("permalink") or "")} for c in cm]
            except Exception as e:
                notes.append(f"Comments unavailable ({str(e)[:140]})")
        daily = {}
        for p in d.get("posts") or []:
            r = daily.setdefault(p["published"][:10], {"posts": 0, "upvotes": 0, "comments": 0, "my_comments": 0})
            r["posts"] += 1
            r["upvotes"] += max(0, p.get("score") or 0)
            r["comments"] += p.get("comments") or 0
        for c in d.get("my_comments") or []:
            daily.setdefault(c["published"][:10], {"posts": 0, "upvotes": 0, "comments": 0, "my_comments": 0})["my_comments"] += 1
        d["daily"] = daily
        d["synced_at"] = sma.iso()
        d["notes"] = notes[:30]
        res = {"at": sma.iso(), "ok": not errors, "errors": errors, "notes": len(notes), "seconds": round(time.time() - t0, 1)}
        d["sync_log"] = (d.get("sync_log", []) + [res])[-30:]
        save_data(bid, d)
        set_cfg(bid, last_sync=sma.iso(), last_sync_date=today, last_error="; ".join(errors)[:400])
        sma.log(f"{bid}: Reddit synced in {res['seconds']}s, {len(errors)} errors")
        return res
    except Exception as e:
        set_cfg(bid, last_error=str(e)[:400])
        raise
    finally:
        sma.SYNCING.discard(k)


def sync_async(bid, full=False):
    def run():
        try:
            sync(bid, full)
        except Exception as e:
            sma.log(f"{bid}: Reddit sync failed: {e}")
    threading.Thread(target=run, daemon=True).start()


def daily_due(today):
    for b in sma.brands():
        c = cfg(b)
        if c.get("username") and tok(b["id"])["refresh"] and c.get("last_sync_date") != today and c.get("last_attempt_date") != today \
                and key(b["id"]) not in sma.SYNCING:
            set_cfg(b["id"], last_attempt_date=today)
            sync_async(b["id"])


def publish(bid, title, text, link, sr=None):
    """Submit a text post (or a link post when link is given) to a subreddit. Returns (id, url)."""
    sr = (sr or cfg(sma.get_brand(bid)).get("subreddit") or "").strip()
    if not sr:
        raise RuntimeError("Choose the subreddit to post to (Brand settings › Reddit, or in the post).")
    title = (title or "").strip() or (text or "").strip().split("\n")[0]
    if not title:
        raise RuntimeError("Reddit needs a title.")
    form = {"sr": sr, "title": title[:300], "api_type": "json", "resubmit": "true", "sendreplies": "true"}
    if link:
        form.update(kind="link", url=link)
    else:
        form.update(kind="self", text=text or "")
    j = (api(bid, "/api/submit", form=form).get("json") or {})
    if j.get("errors"):
        raise RuntimeError(friendly("; ".join(" ".join(str(x) for x in e) for e in j["errors"])))
    dd = j.get("data") or {}
    if not dd.get("url") and not dd.get("id"):
        raise RuntimeError("Reddit did not confirm the post.")
    return dd.get("id") or dd.get("name"), dd.get("url") or ""
