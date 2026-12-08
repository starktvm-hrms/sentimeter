"""Social Media Analytics: Facebook Pages and Instagram professional accounts via the Meta Graph API.

Flow: Facebook Login (authorization code) -> short-lived user token -> long-lived user token (~60 days)
-> /me/accounts lists the Pages the user manages, each with a Page token (does not expire when
derived from a long-lived user token) and its linked Instagram professional account.

Meta renames and retires insight metrics from time to time (for example impressions -> views).
Every metric is requested on its own, with the newer name first and the older one as a fallback,
so a retired metric shows as unavailable instead of failing the whole sync.

Data: /var/lib/sentimeter/sma/<brand>/meta.json. Secrets (app secret, user token, page token)
live in secrets.json (mode 600) and never leave the server.
"""
import hashlib, hmac, html, json, os, re, secrets as pysecrets, sys, threading, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

import sma

DIALOG = os.environ.get("SENTIMETER_FB_DIALOG_BASE", "https://www.facebook.com").rstrip("/")
GRAPH = os.environ.get("SENTIMETER_FB_GRAPH_BASE", "https://graph.facebook.com").rstrip("/")
REDIRECT_PATH = "/api/sma/meta/callback"
DEFAULT_VERSION = "v23.0"
DEFAULT_SCOPES = ("pages_show_list pages_read_engagement read_insights business_management "
                  "instagram_basic instagram_manage_insights pages_manage_posts instagram_content_publish ads_read")
PRE_ADS_SCOPES = ("pages_show_list pages_read_engagement read_insights business_management "
                  "instagram_basic instagram_manage_insights pages_manage_posts instagram_content_publish")
OLD_DEFAULT_SCOPES = ("pages_show_list pages_read_engagement read_insights business_management instagram_basic instagram_manage_insights", PRE_ADS_SCOPES)
STATES = {}


def key(bid):
    return "meta:" + bid


def redirect_uri():
    return sma.PUBLIC_URL + REDIRECT_PATH


def data(bid):
    return sma._load(sma._p(bid, "meta.json"), {})


def save_data(bid, d):
    sma._save(sma._p(bid, "meta.json"), d, 0o640)


def cfg(b):
    return (b or {}).get("meta") or {}


def version(b):
    return cfg(b).get("version") or DEFAULT_VERSION


# ---------------- public view (no secrets) ----------------

def public(b):
    m = dict(cfg(b))
    sec = sma.secrets_all().get(b["id"], {})
    m["connected"] = bool(sec.get("fb_user_token") or sec.get("fb_page_token"))
    m["app_mismatch"] = sma.app_mismatch("meta", m, m["connected"])
    m["app_id"] = sma.app_id("meta")
    m["has_app_secret"] = bool(sma.app_secret("meta"))
    m["page_connected"] = bool(sec.get("fb_page_token")) and bool(m.get("page_id"))
    m["syncing"] = key(b["id"]) in sma.SYNCING
    m["redirect_uri"] = redirect_uri()
    m.setdefault("scopes", DEFAULT_SCOPES)
    if " ".join(m["scopes"].split()) in OLD_DEFAULT_SCOPES:
        m["scopes"] = DEFAULT_SCOPES
    granted = set(str(m.get("granted_scopes") or "").replace(",", " ").split())
    m["can_post_fb"] = m["page_connected"] and "pages_manage_posts" in granted
    m["can_post_ig"] = m["page_connected"] and bool(m.get("ig_id")) and "instagram_content_publish" in granted
    m["can_read_ads"] = m["page_connected"] and "ads_read" in granted
    m.setdefault("version", "")
    m["default_version"] = DEFAULT_VERSION
    return m


def summary(d, days=30):
    out = {}
    fb = d.get("fb_daily") or {}
    ks = sorted(fb)[-days:]
    if d.get("page"):
        tot = lambda f: sum((fb[k].get(f) or 0) for k in ks)
        reach = tot("reach")
        out["facebook"] = {"followers": d["page"].get("followers"), "views": tot("views"), "reach": reach,
                           "engagements": tot("engagements"), "engagement_rate": (tot("engagements") / reach) if reach else None}
    ig = d.get("ig_daily") or {}
    ks = sorted(ig)[-days:]
    if d.get("ig"):
        tot = lambda f: sum((ig[k].get(f) or 0) for k in ks)
        reach = tot("reach")
        out["instagram"] = {"followers": d["ig"].get("followers"), "views": tot("views"), "reach": reach,
                            "interactions": tot("interactions"), "engagement_rate": (tot("interactions") / reach) if reach else None}
    out["synced_at"] = d.get("synced_at")
    return out


def update(bid, body):
    m = body.get("meta")
    if not m:
        return
    errors, changes = [], {}
    if "app_id" in m or m.get("app_secret"):   # older clients: these now set the shared app
        sma.set_app("meta", m.get("app_id"), m.get("app_secret"))
    if "scopes" in m:
        v = " ".join(str(m["scopes"]).replace(",", " ").split())
        if v and not re.fullmatch(r"[a-z_ ]{3,500}", v):
            errors.append("Permissions: lowercase names separated by spaces.")
        changes["scopes"] = (DEFAULT_SCOPES if " ".join(v.split()) in OLD_DEFAULT_SCOPES else v) or DEFAULT_SCOPES
    if "version" in m:
        v = str(m["version"]).strip()
        if v and not re.fullmatch(r"v\d{2}\.\d", v):
            errors.append("Graph API version looks like v23.0.")
        changes["version"] = v
    if errors:
        raise ValueError(" ".join(errors))
    sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update(changes))


# ---------------- OAuth ----------------

