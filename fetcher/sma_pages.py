"""Brand page preview: fetch a page's current look (cover, picture, name, followers, intro) on demand,
so reports show the live page without waiting for the next full sync.

Facebook, Instagram and YouTube use the brand's connected accounts (free API calls).
X uses one Apify profile lookup; the other Apify platforms fill in on their next run."""
import time

import fetch
import sma
import sma_extra
import sma_meta
import sma_youtube

_RECENT = {}   # (bid, net) -> time of the last live fetch: at most one every 10 minutes


def _fb(bid, page_id):
    p = sma_meta.graph(bid, page_id, {"fields": "id,name,username,link,followers_count,fan_count,about,category,website,verification_status,cover{source},picture.width(400).height(400){url}"})
    return {"id": p.get("id"), "name": p.get("name"), "username": p.get("username", ""), "link": p.get("link", ""),
            "followers": p.get("followers_count"), "fans": p.get("fan_count"), "about": p.get("about") or "", "category": p.get("category") or "",
            "website": p.get("website") or "", "verified": p.get("verification_status") in ("blue_verified", "gray_verified"),
            "cover": sma.cache_profile_img(bid, "fb_cover_" + str(page_id), (p.get("cover") or {}).get("source")),
            "pic": sma.cache_profile_img(bid, "fb_pic_" + str(page_id), ((p.get("picture") or {}).get("data") or {}).get("url"))}


def _ig(bid, ig_id):
    a = sma_meta.graph(bid, ig_id, {"fields": "id,username,name,followers_count,follows_count,media_count,biography,website,profile_picture_url"})
    return {"id": a.get("id"), "username": a.get("username"), "name": a.get("name"), "followers": a.get("followers_count"),
            "follows": a.get("follows_count"), "media_count": a.get("media_count"), "bio": a.get("biography") or "", "website": a.get("website") or "",
            "pic": sma.cache_profile_img(bid, "ig_pic_" + str(ig_id), a.get("profile_picture_url"))}


def refresh_audience(bid, force=False):
    """Read the Facebook/Instagram audience from Meta now (no full sync): kept as this month's snapshot."""
    b = sma.get_brand(bid)
    if not b:
        raise ValueError("Brand not found.")
    k = (bid, "audience")
    if not force and time.time() - _RECENT.get(k, 0) < 600:
        return {"refreshed": False}
    _RECENT[k] = time.time()
    m = sma_meta.cfg(b)
    page_id, ig_id = m.get("page_id"), m.get("ig_id")
    if not page_id or not sma.secret(bid, "fb_page_token"):
        raise ValueError("Connect the brand's Facebook Page first (Settings).")
    if sma_meta.key(bid) in sma.SYNCING:
        raise ValueError("A Facebook/Instagram sync is running: the audience arrives with it.")
    notes = []
    aud = sma_meta._audience(bid, page_id, ig_id, notes)
    if aud:
        aud["at"] = sma.iso()
        d = sma_meta.data(bid) or {}
        d["audience"] = aud
        d.setdefault("audience_hist", {})[time.strftime("%Y-%m", time.gmtime())] = aud
        sma_meta.save_data(bid, d)
    return {"refreshed": bool(aud), "notes": notes[:6]}


