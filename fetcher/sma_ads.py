"""Paid ads: read-only Meta (Facebook & Instagram) ad performance through the Marketing API.

Uses the user token saved when the brand connected Facebook & Instagram; it needs the ads_read
permission, which is part of the Meta connection (reconnect once if it was connected earlier).
The person who connected must have access to the ad account(s) in Meta Business Settings.

Nothing is written to Meta. Which ad accounts belong to a brand is stored on the brand record
(meta.ad_account_ids); figures are fetched on demand for the chosen dates and cached for 10 minutes.
"""
import json, re, threading, time
from datetime import date, timedelta

import sma
import sma_meta

CACHE, LOCK, TTL = {}, threading.Lock(), 600
LEVELS = {"campaign": ("campaign_id", "campaign_name"), "adset": ("adset_id", "adset_name"), "ad": ("ad_id", "ad_name")}
STATUS = {1: "Active", 2: "Disabled", 3: "Unsettled", 7: "Pending review", 8: "Pending closure", 9: "In grace period", 100: "Pending closure", 101: "Closed"}
# what "results" means for each campaign objective (first action type found wins); reach-based objectives use reach
RESULT = {
    "OUTCOME_TRAFFIC": [("landing_page_view", "Landing page views"), ("link_click", "Link clicks")],
    "LINK_CLICKS": [("link_click", "Link clicks")],
    "OUTCOME_ENGAGEMENT": [("onsite_conversion.messaging_conversation_started_7d", "Conversations started"), ("post_engagement", "Post engagements"), ("page_engagement", "Page engagements")],
    "POST_ENGAGEMENT": [("post_engagement", "Post engagements")],
    "PAGE_LIKES": [("like", "Page likes")],
    "MESSAGES": [("onsite_conversion.messaging_conversation_started_7d", "Conversations started")],
    "OUTCOME_LEADS": [("lead", "Leads"), ("onsite_conversion.lead_grouped", "Leads"), ("offsite_conversion.fb_pixel_lead", "Leads")],
    "LEAD_GENERATION": [("lead", "Leads"), ("onsite_conversion.lead_grouped", "Leads")],
    "OUTCOME_SALES": [("omni_purchase", "Purchases"), ("purchase", "Purchases"), ("offsite_conversion.fb_pixel_purchase", "Purchases")],
    "CONVERSIONS": [("omni_purchase", "Purchases"), ("purchase", "Purchases"), ("offsite_conversion.fb_pixel_purchase", "Purchases")],
    "VIDEO_VIEWS": [("video_view", "3-second video plays")],
    "OUTCOME_APP_PROMOTION": [("mobile_app_install", "App installs"), ("app_install", "App installs")],
    "APP_INSTALLS": [("mobile_app_install", "App installs")],
}
REACH_OBJ = {"OUTCOME_AWARENESS", "BRAND_AWARENESS", "REACH"}
ACTIONS = [("link_click", "link_clicks"), ("landing_page_view", "landing_page_views"), ("post_engagement", "engagements"), ("video_view", "video_views"),
           ("lead", "leads"), ("omni_purchase", "purchases"), ("onsite_conversion.messaging_conversation_started_7d", "conversations")]


def _granted(b):
    return set(str(sma_meta.cfg(b).get("granted_scopes") or "").replace(",", " ").split())


def _user_token(bid):
    b = sma.get_brand(bid)
    if not b:
        raise ValueError("Brand not found")
    tok = sma.secret(bid, "fb_user_token")
    if not tok:
        raise ValueError("Connect Facebook & Instagram for this brand first (Settings).")
    if "ads_read" not in _granted(b):
        raise ValueError("Reconnect Facebook & Instagram in this brand's Settings and allow ads access (ads_read), "
                         "as someone who has access to the brand's ad account.")
    return b, tok


def _get_all(bid, path, params, tok, cap=2000):
    out, prm = [], dict(params)
    for _ in range(40):
        j = sma_meta.graph(bid, path, prm, token=tok)
        out += j.get("data") or []
        after = ((j.get("paging") or {}).get("cursors") or {}).get("after")
        if not after or not (j.get("paging") or {}).get("next") or len(out) >= cap:
            break
        prm["after"] = after
    return out