def friendly(msg):
    msg = html.unescape(str(msg or "")).strip()
    low = msg.lower()
    if "redirect_uri" in low or "url blocked" in low or "redirect uri" in low:
        return ("Meta rejected the redirect URL. In the app, under Facebook Login > Settings > Valid OAuth Redirect URIs, add exactly: "
                + redirect_uri())
    if "invalid scope" in low or "invalid scopes" in low:
        return ("Meta does not recognise one of the permissions. Check that the app has the Facebook Login for Business and "
                "Instagram products, or remove the permission named in this message: " + msg)
    if "app not active" in low or "not available" in low and "app" in low:
        return "The Meta app is not active for this account. Add the person as an app admin or developer, or switch the app to Live."
    if "user denied" in low or "access_denied" in low or "permissions error" in low and "denied" in low:
        return "The Facebook sign-in was cancelled or permissions were declined. Click Connect again and allow all requested access."
    if "client secret" in low or "validating client secret" in low or "invalid client_id" in low or "invalid app id" in low:
        return "Meta did not recognise the App ID or App Secret. Copy both again from App settings > Basic and save."
    if "session has expired" in low or "error validating access token" in low:
        return "The Facebook connection expired or was revoked. Click Connect Facebook & Instagram again."
    return "Meta: " + msg


def start(bid, email):
    b = sma.get_brand(bid)
    if not b:
        raise KeyError("Brand not found")
    m = cfg(b)
    if not sma.app_id("meta") or not sma.app_secret("meta"):
        raise ValueError("Save the Meta App ID and App Secret first.")
    state = pysecrets.token_urlsafe(24)
    now = time.time()
    for k in [k for k, v in STATES.items() if v["exp"] < now]:
        STATES.pop(k, None)
    STATES[state] = {"brand": bid, "email": email, "exp": now + 600}
    q = urllib.parse.urlencode({"client_id": sma.app_id("meta"), "redirect_uri": redirect_uri(), "state": state, "response_type": "code",
                                "scope": ",".join((DEFAULT_SCOPES if " ".join((m.get("scopes") or "").split()) in OLD_DEFAULT_SCOPES else (m.get("scopes") or DEFAULT_SCOPES)).split())})
    return f"{DIALOG}/{version(b)}/dialog/oauth?{q}"


def _proof(bid, token):
    sec = sma.app_secret("meta") or ""
    return hmac.new(sec.encode(), token.encode(), hashlib.sha256).hexdigest()


def promoted_from_ads(bid, user_token, max_accounts=10, max_pages=10):
    """(Facebook post ids, Instagram media ids, ad accounts) promoted by ads or boosts in the last ~13 months."""
    accts = graph(bid, "me/adaccounts", {"fields": "id,name,account_status", "limit": 50}, token=user_token).get("data") or []
    fb_ids, ig_ids = set(), set()
    since = int(time.time() - 400 * 86400)
    for a in accts[:max_accounts]:
        after = None
        for _ in range(max_pages):
            prm = {"fields": "effective_status,creative{effective_object_story_id,object_story_id,effective_instagram_media_id}", "limit": 200,
                   "filtering": json.dumps([{"field": "updated_time", "operator": "GREATER_THAN", "value": since}])}
            if after:
                prm["after"] = after
            try:
                j = graph(bid, f"{a['id']}/ads", prm, token=user_token)
            except RuntimeError:
                break   # an account the user can see but not read: skip it
            for ad in j.get("data") or []:
                c = ad.get("creative") or {}
                for f in ("effective_object_story_id", "object_story_id"):
                    if c.get(f):
                        fb_ids.add(str(c[f]))
                if c.get("effective_instagram_media_id"):
                    ig_ids.add(str(c["effective_instagram_media_id"]))
            after = ((j.get("paging") or {}).get("cursors") or {}).get("after")
            if not after or not (j.get("paging") or {}).get("next"):
                break
    return fb_ids, ig_ids, [{"id": a.get("id"), "name": a.get("name", "")} for a in accts]


def graph(bid, path, params=None, token=None, b=None):
    b = b or sma.get_brand(bid)
    params = dict(params or {})
    tok = token if token is not None else (sma.secret(bid, "fb_page_token") or sma.secret(bid, "fb_user_token"))
    if tok:
        params["access_token"] = tok
        params["appsecret_proof"] = _proof(bid, tok)
    url = f"{GRAPH}/{version(b)}/{path.lstrip('/')}?{urllib.parse.urlencode(params)}"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={"Accept": "application/json"}), timeout=40) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")[:500]
        try:
            err = json.loads(body).get("error") or {}
            body = err.get("error_user_msg") or err.get("message") or body
        except Exception:
            pass
        raise RuntimeError(friendly(body))


def _token(bid, params):
    b = sma.get_brand(bid)
    j = graph(bid, "oauth/access_token", params, token="", b=b)
    if "access_token" not in j:
        raise RuntimeError(friendly(json.dumps(j)[:300]))
    return j


