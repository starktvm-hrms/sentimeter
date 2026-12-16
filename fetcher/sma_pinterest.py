"""Social Media Analytics: Pinterest business accounts via the Pinterest API v5.

Flow: Pinterest OAuth (authorization code) with the workspace Pinterest app -> access token (30 days)
+ refresh token (1 year) -> user_account (profile, followers), account analytics (impressions, saves,
pin clicks, outbound clicks, engagement; Pinterest keeps 90 days), boards, pins and per-pin analytics.
Publishing creates image pins on a chosen board.

Data: /var/lib/sentimeter/sma/<brand>/pinterest.json. Tokens and the app secret live in secrets.json
(mode 600) and never leave the server.
"""
import base64, json, os, secrets as pysecrets, threading, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

import sma

AUTH = os.environ.get("SENTIMETER_PIN_AUTH_URL", "https://www.pinterest.com/oauth/")
API = os.environ.get("SENTIMETER_PIN_API_BASE", "https://api.pinterest.com/v5").rstrip("/")
REDIRECT_PATH = "/api/sma/pinterest/callback"
SCOPES = "user_accounts:read,boards:read,pins:read,boards:write,pins:write"
METRICS = ["IMPRESSION", "SAVE", "PIN_CLICK", "OUTBOUND_CLICK", "ENGAGEMENT"]
FIELD = {"IMPRESSION": "impressions", "SAVE": "saves", "PIN_CLICK": "pin_clicks", "OUTBOUND_CLICK": "outbound_clicks", "ENGAGEMENT": "engagement"}
STATES = {}


def redirect_uri():
    return sma.PUBLIC_URL + REDIRECT_PATH


def cfg(b):
    return (b or {}).get("pinterest") or {}


def key(bid):
    return f"pinterest:{bid}"


def _path(bid):
    return sma._p(bid, "pinterest.json")


def data(bid):
    return sma._load(_path(bid), {})


def save_data(bid, d):
    sma._save(_path(bid), d, 0o640)


def tok(bid):
    s = sma.secrets_all().get(bid, {}) or {}
    return {"access": s.get("pin_access"), "refresh": s.get("pin_refresh"), "expires": s.get("pin_expires") or 0}


def set_cfg(bid, **kv):
    sma.update_brand_record(bid, lambda r: r.setdefault("pinterest", {}).update(kv))


def public(b):
    p = dict(cfg(b))
    t = tok(b["id"])
    p["connected"] = bool(t["refresh"] or t["access"]) and bool(p.get("username"))
    p["syncing"] = key(b["id"]) in sma.SYNCING
    p["client_id"] = sma.app_id("pinterest")
    p["has_client_secret"] = bool(sma.app_secret("pinterest"))
    p["redirect_uri"] = redirect_uri()
    p["app_mismatch"] = sma.app_mismatch("pinterest", p, p["connected"])
    p["can_post"] = p["connected"] and "pins:write" in str(p.get("granted_scopes") or "")
    p["boards"] = [{"id": x.get("id"), "name": x.get("name")} for x in (data(b["id"]).get("boards") or [])][:200]
    return p


def summary(d):
    if not d.get("profile"):
        return None
    ks = sorted(d.get("daily") or {})[-30:]
    tot = lambda f: sum(((d["daily"][k] or {}).get(f) or 0) for k in ks)
    return {"followers": d["profile"].get("followers"), "impressions": tot("impressions"), "saves": tot("saves"),
            "outbound_clicks": tot("outbound_clicks"), "synced_at": d.get("synced_at")}


def friendly(msg):
    low = str(msg or "").lower()
    if "redirect" in low and ("uri" in low or "url" in low):
        return "Pinterest rejected the redirect URL. In the Pinterest app's settings, add exactly: " + redirect_uri()
    if "access_denied" in low or "denied" in low:
        return "Pinterest sign-in was cancelled. Click Connect Pinterest again and allow access."
    if "invalid_client" in low or "client" in low and "authentication" in low:
        return "Pinterest did not recognise the App ID or App secret. Copy both again from developers.pinterest.com and save."
    if "invalid_grant" in low or "refresh" in low and "expired" in low:
        return "Pinterest ended the connection. Click Connect Pinterest again in Brand settings."
    if "trial" in low or "sandbox" in low or "not have access" in low and "write" in low:
        return ("Pinterest only allows test pins for apps with Trial access. Request Standard access for the app at developers.pinterest.com. (" + str(msg)[:160] + ")")
    if "business" in low and "account" in low:
        return "Analytics need a Pinterest business account. Convert the account in Pinterest (Settings > Account management), then sync again."
    return "Pinterest: " + str(msg)[:300]


def _err(e):
    body = e.read().decode(errors="replace")[:600]
    try:
        j = json.loads(body)
        body = j.get("message") or j.get("error_description") or j.get("error") or body
    except Exception:
        pass
    return friendly(f"{body} (HTTP {e.code})")