def accounts(bid):
    b, tok = _user_token(bid)
    rows = _get_all(bid, "me/adaccounts", {"fields": "id,name,currency,account_status,timezone_name,business{name}", "limit": 200}, tok, cap=1000)
    accts = [{"id": a.get("id"), "name": a.get("name") or a.get("id"), "currency": a.get("currency") or "",
              "status": STATUS.get(a.get("account_status"), str(a.get("account_status") or "")), "timezone": a.get("timezone_name") or "",
              "business": (a.get("business") or {}).get("name", "")} for a in rows if a.get("id")]
    accts.sort(key=lambda a: (a["status"] != "Active", a["name"].lower()))
    return {"accounts": accts, "selected": selected(b, accts)}


def selected(b, accts=None):
    ids = list(sma_meta.cfg(b).get("ad_account_ids") or [])
    if not ids and accts is not None and len(accts) == 1:
        ids = [accts[0]["id"]]      # only one account visible: use it without asking
    return ids


def choose(bid, ids, email):
    ids = [str(i) for i in (ids or []) if re.fullmatch(r"act_\d{1,25}", str(i))][:20]
    known = {a["id"] for a in accounts(bid)["accounts"]}
    bad = [i for i in ids if i not in known]
    if bad:
        raise ValueError("These ad accounts aren't visible to the person who connected Facebook & Instagram: " + ", ".join(bad))
    sma.update_brand_record(bid, lambda r: r.setdefault("meta", {}).update({"ad_account_ids": ids}))
    sma.log(f"{bid}: ad accounts set to {', '.join(ids) or 'none'} by {email}")
    with LOCK:
        for k in [k for k in CACHE if k[0] == bid]:
            CACHE.pop(k, None)
    return ids


def _f(v):
    try:
        return float(v)
    except (TypeError, ValueError):
        return 0.0


def _acts(row, field="actions"):
    return {a.get("action_type"): _f(a.get("value")) for a in row.get(field) or [] if a.get("action_type")}


def _result(objective, acts, reach):
    if objective in REACH_OBJ:
        return reach, "Reach"
    for t, label in RESULT.get(objective or "", []):
        if acts.get(t):
            return acts[t], label
    return None, ""


def _metrics(r):
    acts = _acts(r)
    m = {"spend": _f(r.get("spend")), "impressions": int(_f(r.get("impressions"))), "reach": int(_f(r.get("reach"))),
         "clicks": int(_f(r.get("clicks"))), "link_clicks": int(_f(r.get("inline_link_clicks")) or acts.get("link_click", 0)),
         "frequency": _f(r.get("frequency")) or None}
    for t, k in ACTIONS:
        if k != "link_clicks":
            m[k] = int(acts.get(t, 0))
    th = _acts(r, "video_thruplay_watched_actions")
    m["thruplays"] = int(th.get("video_view", 0))
    return m, acts


def _ratios(m):
    im, cl, sp = m.get("impressions") or 0, m.get("link_clicks") or 0, m.get("spend") or 0
    m["ctr"] = cl / im * 100 if im else None
    m["cpc"] = sp / cl if cl else None
    m["cpm"] = sp / im * 1000 if im else None
    if m.get("frequency") is None and m.get("reach"):
        m["frequency"] = im / m["reach"]
    return m


def _day(s):
    try:
        return date.fromisoformat(str(s)[:10])
    except ValueError:
        raise ValueError("Dates must look like 2026-11-30.")