def refresh(bid, net):
    b = sma.get_brand(bid)
    if not b:
        raise ValueError("Brand not found.")
    k = (bid, net)
    if time.time() - _RECENT.get(k, 0) < 600:
        return {"refreshed": False}
    _RECENT[k] = time.time()
    if net in ("facebook", "instagram"):
        m = sma_meta.cfg(b)
        page_id, ig_id = m.get("page_id"), m.get("ig_id")
        if not page_id or not sma.secret(bid, "fb_page_token"):
            raise ValueError("Connect the brand's Facebook Page first (Settings).")
        if net == "instagram" and not ig_id:
            raise ValueError("No Instagram account is linked to the brand's Facebook Page.")
        if sma_meta.key(bid) in sma.SYNCING:
            raise ValueError("A Facebook/Instagram sync is running: the page details arrive with it.")
        new = _fb(bid, page_id) if net == "facebook" else _ig(bid, ig_id)
        d = sma_meta.data(bid) or {}
        slot = "page" if net == "facebook" else "ig"
        d[slot] = {**(d.get(slot) or {}), **{x: v for x, v in new.items() if v is not None}}
        sma_meta.save_data(bid, d)
        return {"refreshed": True}
    if net == "youtube":
        sma_youtube.migrate(bid)
        done = 0
        for cid in [c.get("id") if isinstance(c, dict) else c for c in (sma_youtube.channels(b) or [])]:
            if not cid or sma_youtube.key(bid, cid) in sma.SYNCING:
                continue
            ch = sma_youtube.api(bid, f"{sma_youtube.DATA_API}/channels", {"part": "snippet,statistics,brandingSettings", "id": cid}, cid)
            c = (ch.get("items") or [{}])[0]
            s, st = c.get("snippet") or {}, c.get("statistics") or {}
            th = s.get("thumbnails") or {}
            ban = ((c.get("brandingSettings") or {}).get("image") or {}).get("bannerExternalUrl") or ""
            d = sma_youtube.data(bid, cid) or {}
            d["channel"] = {**(d.get("channel") or {}), "id": cid, "title": s.get("title"), "handle": s.get("customUrl", ""),
                            "subscribers": None if st.get("hiddenSubscriberCount") else sma_youtube._n(st.get("subscriberCount")),
                            "views": sma_youtube._n(st.get("viewCount")), "videos": sma_youtube._n(st.get("videoCount")), "bio": str(s.get("description") or "")[:600],
                            "pic": sma.cache_profile_img(bid, "yt_pic_" + cid, (th.get("high") or th.get("medium") or th.get("default") or {}).get("url")),
                            "cover": sma.cache_profile_img(bid, "yt_cover_" + cid, ban + "=w2120-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj" if ban else "")}
            sma_youtube.save_data(bid, cid, d)
            done += 1
        if not done:
            raise ValueError("Connect the brand's YouTube channel first (Settings).")
        return {"refreshed": True}
    if net == "x":
        handle = sma_extra.config(b)["handles"].get("x", "")
        if not handle:
            raise ValueError("Add the brand's X handle in Settings › Apify integration first.")
        tok = sma_extra.token(sma_extra.TOKEN_GROUP["x"])
        if not tok:
            raise ValueError("No Apify token for X (Sources › API keys).")
        its, _ = fetch.apify_run_capped(sma_extra.X_USER_ACTOR, {"twitterHandles": [handle], "maxItems": 1, "getFollowers": False, "getFollowing": False}, tok, 3)
        f = next((x for x in its if sma_extra._key(sma_extra._first(x, "userName", "username", "screen_name")) == sma_extra._key(handle)), None)
        if not f:
            raise ValueError(f"No X profile found for @{handle}: check the handle.")
        name = sma_extra.fname("x")
        d = sma_extra.load(bid, name)
        pr = d.get("profile") or {}
        if pr.get("handle", "").lower() not in ("", handle.lower()):
            pr = {}
        upd = {"handle": handle, "name": f.get("name"), "followers": sma_extra._n(sma_extra._first(f, "followers", "followersCount", "followers_count")),
               "following": sma_extra._n(sma_extra._first(f, "following", "followingCount")), "bio": (sma_extra._first(f, "description") or "")[:600] or None,
               "verified": bool(f.get("isBlueVerified") or f.get("isVerified")) or None,
               "pic": sma.cache_profile_img(bid, "x_pic_" + sma_extra._key(handle), sma_extra._first(f, "profilePicture")),
               "cover": sma.cache_profile_img(bid, "x_cover_" + sma_extra._key(handle), sma_extra._first(f, "coverPicture"))}
        d["profile"] = {**pr, **{x: v for x, v in upd.items() if v is not None}}
        sma_extra.save(bid, name, d)
        return {"refreshed": True}
    raise ValueError("This page fills in on its next Apify run (Settings › Apify integration).")