def _token_post(form):
    basic = base64.b64encode(f"{sma.app_id('pinterest')}:{sma.app_secret('pinterest') or ''}".encode()).decode()
    req = urllib.request.Request(f"{API}/oauth/token", data=urllib.parse.urlencode(form).encode(),
                                 headers={"Authorization": f"Basic {basic}", "Content-Type": "application/x-www-form-urlencoded"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        raise RuntimeError(_err(e))


def _store(bid, t):
    now = time.time()
    kv = {"pin_access": t["access_token"], "pin_expires": now + int(t.get("expires_in") or 2592000) - 300}
    if t.get("refresh_token"):
        kv["pin_refresh"] = t["refresh_token"]
    sma.set_secrets(bid, **kv)
    if t.get("refresh_token_expires_in"):
        set_cfg(bid, refresh_expires=sma.iso(now + int(t["refresh_token_expires_in"])))


def access_token(bid):
    t = tok(bid)
    if t["access"] and t["expires"] > time.time():
        return t["access"]
    if not t["refresh"]:
        raise RuntimeError("The Pinterest connection expired. Click Connect Pinterest in Brand settings.")
    _store(bid, _token_post({"grant_type": "refresh_token", "refresh_token": t["refresh"]}))
    return tok(bid)["access"]


def api(bid, path, params=None, body=None, token=None):
    t = token or access_token(bid)
    url = f"{API}{path}" + (f"?{urllib.parse.urlencode(params)}" if params else "")
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, method="POST" if body is not None else "GET",
                                 headers={"Authorization": f"Bearer {t}", "Accept": "application/json", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        raise RuntimeError(_err(e))


def start(bid, email):
    if not sma.get_brand(bid):
        raise KeyError("Brand not found")
    if not sma.app_id("pinterest") or not sma.app_secret("pinterest"):
        raise ValueError("Save the workspace Pinterest app (App ID and secret) under Workspace > Platform apps first.")
    now = time.time()
    for k in [k for k, v in STATES.items() if v["exp"] < now]:
        STATES.pop(k, None)
    state = pysecrets.token_urlsafe(24)
    STATES[state] = {"brand": bid, "email": email, "exp": now + 600}
    q = urllib.parse.urlencode({"client_id": sma.app_id("pinterest"), "redirect_uri": redirect_uri(), "response_type": "code",
                                "scope": SCOPES, "state": state})
    return f"{AUTH}?{q}"


def callback(params, email):
    st = STATES.pop(params.get("state", ""), None)
    if not st or st["exp"] < time.time():
        return None, "The Pinterest sign-in expired or was started elsewhere. Click Connect Pinterest again."
    bid = st["brand"]
    if params.get("error"):
        msg = friendly(params.get("error_description") or params["error"])
        set_cfg(bid, last_error=msg)
        return bid, msg
    try:
        t = _token_post({"grant_type": "authorization_code", "code": params.get("code", ""), "redirect_uri": redirect_uri()})
        _store(bid, t)
        u = api(bid, "/user_account", token=t["access_token"])
        set_cfg(bid, username=u.get("username", ""), name=u.get("business_name") or u.get("username", ""), account_type=u.get("account_type", ""),
                connected_by=email, connected_at=sma.iso(), granted_scopes=t.get("scope", SCOPES), last_error="", connected_app_id=sma.app_id("pinterest"))
        return bid, None
    except Exception as e:
        set_cfg(bid, last_error=str(e)[:400])
        return bid, str(e)


def disconnect(bid):
    sma.set_secrets(bid, pin_access=None, pin_refresh=None, pin_expires=None)
    set_cfg(bid, username="", name="", granted_scopes="", connected_at=None)


def set_board(bid, board_id):
    if board_id and board_id not in [x.get("id") for x in data(bid).get("boards") or []]:
        raise ValueError("That board isn't on the connected Pinterest account. Sync, then choose again.")
    set_cfg(bid, board_id=board_id or "")


def _n(v):
    try:
        return float(v or 0)
    except Exception:
        return 0.0


def _paged(bid, path, pages=5, params=None):
    out, bm = [], None
    for _ in range(pages):
        q = {"page_size": 100, **(params or {})}
        if bm:
            q["bookmark"] = bm
        j = api(bid, path, q)
        out += j.get("items") or []
        bm = j.get("bookmark")
        if not bm:
            break
    return out


def _metrics(m):
    return {FIELD[k]: _n(m.get(k)) for k in FIELD if k in (m or {})}


def sync(bid, full=False):
    k = key(bid)
    if k in sma.SYNCING:
        raise RuntimeError("A Pinterest sync for this brand is already running.")
    sma.SYNCING.add(k)
    t0 = time.time()
    try:
        d = data(bid) or {}
        notes, errors = [], []
        today = datetime.now(timezone.utc).date()
        a90 = (today - timedelta(days=89)).isoformat()
        try:
            u = api(bid, "/user_account")
            d["profile"] = {"username": u.get("username", ""), "name": u.get("business_name") or u.get("username", ""), "type": u.get("account_type", ""),
                            "followers": u.get("follower_count"), "following": u.get("following_count"), "monthly_views": u.get("monthly_views"),
                            "pins": u.get("pin_count"), "boards": u.get("board_count"), "website": u.get("website_url", ""), "bio": (u.get("about") or "")[:600],
                            "url": f"https://www.pinterest.com/{u.get('username', '')}/"}
            d["profile"]["pic"] = sma.cache_profile_img(bid, "pin_pic", u.get("profile_image") or "")
            if u.get("follower_count") is not None:
                d.setdefault("followers_hist", {})[today.isoformat()] = u["follower_count"]
        except Exception as e:
            errors.append(f"Account: {e}")
        try:
            j = api(bid, "/user_account/analytics", {"start_date": a90, "end_date": today.isoformat(), "metric_types": ",".join(METRICS)})
            daily = d.setdefault("daily", {})
            for row in ((j.get("all") or {}).get("daily_metrics") or []):
                if row.get("data_status", "READY") == "READY" and row.get("date"):
                    daily[row["date"]] = _metrics(row.get("metrics"))
        except Exception as e:
            notes.append(f"Account analytics unavailable ({str(e)[:160]})")
        try:
            d["boards"] = [{"id": x.get("id"), "name": x.get("name", ""), "pins": x.get("pin_count"), "followers": x.get("follower_count"),
                            "privacy": x.get("privacy", "")} for x in _paged(bid, "/boards", 5)]
        except Exception as e:
            notes.append(f"Boards unavailable ({str(e)[:160]})")
        try:
            items = _paged(bid, "/pins", 3)
            bnames = {x["id"]: x["name"] for x in d.get("boards") or []}
            pins = []
            for p in items:
                imgs = ((p.get("media") or {}).get("images") or {})
                pic = (imgs.get("600x") or imgs.get("400x300") or imgs.get("1200x") or imgs.get("150x150") or {}).get("url", "")
                created = (p.get("created_at") or "")[:19]
                pins.append({"id": p.get("id"), "published": created + "Z" if created else "", "title": p.get("title") or "",
                             "text": (p.get("description") or "")[:2000], "link": p.get("link") or "", "board": bnames.get(p.get("board_id"), ""),
                             "url": f"https://www.pinterest.com/pin/{p.get('id')}/", "picture": pic,
                             "format": "Video" if (p.get("media") or {}).get("media_type") == "video" else "Image"})
            recent = [p for p in pins if p["published"][:10] >= a90][:60]
            for p in recent:
                try:
                    j = api(bid, f"/pins/{p['id']}/analytics", {"start_date": max(a90, p["published"][:10]), "end_date": today.isoformat(),
                                                                "metric_types": "IMPRESSION,SAVE,PIN_CLICK,OUTBOUND_CLICK"})
                    a = j.get("all") or {}
                    p.update(_metrics(a.get("summary_metrics") or a.get("lifetime_metrics") or {}))
                except Exception as e:
                    notes.append(f"Pin {p['id']} analytics unavailable ({str(e)[:100]})")
                    if "429" in str(e):
                        break
            for p in pins:
                p["thumb"] = sma.cache_thumb(bid, "pin", p["id"], p.get("picture", "")) or None
            d["pins"] = sma.merge_posts(d.get("pins"), pins)
        except Exception as e:
            errors.append(f"Pins: {e}")
        d["synced_at"] = sma.iso()
        d["notes"] = notes[:30]
        res = {"at": sma.iso(), "ok": not errors, "errors": errors, "notes": len(notes), "seconds": round(time.time() - t0, 1)}
        d["sync_log"] = (d.get("sync_log", []) + [res])[-30:]
        save_data(bid, d)
        set_cfg(bid, last_sync=sma.iso(), last_sync_date=today.isoformat(), last_error="; ".join(errors)[:400])
        sma.log(f"{bid}: Pinterest synced in {res['seconds']}s, {len(errors)} errors, {len(notes)} notes")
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
            sma.log(f"{bid}: Pinterest sync failed: {e}")
    threading.Thread(target=run, daemon=True).start()


def daily_due(today):
    for b in sma.brands():
        c = cfg(b)
        if c.get("username") and tok(b["id"])["refresh"] and c.get("last_sync_date") != today and c.get("last_attempt_date") != today \
                and key(b["id"]) not in sma.SYNCING:
            set_cfg(b["id"], last_attempt_date=today)
            sync_async(b["id"])


def publish(bid, title, text, link, image, ctype, board_id=None):
    """Create an image pin on the brand's chosen board. Returns (pin_id, url)."""
    board = board_id or cfg(sma.get_brand(bid)).get("board_id")
    if not board:
        raise RuntimeError("Choose the Pinterest board to post to in Brand settings › Pinterest.")
    if not image:
        raise RuntimeError("Pinterest needs an image.")
    body = {"board_id": board, "title": (title or "")[:100], "description": (text or "")[:500],
            "media_source": {"source_type": "image_base64", "content_type": ctype if ctype in ("image/jpeg", "image/png") else "image/jpeg",
                             "data": base64.b64encode(image).decode()}}
    if link:
        body["link"] = link[:2000]
    j = api(bid, "/pins", body=body)
    pid = j.get("id")
    if not pid:
        raise RuntimeError("Pinterest did not confirm the pin.")
    return pid, f"https://www.pinterest.com/pin/{pid}/"