def insights(bid, since, until, level="campaign", fresh=False):
    b, tok = _user_token(bid)
    a, z = _day(since), _day(until)
    if a > z:
        raise ValueError("The start date is after the end date.")
    if z > date.today() + timedelta(days=1):
        z = date.today()
    if (date.today() - a).days > 37 * 30:
        raise ValueError("Meta keeps ad statistics for 37 months; choose a later start date.")
    level = level if level in LEVELS else "campaign"
    ids = selected(b)
    if not ids:
        acc = accounts(bid)
        ids = acc["selected"]
        if not ids:
            return {"need_choice": True, "accounts": acc["accounts"], "selected": []}
    key = (bid, tuple(ids), str(a), str(z), level)
    with LOCK:
        hit = CACHE.get(key)
    if hit and not fresh and time.time() - hit[0] < TTL:
        return hit[1]

    tr = json.dumps({"since": str(a), "until": str(z)})
    idf, namef = LEVELS[level]
    base = "spend,impressions,reach,frequency,clicks,inline_link_clicks,actions,video_thruplay_watched_actions"
    out = {"since": str(a), "until": str(z), "level": level, "accounts": [], "rows": [], "daily": {}, "platforms": {}, "errors": [], "fetched_at": sma.iso()}
    for act in ids:
        try:
            info = sma_meta.graph(bid, act, {"fields": "id,name,currency,account_status,timezone_name"}, token=tok)
            cur = info.get("currency") or ""
            tot = _get_all(bid, f"{act}/insights", {"level": "account", "time_range": tr, "fields": base}, tok)
            m, _ = _metrics(tot[0]) if tot else ({}, {})
            out["accounts"].append({"id": act, "name": info.get("name") or act, "currency": cur, "timezone": info.get("timezone_name") or "",
                                    "status": STATUS.get(info.get("account_status"), ""), "totals": _ratios(m) if tot else None})
            fields = f"{idf},{namef},objective,{base}" + (",campaign_id,campaign_name,adset_id,adset_name" if level == "ad" else ",campaign_id,campaign_name" if level == "adset" else "")
            for r in _get_all(bid, f"{act}/insights", {"level": level, "time_range": tr, "fields": fields, "limit": 500, "sort": "spend_descending"}, tok):
                m, acts = _metrics(r)
                res, rl = _result(r.get("objective"), acts, m["reach"])
                row = {"account": act, "currency": cur, "id": r.get(idf), "name": r.get(namef) or r.get(idf), "objective": (r.get("objective") or "").replace("OUTCOME_", "").replace("_", " ").title(),
                       "campaign": r.get("campaign_name", ""), "adset": r.get("adset_name", ""), "campaign_id": r.get("campaign_id") or (r.get(idf) if level == "campaign" else ""),
                       "adset_id": r.get("adset_id") or (r.get(idf) if level == "adset" else ""), "results": res, "result_type": rl}
                row.update(_ratios(m))
                row["cost_per_result"] = row["spend"] / res if res else None
                out["rows"].append(row)
            for r in _get_all(bid, f"{act}/insights", {"level": "account", "time_range": tr, "time_increment": 1, "fields": "spend,impressions,reach,clicks,inline_link_clicks", "limit": 500}, tok):
                d = out["daily"].setdefault(act, {})
                d[r.get("date_start", "")[:10]] = {"spend": _f(r.get("spend")), "impressions": int(_f(r.get("impressions"))), "reach": int(_f(r.get("reach"))),
                                                   "link_clicks": int(_f(r.get("inline_link_clicks")))}
            for r in _get_all(bid, f"{act}/insights", {"level": "account", "time_range": tr, "time_increment": 1, "breakdowns": "publisher_platform", "fields": "spend,impressions,reach", "limit": 500}, tok, cap=5000):
                dp = out.setdefault("daily_plat", {}).setdefault(r.get("date_start", "")[:10], {})
                o = dp.setdefault(r.get("publisher_platform") or "other", {"impressions": 0, "reach": 0, "spend": 0.0})
                o["impressions"] += int(_f(r.get("impressions"))); o["reach"] += int(_f(r.get("reach"))); o["spend"] += _f(r.get("spend"))
            for r in _get_all(bid, f"{act}/insights", {"level": "account", "time_range": tr, "breakdowns": "publisher_platform", "fields": "spend,impressions,reach,inline_link_clicks"}, tok):
                p = out["platforms"].setdefault(act, {})
                p[r.get("publisher_platform") or "other"] = {"spend": _f(r.get("spend")), "impressions": int(_f(r.get("impressions"))), "reach": int(_f(r.get("reach"))),
                                                             "link_clicks": int(_f(r.get("inline_link_clicks")))}
        except RuntimeError as e:
            out["errors"].append(f"{act}: {str(e)[:240]}")
    if level == "ad" and out["rows"]:
        _thumbs(bid, tok, out["rows"])
    with LOCK:
        CACHE[key] = (time.time(), out)
        if len(CACHE) > 300:
            for k in sorted(CACHE, key=lambda k: CACHE[k][0])[:100]:
                CACHE.pop(k, None)
    return out


GEO = {"country": "country", "region": "region"}