def callback(params, email):
    st = STATES.pop(params.get("state", ""), None)
    if not st or st["exp"] < time.time():
        return None, "The Facebook sign-in expired or was started elsewhere. Click Connect again."
    bid = st["brand"]
    if params.get("error") or params.get("error_reason"):
        msg = friendly(params.get("error_description") or params.get("error_reason") or params.get("error"))
        sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update({"last_error": msg}))
        return bid, msg
    b = sma.get_brand(bid)
    m = cfg(b)
    try:
        app_secret = sma.app_secret("meta")
        short = _token(bid, {"client_id": sma.app_id("meta"), "client_secret": app_secret, "redirect_uri": redirect_uri(), "code": params.get("code", "")})
        long = _token(bid, {"grant_type": "fb_exchange_token", "client_id": sma.app_id("meta"), "client_secret": app_secret,
                            "fb_exchange_token": short["access_token"]})
        exp = int(long.get("expires_in") or 60 * 86400)
        sma.set_secrets(bid, fb_user_token=long["access_token"], fb_page_token=None)
        pages = list_pages(bid)
        granted = []
        try:
            perms = graph(bid, "me/permissions", token=long["access_token"])
            granted = [p["permission"] for p in perms.get("data", []) if p.get("status") == "granted"]
        except Exception:
            pass
        sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update({
            "connected_at": sma.iso(), "connected_by": email, "connected_app_id": sma.app_id("meta"), "user_token_expires": sma.iso(time.time() + exp),
            "granted_scopes": " ".join(granted), "pages": [{k: p[k] for k in ("id", "name", "ig_id", "ig_username")} for p in pages],
            "last_error": "" if pages else "Connected, but this Facebook account does not manage any Pages the app can see. "
                                           "During sign-in, choose the Pages (and Business) to share with the app."}))
        cur = cfg(sma.get_brand(bid)).get("page_id")
        if len(pages) == 1 or any(p["id"] == cur for p in pages):
            choose_page(bid, cur if any(p["id"] == cur for p in pages) else pages[0]["id"], pages)
        return bid, None
    except Exception as e:
        sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update({"last_error": str(e)[:400]}))
        return bid, str(e)


def list_pages(bid):
    tok = sma.secret(bid, "fb_user_token")
    j = graph(bid, "me/accounts", {"fields": "id,name,access_token,instagram_business_account{id,username}", "limit": 100}, token=tok)
    out = []
    for p in j.get("data", []):
        ig = p.get("instagram_business_account") or {}
        out.append({"id": p["id"], "name": p.get("name", p["id"]), "token": p.get("access_token", ""), "ig_id": ig.get("id", ""),
                    "ig_username": ig.get("username", "")})
    return out


def choose_page(bid, page_id, pages=None):
    pages = pages if pages is not None else list_pages(bid)
    p = next((p for p in pages if p["id"] == page_id), None)
    if not p or not p.get("token"):
        raise ValueError("That Page is not in the list of Pages you manage.")
    old = cfg(sma.get_brand(bid)).get("page_id")
    sma.set_secrets(bid, fb_page_token=p["token"])
    sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update(
        {"page_id": p["id"], "page_name": p["name"], "ig_id": p.get("ig_id", ""), "ig_username": p.get("ig_username", "")}))
    if old and old != page_id:
        save_data(bid, {})
    return {k: p[k] for k in ("id", "name", "ig_id", "ig_username")}


def disconnect(bid):
    sma.set_secrets(bid, fb_user_token=None, fb_page_token=None)
    sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update(
        {"connected_at": None, "connected_by": None, "user_token_expires": None, "granted_scopes": "", "pages": []}))


# ---------------- sync ----------------

def _end_day(end_time):
    """Insight values carry the end of their day (Pacific midnight); the day they describe is the one before."""
    try:
        t = datetime.strptime(end_time[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=timezone.utc)
    except Exception:
        return None
    return (t - timedelta(days=1)).strftime("%Y-%m-%d")


def _num(v):
    if isinstance(v, dict):
        return sum(_num(x) for x in v.values())
    try:
        return float(v or 0)
    except Exception:
        return 0.0


def _series(bid, obj, metric, since, until, step_days, extra=None):
    """Daily values for one metric between since and until (unix seconds), in windows Meta accepts."""
    out = {}
    s = since
    while s < until:
        e = min(until, s + step_days * 86400)
        j = graph(bid, f"{obj}/insights", dict({"metric": metric, "period": "day", "since": s, "until": e}, **(extra or {})))
        for row in j.get("data", []):
            for v in row.get("values", []):
                d = _end_day(v.get("end_time", ""))
                if d:
                    out[d] = _num(v.get("value"))
        s = e
    return out


def _split_val(val):
    """(organic, ads) from one is_from_ads breakdown value, whichever shape Meta returns it in."""
    org = ads = None
    if isinstance(val, dict):
        items = val.items()
    elif isinstance(val, list):
        items = [((x.get("dimension_values") or [x.get("key", "")])[0] if isinstance(x, dict) else "", x.get("value") if isinstance(x, dict) else None) for x in val]
    else:
        return None, None
    for k, v in items:
        k = str(k).lower()
        n = _num(v)
        if n is None:
            continue
        if k in ("true", "1", "yes") or k.endswith("=true") or "paid" in k or k == "ads":
            ads = (ads or 0) + n
        elif k in ("false", "0", "no") or k.endswith("=false") or "organic" in k:
            org = (org or 0) + n
    return org, ads


def _series_split(bid, obj, metric, since, until, step_days, breakdown):
    """Daily (organic, ads) for a metric with an is_from_ads-style breakdown."""
    out = {}
    s = since
    while s < until:
        e = min(until, s + step_days * 86400)
        j = graph(bid, f"{obj}/insights", {"metric": metric, "period": "day", "since": s, "until": e, "breakdown": breakdown})
        for row in j.get("data", []):
            for v in row.get("values", []):
                d = _end_day(v.get("end_time", ""))
                if d:
                    org, ads = _split_val(v.get("value"))
                    if org is not None or ads is not None:
                        out[d] = (org or 0, ads or 0)
        s = e
    return out


def _first_available(bid, obj, names, since, until, step, notes, label):
    """Try metric names in order; return (name, series) for the first Meta accepts."""
    errs = []
    for n in names:
        try:
            return n, _series(bid, obj, n, since, until, step)
        except Exception as e:
            errs.append(f"{n}: {str(e)[:120]}")
    notes.append(f"{label} unavailable ({'; '.join(errs)[:300]})")
    return None, {}


def _audience(bid, page_id, ig_id, notes):
    """Who follows the brand: Instagram followers by age & gender, city and country; Facebook followers by city and country
    (Meta removed Facebook age & gender from the API in 2024). Lifetime snapshots, kept per month for reports."""
    out = {}
    if page_id:
        fb = {}
        for key, metric in (("cities", "page_follows_city"), ("countries", "page_follows_country")):
            try:
                rows = (graph(bid, f"{page_id}/insights", {"metric": metric}).get("data") or [])
                vals = [v.get("value") for v in ((rows[0].get("values") or []) if rows else []) if isinstance(v.get("value"), dict)]
                if vals and vals[-1]:
                    fb[key] = {str(k)[:80]: int(n or 0) for k, n in list(vals[-1].items())[:200]}
            except Exception as e:
                notes.append(f"Facebook audience ({key}) unavailable ({str(e)[:120]})")
        if fb:
            out["facebook"] = fb
    if ig_id:
        ig = {}
        for key, bd in (("age_gender", "age,gender"), ("cities", "city"), ("countries", "country")):
            try:
                j = graph(bid, f"{ig_id}/insights", {"metric": "follower_demographics", "period": "lifetime", "metric_type": "total_value", "breakdown": bd})
                res = ((((((j.get("data") or [{}])[0]).get("total_value") or {}).get("breakdowns") or [{}])[0]).get("results")) or []
                if res:
                    ig[key] = {"|".join(str(x) for x in r.get("dimension_values") or [])[:80]: int(r.get("value") or 0) for r in res[:300]}
            except Exception as e:
                notes.append(f"Instagram audience ({key}) unavailable ({str(e)[:120]})")
        if ig:
            out["instagram"] = ig
    return out


def sync(bid, full=False, month=None):
    """month (YYYY-MM): read that past month's Facebook and Instagram daily figures instead of the latest days."""
    k = key(bid)
    if k in sma.SYNCING:
        raise RuntimeError("A Facebook/Instagram sync for this brand is already running.")
    sma.SYNCING.add(k)
    t0 = time.time()
    try:
        b = sma.get_brand(bid)
        m = cfg(b)
        page_id, ig_id = m.get("page_id"), m.get("ig_id")
        if not page_id or not sma.secret(bid, "fb_page_token"):
            raise RuntimeError("Choose which Facebook Page this brand uses (Settings).")
        d = data(bid) or {}
        if d.get("page_id") != page_id:
            d = {"page_id": page_id}
        notes, errors = [], []
        now = int(time.time())
        today0 = int(datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0).timestamp())
        fb_days = 364 if (full or not d.get("fb_daily")) else 35
        since = today0 - fb_days * 86400
        fb_until = today0
        if month:   # one past month (backfill)
            m0 = datetime.strptime(month + "-01", "%Y-%m-%d").replace(tzinfo=timezone.utc)
            m1 = (m0 + timedelta(days=32)).replace(day=1)
            since, fb_until = int(m0.timestamp()), min(int(m1.timestamp()), today0)

        # ---- Facebook Page
        try:
            p = graph(bid, page_id, {"fields": "id,name,username,link,followers_count,fan_count,picture.width(400).height(400){url}"})
            d["page"] = {"id": p.get("id"), "name": p.get("name"), "username": p.get("username", ""), "link": p.get("link", ""),
                         "followers": p.get("followers_count"), "fans": p.get("fan_count")}
            try:  # what the Page looks like: cover, picture, intro (for the report's page preview)
                q = graph(bid, page_id, {"fields": "about,category,website,verification_status,cover{source}"})
                d["page"].update({"about": q.get("about") or "", "category": q.get("category") or "", "website": q.get("website") or "",
                                  "verified": q.get("verification_status") in ("blue_verified", "gray_verified")})
                d["page"]["cover"] = sma.cache_profile_img(bid, "fb_cover_" + str(page_id), (q.get("cover") or {}).get("source"))
            except Exception as e:
                sma.log(f"fb page details {bid}: {e}")
                d["page"]["cover"] = sma.cache_profile_img(bid, "fb_cover_" + str(page_id), None)
            d["page"]["pic"] = sma.cache_profile_img(bid, "fb_pic_" + str(page_id), ((p.get("picture") or {}).get("data") or {}).get("url"))
            if p.get("followers_count") is not None:   # daily snapshot: monthly follower comparisons
                d.setdefault("fb_followers_hist", {})[datetime.now(timezone.utc).strftime("%Y-%m-%d")] = p.get("followers_count")
        except Exception as e:
            errors.append(f"Facebook Page: {e}")
        fb = d.setdefault("fb_daily", {})
        for field, names, label in (
                ("views", ["page_media_view", "page_impressions"], "Facebook views/impressions"),
                ("reach", ["page_total_media_view_unique", "page_impressions_unique"], "Facebook reach"),
                ("engagements", ["page_post_engagements"], "Facebook engagements"),
                ("follows", ["page_daily_follows_unique", "page_fan_adds_unique"], "Facebook new follows"),
                ("unfollows", ["page_daily_unfollows_unique", "page_fan_removes_unique"], "Facebook unfollows"),
                ("page_views", ["page_views_total"], "Facebook page views"),
                ("video_views", ["page_video_views"], "Facebook video views")):
            name, ser = _first_available(bid, page_id, names, since, fb_until, 90, notes, label)
            for day, v in ser.items():
                fb.setdefault(day, {})[field] = v
            if name:
                d.setdefault("metric_names", {})[f"fb_{field}"] = name
        # views split into organic and from ads (Meta's replacement for page_impressions_paid / _organic)
        try:
            split = _series_split(bid, page_id, "page_media_view", since, fb_until, 90, "is_from_ads")
            for day, (org, ads) in split.items():
                fb.setdefault(day, {}).update({"views_organic": org, "views_ads": ads})
            if not split:
                notes.append("Facebook views from ads: Meta returned no organic / ads split for this Page.")
        except Exception as e:
            notes.append(f"Facebook views from ads unavailable ({str(e)[:160]})")
        try:
            cutoff = sma.iso(time.time() - (400 if fb_days > 35 else 45) * 86400)
            posts, after, pages = [], None, 0
            while pages < 12:
                prm = {"fields": "id,message,created_time,permalink_url,full_picture,status_type,attachments.limit(1){media_type},shares,reactions.summary(true).limit(0),comments.summary(true).limit(0)", "limit": 50}
                if after:
                    prm["after"] = after
                j = graph(bid, f"{page_id}/posts", prm)
                rows = j.get("data", [])
                for x in rows:
                    posts.append({"id": x["id"], "text": (x.get("message") or "")[:1200], "published": (x.get("created_time") or "")[:19] + "Z",
                                  "url": x.get("permalink_url", ""), "picture": x.get("full_picture", ""),
                                  "media": (((x.get("attachments") or {}).get("data") or [{}])[0].get("media_type") or x.get("status_type") or ""),
                                  "reactions": _num(((x.get("reactions") or {}).get("summary") or {}).get("total_count")),
                                  "comments": _num(((x.get("comments") or {}).get("summary") or {}).get("total_count")),
                                  "shares": _num((x.get("shares") or {}).get("count")), "views": None, "reach": None})
                after = ((j.get("paging") or {}).get("cursors") or {}).get("after")
                pages += 1
                if not rows or not after or not (j.get("paging") or {}).get("next") or posts[-1]["published"] < cutoff:
                    break
            recent_cut = sma.iso(time.time() - 45 * 86400)
            for x in [p for p in posts if p["published"] >= recent_cut][:80]:
                for fld, names in (("views", ["post_media_view", "post_impressions"]), ("reach", ["post_total_media_view_unique", "post_impressions_unique"])):
                    for n in names:
                        try:
                            r = graph(bid, f"{x['id']}/insights", {"metric": n})
                            vals = ((r.get("data") or [{}])[0].get("values") or [{}])
                            x[fld] = _num(vals[0].get("value")) if vals else None
                            break
                        except Exception:
                            continue
                for n in ("post_impressions_paid", "post_impressions_paid_unique"):   # boosted posts show paid impressions
                    try:
                        r = graph(bid, f"{x['id']}/insights", {"metric": n})
                        vals = ((r.get("data") or [{}])[0].get("values") or [{}])
                        paid = _num(vals[0].get("value")) if vals else None
                        if paid is not None:
                            x["paid_impressions"] = paid
                            x["promoted"] = paid > 0
                            break
                    except Exception:
                        continue
            for x in posts:
                x["thumb"] = sma.cache_thumb(bid, "fb", x["id"], x.get("picture", "")) or None
            old = {p["id"]: p for p in d.get("fb_posts") or []}
            for x in posts:   # keep an earlier paid signal for posts too old to check again
                if "promoted" not in x and "promoted" in old.get(x["id"], {}):
                    x["promoted"] = old[x["id"]]["promoted"]
            d["fb_posts"] = sma.merge_posts(d.get("fb_posts"), posts)
        except Exception as e:
            errors.append(f"Facebook posts: {e}")

        # ---- Instagram professional account
        if ig_id:
            try:
                a = graph(bid, ig_id, {"fields": "id,username,name,followers_count,follows_count,media_count"})
                d["ig"] = {"id": a.get("id"), "username": a.get("username"), "name": a.get("name"), "followers": a.get("followers_count"),
                           "follows": a.get("follows_count"), "media_count": a.get("media_count")}
                if a.get("followers_count") is not None:   # daily snapshot (Instagram gives only 30 days of daily follower data)
                    d.setdefault("ig_followers_hist", {})[datetime.now(timezone.utc).strftime("%Y-%m-%d")] = a.get("followers_count")
                try:
                    q = graph(bid, ig_id, {"fields": "biography,website,profile_picture_url"})
                    d["ig"].update({"bio": q.get("biography") or "", "website": q.get("website") or ""})
                    d["ig"]["pic"] = sma.cache_profile_img(bid, "ig_pic_" + str(ig_id), q.get("profile_picture_url"))
                except Exception as e:
                    sma.log(f"ig profile {bid}: {e}")
            except Exception as e:
                errors.append(f"Instagram account: {e}")
            ig = d.setdefault("ig_daily", {})
            ig_days = 29 if (full or not d.get("ig_daily")) else 3
            for field, metric in (("reach", "reach"), ("followers_gained", "follower_count")):
                try:
                    ser = _series(bid, ig_id, metric, since, fb_until, 29) if month else _series(bid, ig_id, metric, today0 - min(ig_days, 29) * 86400, today0, 29)
                    for day, v in ser.items():
                        ig.setdefault(day, {})[field] = v
                except Exception as e:
                    notes.append(f"Instagram {metric} unavailable ({str(e)[:160]})")
            totals = ["views", "total_interactions", "likes", "comments", "shares", "saves", "profile_views", "accounts_engaged"]
            ok_metrics = list(totals)
            windows = [(t, t + 86400) for t in range(since, fb_until, 86400)] if month else [(today0 - i * 86400, today0 - (i - 1) * 86400) for i in range(ig_days, 0, -1)]
            for s, e in windows:
                day = datetime.fromtimestamp(s, timezone.utc).strftime("%Y-%m-%d")
                vals = {}
                try:
                    r = graph(bid, f"{ig_id}/insights", {"metric": ",".join(ok_metrics), "period": "day", "metric_type": "total_value", "since": s, "until": e})
                    for row in r.get("data", []):
                        vals[row["name"]] = _num((row.get("total_value") or {}).get("value"))
                except Exception:
                    for mname in list(ok_metrics):
                        try:
                            r = graph(bid, f"{ig_id}/insights", {"metric": mname, "period": "day", "metric_type": "total_value", "since": s, "until": e})
                            for row in r.get("data", []):
                                vals[row["name"]] = _num((row.get("total_value") or {}).get("value"))
                        except Exception as ex:
                            ok_metrics.remove(mname)
                            notes.append(f"Instagram {mname} unavailable ({str(ex)[:120]})")
                rec = ig.setdefault(day, {})
                for src, dst in (("views", "views"), ("total_interactions", "interactions"), ("likes", "likes"), ("comments", "comments"),
                                 ("shares", "shares"), ("saves", "saves"), ("profile_views", "profile_views"), ("accounts_engaged", "accounts_engaged")):
                    if src in vals:
                        rec[dst] = vals[src]
            demo = {}
            for br in ("age", "gender", "country", "city"):
                try:
                    r = graph(bid, f"{ig_id}/insights", {"metric": "follower_demographics", "period": "lifetime", "metric_type": "total_value", "breakdown": br})
                    rows = []
                    for res in (((r.get("data") or [{}])[0].get("total_value") or {}).get("breakdowns") or [{}])[0].get("results", []) or []:
                        rows.append({"label": ", ".join(res.get("dimension_values") or []), "count": _num(res.get("value"))})
                    demo[br] = sorted(rows, key=lambda x: -x["count"])[:15]
                except Exception as e:
                    notes.append(f"Instagram {br} demographics unavailable ({str(e)[:120]})")
            if demo:
                d["ig_demographics"] = demo
            try:
                cutoff = sma.iso(time.time() - (400 if fb_days > 35 else 45) * 86400)
                raw, after, pages = [], None, 0
                while pages < 12:
                    prm = {"fields": "id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count,media_url,thumbnail_url", "limit": 50}
                    if after:
                        prm["after"] = after
                    j = graph(bid, f"{ig_id}/media", prm)
                    rows = j.get("data", [])
                    raw += rows
                    after = ((j.get("paging") or {}).get("cursors") or {}).get("after")
                    pages += 1
                    if not rows or not after or not (j.get("paging") or {}).get("next") or (rows[-1].get("timestamp") or "")[:19] + "Z" < cutoff:
                        break
                recent_cut = sma.iso(time.time() - 45 * 86400)
                media = []
                for x in raw:
                    it = {"id": x["id"], "text": (x.get("caption") or "")[:1200], "published": (x.get("timestamp") or "")[:19] + "Z",
                          "url": x.get("permalink", ""), "type": x.get("media_product_type") or x.get("media_type", ""), "media": x.get("media_type", ""),
                          "likes": _num(x.get("like_count")), "comments": _num(x.get("comments_count")), "reach": None, "views": None, "saves": None, "shares": None,
                          "picture": x.get("thumbnail_url") or (x.get("media_url") if x.get("media_type") != "VIDEO" else "") or ""}
                    it["thumb"] = sma.cache_thumb(bid, "ig", x["id"], it["picture"]) or None
                    for mset in (() if it["published"] < recent_cut else ("reach,views,saved,shares,total_interactions", "reach,saved")):
                        try:
                            r = graph(bid, f"{x['id']}/insights", {"metric": mset})
                            for row in r.get("data", []):
                                v = _num(((row.get("values") or [{}])[0]).get("value")) if row.get("values") else _num((row.get("total_value") or {}).get("value"))
                                it[{"saved": "saves"}.get(row["name"], row["name"])] = v
                            break
                        except Exception:
                            continue
                    media.append(it)
                d["ig_media"] = sma.merge_posts(d.get("ig_media"), media)
            except Exception as e:
                errors.append(f"Instagram posts: {e}")
        else:
            d.pop("ig", None)
            notes.append("No Instagram professional account is linked to this Facebook Page.")

        # Promoted posts from the brand's ad accounts: every ad or boost names the Facebook post / Instagram media it promotes
        granted = set(str(cfg(sma.get_brand(bid)).get("granted_scopes") or "").replace(",", " ").split())
        ut = sma.secret(bid, "fb_user_token")
        if "ads_read" in granted and ut:
            try:
                fb_ids, ig_ids, accts = promoted_from_ads(bid, ut)
                for x in d.get("fb_posts") or []:
                    if x["id"] in fb_ids:
                        x["promoted"], x["promoted_via"] = True, "ads"
                for x in d.get("ig_media") or []:
                    if x["id"] in ig_ids:
                        x["promoted"], x["promoted_via"] = True, "ads"
                d["ad_accounts"] = accts
                if not accts:
                    notes.append("No Meta ad account is shared with the person who connected Facebook & Instagram, so boosts can't be read.")
            except Exception as e:
                notes.append(f"Ad accounts unavailable ({str(e)[:140]})")
        else:
            notes.append("Reconnect Facebook & Instagram (ads_read) to detect boosted Instagram and Facebook posts from the ad account.")

        try:   # audience snapshot (kept per month: reports for a past month show that month's audience)
            aud = _audience(bid, page_id, ig_id, notes)
            if aud:
                aud["at"] = sma.iso()
                d["audience"] = aud
                d.setdefault("audience_hist", {})[datetime.now(timezone.utc).strftime("%Y-%m")] = aud
        except Exception as e:
            notes.append(f"Audience unavailable ({str(e)[:120]})")
        d["page_id"] = page_id
        d["synced_at"] = sma.iso()
        d["notes"] = sorted(set(notes))[:30]
        res = {"at": sma.iso(), "ok": not errors, "errors": errors, "notes": len(notes), "days": fb_days, "full": fb_days > 35,
               "seconds": round(time.time() - t0, 1)}
        d["sync_log"] = (d.get("sync_log", []) + [res])[-30:]
        save_data(bid, d)
        sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update({"last_sync": sma.iso(), "last_sync_date": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                                                                                 "last_error": "; ".join(errors)[:400]}))
        sma.log(f"{bid}: Meta synced in {res['seconds']}s, {len(errors)} errors, {len(notes)} notes")
        return res
    except Exception as e:
        sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update({"last_error": str(e)[:400]}))
        dd = data(bid) or {}
        dd["sync_log"] = (dd.get("sync_log", []) + [{"at": sma.iso(), "ok": False, "errors": [str(e)[:300]]}])[-30:]
        save_data(bid, dd)
        raise
    finally:
        sma.SYNCING.discard(k)