def geo(bid, since, until, level="campaign", dim="country", fresh=False):
    """Country or region split for every campaign / ad set / ad, so the page can add up any selection.
    Rows: {id, campaign_id, adset_id, key, spend, impressions, reach, link_clicks, engagements, results, result_type}."""
    b, tok = _user_token(bid)
    a, z = _day(since), _day(until)
    if a > z:
        raise ValueError("The start date is after the end date.")
    if z > date.today() + timedelta(days=1):
        z = date.today()
    if (date.today() - a).days > 37 * 30:
        raise ValueError("Meta keeps ad statistics for 37 months; choose a later start date.")
    level = level if level in LEVELS else "campaign"
    dim = dim if dim in GEO else "country"
    ids = selected(b)
    if not ids:
        ids = accounts(bid)["selected"]
        if not ids:
            return {"need_choice": True}
    key = ("geo", bid, tuple(ids), str(a), str(z), level, dim)
    with LOCK:
        hit = CACHE.get(key)
    if hit and not fresh and time.time() - hit[0] < TTL:
        return hit[1]
    tr = json.dumps({"since": str(a), "until": str(z)})
    idf, _ = LEVELS[level]
    fields = f"{idf},campaign_id,objective,spend,impressions,reach,inline_link_clicks,actions" + (",adset_id" if level == "ad" else "")
    out = {"since": str(a), "until": str(z), "level": level, "dim": dim, "rows": [], "errors": [], "fetched_at": sma.iso()}
    for act in ids:
        try:
            for r in _get_all(bid, f"{act}/insights", {"level": level, "time_range": tr, "breakdowns": GEO[dim], "fields": fields, "limit": 500}, tok, cap=20000):
                m, acts = _metrics(r)
                res, rl = _result(r.get("objective"), acts, m["reach"])
                out["rows"].append({"id": r.get(idf), "campaign_id": r.get("campaign_id", ""), "adset_id": r.get("adset_id") or (r.get(idf) if level == "adset" else ""),
                                    "key": r.get(GEO[dim]) or "Unknown", "spend": m["spend"], "impressions": m["impressions"], "reach": m["reach"],
                                    "link_clicks": m["link_clicks"], "engagements": m["engagements"], "results": res, "result_type": rl})
        except RuntimeError as e:
            out["errors"].append(f"{act}: {str(e)[:240]}")
    with LOCK:
        CACHE[key] = (time.time(), out)
    return out


CREATIVE = "thumbnail_url,image_url,video_id,body,title,object_type,effective_object_story_id,effective_instagram_media_id,instagram_permalink_url"


def _thumbs(bid, tok, rows):
    """Ad creatives: a small thumbnail, the full-size image (image ads: image_url; video ads: the video's largest frame),
    the ad text and a link to the promoted post. One request per 50 ads, plus one per 50 videos."""
    by = {r["id"]: r for r in rows if r.get("id")}
    ids = list(by)[:300]
    full, videos = {}, {}
    for i in range(0, len(ids), 50):
        part = ",".join(ids[i:i + 50])
        j = None
        for fields in (f"creative.thumbnail_width(480).thumbnail_height(480){{{CREATIVE}}}", f"creative{{{CREATIVE}}}"):
            try:
                j = sma_meta.graph(bid, "", {"ids": part, "fields": fields}, token=tok)
                break
            except RuntimeError:
                continue   # older API versions reject the size modifiers: ask again without them
        for aid, ad in (j or {}).items():
            c = (ad or {}).get("creative") or {}
            r = by.get(aid)
            if r is None:
                continue
            r["thumb"] = c.get("thumbnail_url") or ""
            r["title"] = str(c.get("title") or "")[:200]
            r["body"] = str(c.get("body") or "")[:1200]
            r["format"] = str(c.get("object_type") or "").lower()
            if c.get("image_url"):
                full[aid] = c["image_url"]
            elif c.get("video_id"):
                videos.setdefault(str(c["video_id"]), []).append(aid)
            sid = c.get("effective_object_story_id") or ""
            r["link"] = c.get("instagram_permalink_url") or (f"https://www.facebook.com/{sid}" if sid else "")
    vids = list(videos)[:150]
    for i in range(0, len(vids), 50):
        try:
            j = sma_meta.graph(bid, "", {"ids": ",".join(vids[i:i + 50]), "fields": "thumbnails{uri,width,height,is_preferred}"}, token=tok)
        except RuntimeError:
            continue
        for vid, v in (j or {}).items():
            ts = ((v or {}).get("thumbnails") or {}).get("data") or []
            best = max(ts, key=lambda t: (bool(t.get("is_preferred")), (t.get("width") or 0) * (t.get("height") or 0)), default=None)
            if best and best.get("uri"):
                for aid in videos.get(vid, []):
                    full.setdefault(aid, best["uri"])
    # keep copies on the server (Meta's image links expire, and PDF/PPT exports need same-site images); highest spend first
    for n, r in enumerate(sorted(by.values(), key=lambda r: -(r.get("spend") or 0))):
        if n >= 60:
            break
        if r.get("thumb"):
            r["thumb_name"] = sma.cache_thumb(bid, "ad", r["id"], r["thumb"]) or ""
        if full.get(r["id"]):
            r["full_name"] = sma.cache_thumb(bid, "adfull", r["id"], full[r["id"]]) or ""