BACKFILL = {"running": False, "month": None, "log": [], "started": None, "finished": None}


def backfill_all(month, user=""):
    """month: "YYYY-MM" or a list of them (oldest first)."""
    months = sorted({str(x) for x in (month if isinstance(month, list) else [month])})[:12]
    if not months:
        raise ValueError("Choose a month.")
    return _backfill(months, user)


def _backfill(months, user=""):
    """Fetch one past month for every brand: Facebook + Instagram (that month), YouTube and LinkedIn (a full sync: their APIs
    give the past year), X (the brand's own posts of that month via Apify: a small, capped run). Runs in the background."""
    import sma_youtube, sma_extra
    if BACKFILL["running"]:
        raise RuntimeError("A past-month fetch is already running.")
    for month in months:
        if not re.fullmatch(r"20\d\d-(0[1-9]|1[0-2])", month):
            raise ValueError("Choose a month.")
        if datetime.strptime(month + "-01", "%Y-%m-%d").date() > datetime.now(timezone.utc).date():
            raise ValueError("That month hasn't started yet.")
    span = lambda mo: (datetime.strptime(mo + "-01", "%Y-%m-%d").date(), ((datetime.strptime(mo + "-01", "%Y-%m-%d").date().replace(day=28) + timedelta(days=4)).replace(day=1) - timedelta(days=1)))
    BACKFILL.update({"running": True, "month": months[-1], "months": months, "log": [], "started": sma.iso(), "finished": None, "by": user})
    note = lambda t: BACKFILL["log"].append({"at": sma.iso(), "text": t[:300]})

    def run():
        try:
            for b in sma.brands():
                bid, name = b["id"], b.get("name") or b["id"]
                m = cfg(b)
                if m.get("page_id") and sma.secret(bid, "fb_page_token"):
                    for month in months:
                        try:
                            sync(bid, month=month)
                            note(f"{name}: Facebook & Instagram {month} fetched")
                        except Exception as e:
                            note(f"{name}: Facebook & Instagram {month} failed ({e})")
                try:
                    if sma_youtube.active(b):
                        for cid in [c.get("id") if isinstance(c, dict) else c for c in (sma_youtube.channels(b) or [])]:
                            if cid:
                                sma_youtube.sync(bid, True, cid)
                        note(f"{name}: YouTube (past year) fetched")
                except Exception as e:
                    note(f"{name}: YouTube failed ({e})")
                try:
                    if (b.get("linkedin") or {}).get("org_urn"):
                        sma.li_sync(bid, True)
                        note(f"{name}: LinkedIn (past year) fetched")
                except Exception as e:
                    note(f"{name}: LinkedIn failed ({e})")
                try:
                    if sma_extra.config(b)["handles"].get("x") and sma_extra.config(b)["apify"].get("x"):
                        for month in months:
                            m0, m1 = span(month)
                            sma_extra.sync_scrape(bid, "x", False, m0.isoformat(), m1.isoformat())
                            note(f"{name}: X posts of {month} fetched")
                except Exception as e:
                    note(f"{name}: X failed ({e})")
        finally:
            BACKFILL.update({"running": False, "finished": sma.iso()})
            sma.log(f"backfill {','.join(months)}: done ({len(BACKFILL['log'])} steps)")
    threading.Thread(target=run, daemon=True).start()
    return BACKFILL


def sync_async(bid, full=False):
    def run():
        try:
            sync(bid, full)
        except Exception as e:
            sma.log(f"{bid}: Meta sync failed: {e}")
    threading.Thread(target=run, daemon=True).start()


def daily_due(today):
    for b in sma.brands():
        m = cfg(b)
        if sma.secret(b["id"], "fb_page_token") and m.get("page_id") and m.get("last_sync_date") != today \
                and m.get("last_attempt_date") != today and key(b["id"]) not in sma.SYNCING:
            sma.update_brand_record(b["id"], lambda r: r["meta"].update({"last_attempt_date": today}))
            sync_async(b["id"])


# ---------------- publishing (Page posts and Instagram) ----------------

POLL_SECS = float(os.environ.get("SENTIMETER_POLL_SECS", "8"))


def graph_post(bid, path, data):
    b = sma.get_brand(bid)
    tok = sma.secret(bid, "fb_page_token")
    if not tok:
        raise RuntimeError("The Facebook Page is not connected for this brand.")
    form = dict(data, access_token=tok, appsecret_proof=_proof(bid, tok))
    req = urllib.request.Request(f"{GRAPH}/{version(b)}/{path.lstrip('/')}", data=urllib.parse.urlencode(form).encode(), method="POST",
                                 headers={"Accept": "application/json", "Content-Type": "application/x-www-form-urlencoded"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")[:500]
        try:
            err = json.loads(body).get("error") or {}
            body = err.get("error_user_msg") or err.get("message") or body
        except Exception:
            pass
        low = body.lower()
        if "permission" in low or "(#200)" in low or "(#10)" in low:
            body += " Reconnect Facebook & Instagram in Brand settings and allow posting (pages_manage_posts / instagram_content_publish)."
        raise RuntimeError(friendly(body))


def fb_publish(bid, text, image_urls):
    page = cfg(sma.get_brand(bid)).get("page_id")
    if not page:
        raise RuntimeError("Choose the brand's Facebook Page in Brand settings first.")
    if not image_urls:
        j = graph_post(bid, f"{page}/feed", {"message": text})
        pid = j.get("id", "")
    elif len(image_urls) == 1:
        j = graph_post(bid, f"{page}/photos", {"url": image_urls[0], "caption": text})
        pid = j.get("post_id") or j.get("id", "")
    else:
        ids = [graph_post(bid, f"{page}/photos", {"url": u, "published": "false"}).get("id") for u in image_urls[:10]]
        data = {"message": text}
        for i, fid in enumerate(ids):
            data[f"attached_media[{i}]"] = json.dumps({"media_fbid": fid})
        pid = graph_post(bid, f"{page}/feed", data).get("id", "")
    return pid, (f"https://www.facebook.com/{pid}" if pid else "")


def ig_publish(bid, text, image_urls):
    ig = cfg(sma.get_brand(bid)).get("ig_id")
    if not ig:
        raise RuntimeError("No Instagram professional account is linked to the brand's Facebook Page.")
    if not image_urls:
        raise RuntimeError("Instagram posts need at least one image.")
    if len(image_urls) == 1:
        cid = graph_post(bid, f"{ig}/media", {"image_url": image_urls[0], "caption": text}).get("id")
    else:
        kids = [graph_post(bid, f"{ig}/media", {"image_url": u, "is_carousel_item": "true"}).get("id") for u in image_urls[:10]]
        cid = graph_post(bid, f"{ig}/media", {"media_type": "CAROUSEL", "children": ",".join(kids), "caption": text}).get("id")
    if not cid:
        raise RuntimeError("Instagram did not accept the image.")
    for _ in range(20):  # Instagram processes the upload before it can be published
        st = graph(bid, cid, {"fields": "status_code"}).get("status_code")
        if st in (None, "FINISHED"):
            break
        if st in ("ERROR", "EXPIRED"):
            raise RuntimeError("Instagram could not process the image. Use a JPG between 4:5 and 1.91:1.")
        time.sleep(3)
    mid = graph_post(bid, f"{ig}/media_publish", {"creation_id": cid}).get("id", "")
    url = ""
    try:
        url = graph(bid, mid, {"fields": "permalink"}).get("permalink", "") if mid else ""
    except Exception:
        pass
    return mid, url



def fb_publish_video(bid, text, video_url, title=""):
    """Facebook Page video: Meta downloads it from the signed link and processes it in the background."""
    page = cfg(sma.get_brand(bid)).get("page_id")
    if not page:
        raise RuntimeError("Choose the brand's Facebook Page in Brand settings first.")
    data = {"file_url": video_url, "description": text}
    if title:
        data["title"] = title[:250]
    vid = graph_post(bid, f"{page}/videos", data).get("id", "")
    if not vid:
        raise RuntimeError("Facebook did not accept the video.")
    return vid, f"https://www.facebook.com/{page}/videos/{vid}/"


def ig_publish_video(bid, text, video_url, wait=600):
    """Instagram Reel: create the container, wait for Instagram to process the video, then publish."""
    ig = cfg(sma.get_brand(bid)).get("ig_id")
    if not ig:
        raise RuntimeError("No Instagram professional account is linked to the brand's Facebook Page.")
    cid = graph_post(bid, f"{ig}/media", {"media_type": "REELS", "video_url": video_url, "caption": text, "share_to_feed": "true"}).get("id")
    if not cid:
        raise RuntimeError("Instagram did not accept the video.")
    end = time.time() + wait
    while True:
        st = graph(bid, cid, {"fields": "status_code,status"})
        code = st.get("status_code")
        if code in (None, "FINISHED", "PUBLISHED"):
            break
        if code in ("ERROR", "EXPIRED"):
            raise RuntimeError("Instagram could not process the video (" + str(st.get("status") or code)[:120] + "). Reels need an MP4/MOV "
                               "(H.264, AAC audio) between 3 seconds and 15 minutes; 9:16 vertical works best.")
        if time.time() > end:
            raise RuntimeError("Instagram took too long to process the video. Try a shorter or smaller file.")
        time.sleep(POLL_SECS)
    mid = graph_post(bid, f"{ig}/media_publish", {"creation_id": cid}).get("id", "")
    url = ""
    try:
        url = graph(bid, mid, {"fields": "permalink"}).get("permalink", "") if mid else ""
    except Exception:
        pass
    return mid, url
