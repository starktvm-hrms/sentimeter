"""Brand report extras: report settings, X (via Apify) and monthly competitor follower counts (via Apify).

Report settings live in the brand record under "report":
  weekly: bool, sections: {handles, x, listening, competitors}, handles: {facebook, instagram, x, linkedin, youtube},
  alert_id: listening alert used for the sentiment slides, competitors: {national: [...], international: [...]}
  where each competitor is {name, facebook, instagram}.
Data files: <brand>/x.json and <brand>/competitors.json.
"""
import json, os, re, threading, time
from datetime import datetime, timedelta, timezone

import fetch
import sma

ENV_FILE = os.environ.get("SENTIMETER_ENV", "/etc/sentimeter.env")
X_ACTOR = fetch.X_ACTOR
IG_PROFILE_ACTOR = "apify~instagram-profile-scraper"
FB_PAGES_ACTOR = "apify~facebook-pages-scraper"
SECTIONS = ("handles", "x", "listening", "competitors", "pages", "follow", "audience", "content")
HANDLE_KEYS = ("facebook", "instagram", "x", "linkedin", "youtube", "tiktok")
APIFY_PLATFORMS = ("facebook", "instagram", "x", "linkedin", "youtube", "tiktok")
APIFY_ACTORS = {"facebook": "apify~facebook-posts-scraper", "instagram": "apify~instagram-post-scraper", "x": X_ACTOR,
                "linkedin": "harvestapi~linkedin-profile-posts", "youtube": "streamers~youtube-scraper", "tiktok": "clockworks~tiktok-scraper"}
TOKEN_GROUP = {"facebook": "meta", "instagram": "meta", "x": "x_linkedin", "linkedin": "x_linkedin", "youtube": "other", "tiktok": "other"}
SAMPLE_COMPETITORS = {
    "national": ["Madhya Pradesh Tourism", "Incredible India Tourism", "Gujarat Tourism", "Uttarakhand Tourism", "Goa Tourism",
                 "Rajasthan Tourism", "Uttar Pradesh Tourism"],
    "international": ["Australia", "Dubai", "Scotland", "Indonesia", "Spain", "Abu Dhabi", "Italy", "Singapore", "South Korea",
                      "USA", "Thailand", "Malaysia", "Vietnam", "Japan", "South Africa"],
}
BUSY = set()   # (bid, "x"|"competitors")


def env():
    out = {}
    try:
        for line in open(ENV_FILE):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                out[k.strip()] = v.strip().strip('"').strip("'")
    except FileNotFoundError:
        pass
    return out


def key_env():
    """Apify keys from the server's env file (the Sources page writes it), over the process environment."""
    return {**os.environ, **env()}


def token(group):
    """Whether this group has a key to start with (the first one); the actual key for a fetch comes from fetch.with_keys, which rotates."""
    L = fetch.key_lists(key_env())
    return ((L.get(group) or L.get("default") or [""])[0]).strip()


# ---------------- settings ----------------

def clean_handle(v, platform):
    """Accept @name, name or a profile URL; store the bare handle (YouTube keeps @handle or a channel id)."""
    v = str(v or "").strip()
    if not v:
        return ""
    v = re.sub(r"^https?://(www\.|m\.|mobile\.)?", "", v, flags=re.I)
    v = re.sub(r"^(facebook\.com|fb\.com|instagram\.com|x\.com|twitter\.com|linkedin\.com/company|linkedin\.com/in|youtube\.com/channel|youtube\.com/c|youtube\.com|tiktok\.com)/", "", v, flags=re.I)
    v = v.split("?")[0].strip("/").lstrip("@")
    if platform == "facebook" and v.startswith("profile.php"):
        return ""
    if not re.fullmatch(r"[A-Za-z0-9_.\-@/]{1,100}", v):
        raise ValueError(f"The {platform} handle '{v[:40]}' has unexpected characters. Use the handle or the profile link.")
    return v


def config(b):
    r = dict((b or {}).get("report") or {})
    secs = r.get("sections") or {}
    r["sections"] = {k: bool(secs.get(k, k in ("pages", "follow", "audience", "content"))) for k in SECTIONS}   # brand pages, follower comparison: on unless switched off
    r["handles"] = {k: (r.get("handles") or {}).get(k, "") for k in HANDLE_KEYS}
    r["weekly"] = bool(r.get("weekly"))
    ap = r.get("apify") or {}
    r["apify"] = {k: bool(ap.get(k, k == "x" and r["sections"]["x"])) for k in APIFY_PLATFORMS}
    r["alert_id"] = r.get("alert_id") or ""
    comp = r.get("competitors") or {}
    r["competitors"] = {g: list(comp.get(g) or []) for g in ("national", "international")}
    r["categories"] = [c for c in (r.get("categories") or []) if isinstance(c, dict) and c.get("name")]
    return r


def update(bid, body):
    rep = body.get("report")
    if rep is None:
        return
    if not isinstance(rep, dict):
        raise ValueError("Report settings are not valid.")
    cur = config(sma.get_brand(bid))
    if "weekly" in rep:
        cur["weekly"] = bool(rep["weekly"])
    if isinstance(rep.get("sections"), dict):
        cur["sections"] = {k: bool(rep["sections"].get(k, cur["sections"][k])) for k in SECTIONS}
    if isinstance(rep.get("apify"), dict):
        cur["apify"] = {k: bool(rep["apify"].get(k, cur["apify"][k])) for k in APIFY_PLATFORMS}
        cur["sections"]["x"] = cur["apify"]["x"]
    if isinstance(rep.get("handles"), dict):
        cur["handles"] = {k: clean_handle(rep["handles"].get(k, cur["handles"][k]), k) for k in HANDLE_KEYS}
    if "alert_id" in rep:
        v = str(rep["alert_id"] or "")
        if v and not re.fullmatch(r"[A-Za-z0-9_\-]{1,40}", v):  # "__brand__" = every alert linked to this brand
            raise ValueError("Unknown listening alert.")
        cur["alert_id"] = v
    if isinstance(rep.get("categories"), list):   # content categories: a post belongs to the first whose words appear in it
        cats = []
        for c in rep["categories"][:12]:
            name = " ".join(str((c or {}).get("name") or "").split())[:40]
            words = [" ".join(str(w).split())[:40] for w in ((c or {}).get("words") or []) if str(w).strip()][:40]
            if name and words:
                cats.append({"name": name, "words": words})
        cur["categories"] = cats
    if isinstance(rep.get("competitors"), dict):
        comp = {}
        for g in ("national", "international"):
            rows = rep["competitors"].get(g) or []
            if not isinstance(rows, list) or len(rows) > 40:
                raise ValueError("Up to 40 competitors per group.")  # one lookup per handle per month
            out = []
            for row in rows:
                name = " ".join(str((row or {}).get("name") or "").split())[:80]
                if not name:
                    continue
                out.append({"name": name, **{f: clean_handle(row.get(f), f) for f in ("facebook", "instagram", "x", "linkedin", "youtube")}})
            comp[g] = out
        cur["competitors"] = comp
    sma.update_brand_record(bid, lambda r: r.update({"report": cur}))


# ---------------- data files ----------------

def _path(bid, name):
    return sma._p(bid, name)


def load(bid, name):
    try:
        return json.load(open(_path(bid, name)))
    except Exception:
        return {}


def save(bid, name, d):
    p = _path(bid, name)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    tmp = p + ".tmp"
    json.dump(d, open(tmp, "w"))
    os.replace(tmp, p)


def _log(d, ok, msg, extra=None):
    d.setdefault("sync_log", []).append({"at": sma.iso(), "ok": ok, "message": msg[:400], **(extra or {})})
    d["sync_log"] = d["sync_log"][-20:]
    d["last_error"] = "" if ok else msg[:900]


def fname(plat):
    return "x.json" if plat == "x" else f"apify_{plat}.json"


def public(b):
    bid = b["id"]
    c = load(bid, "competitors.json")
    months = sorted((c.get("months") or {}).keys())
    month = datetime.now(timezone.utc).strftime("%Y-%m")
    st = {}
    for k in APIFY_PLATFORMS:
        d = load(bid, fname(k))
        st[k] = {"last_sync": d.get("last_sync"), "syncing": (bid, k) in BUSY, "last_error": d.get("last_error", ""), "last_note": d.get("last_note", ""),
                 "posts": len(d.get("posts") or []), "followers": (d.get("profile") or {}).get("followers"), "items_month": (d.get("billed") or {}).get(month, 0)}
    return {"config": config(b), "apify": st, "x": st["x"],
            "competitors": {"last_sync": c.get("last_sync"), "syncing": (bid, "competitors") in BUSY, "last_error": c.get("last_error", ""),
                            "months": months, "posts_syncing": (bid, "competitor_posts") in BUSY, "content_months": sorted((c.get("content") or {}).keys()),
                            "content_error": c.get("content_error", "")},
            "has_token": {"meta": bool(token("meta")), "x": bool(token("x_linkedin")), "other": bool(token("other"))}}


def data(bid):
    ap = {}
    for k in APIFY_PLATFORMS:
        d = load(bid, fname(k))
        d.pop("sync_log", None)
        ap[k] = d
    return {"x": ap["x"], "apify": ap, "competitors": load(bid, "competitors.json"), "promoted": load(bid, "promoted.json").get("tags") or {},
            "follow_manual": load(bid, "follow_manual.json").get("counts") or {}, "audience_manual": load(bid, "audience_manual.json").get("data") or {}}


# ---------------- promoted (paid) post tags: set by hand, override the platforms' own signals ----------------
PROMO_KEY = re.compile(r"(facebook|instagram|linkedin|youtube|x|tiktok):[A-Za-z0-9_:.\-]{1,140}")


def set_promoted(bid, key, value, user):
    key = str(key or "")
    if not PROMO_KEY.fullmatch(key):
        raise ValueError("Unknown post.")
    d = load(bid, "promoted.json")
    tags = d.setdefault("tags", {})
    if value is None:
        tags.pop(key, None)
    else:
        tags[key] = {"promoted": bool(value), "by": user, "at": sma.iso()}
    if len(tags) > 20000:
        raise ValueError("Too many tagged posts.")
    save(bid, "promoted.json", d)
    return tags


# ---------------- X via Apify ----------------

def _x_date(v):
    for fmt in ("%a %b %d %H:%M:%S %z %Y", "%Y-%m-%dT%H:%M:%S.%fZ", "%Y-%m-%dT%H:%M:%SZ"):
        try:
            d = datetime.strptime(str(v), fmt)
            return (d if d.tzinfo else d.replace(tzinfo=timezone.utc)).astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        except Exception:
            continue
    return ""


def _n(v):
    try:
        return int(float(v))
    except Exception:
        return None


def sync_x(bid, full=False):
    return sync_scrape(bid, "x", full)


# ---------------- brand's own public posts via Apify (all platforms) ----------------

def _first(i, *paths):
    """Like fetch.g, but also understands list indexes such as media.0.thumbnail."""
    for p in paths:
        v = i
        for part in p.split("."):
            if isinstance(v, list):
                v = v[int(part)] if part.isdigit() and int(part) < len(v) else None
            elif isinstance(v, dict):
                v = v.get(part)
            else:
                v = None
            if v is None:
                break
        if v not in (None, "", []):
            return v
    return None


def _date(v):
    if isinstance(v, (int, float)):
        v = v / 1000 if v > 1e11 else v
        return sma.iso(v)
    if isinstance(v, dict):
        v = v.get("date") or v.get("timestamp")
        return _date(v) if v else ""
    s = str(v or "")
    if re.fullmatch(r"\d{9,13}", s):
        return _date(int(s))
    d = _x_date(s)
    if d:
        return d
    try:
        dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
        return (dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)).astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    except Exception:
        return ""


def scrape_input(plat, h, cap, since, full, actor=None, until=""):
    if plat == "facebook":
        return {"startUrls": [{"url": f"https://www.facebook.com/{h}"}], "resultsLimit": cap, "onlyPostsNewerThan": since}
    if plat == "instagram":
        return {"username": [h], "resultsLimit": cap, "onlyPostsNewerThan": since, "skipPinnedPosts": True}
    if plat == "x":
        return fetch.x_input(actor or X_ACTOR, handles=[h], since=since, total=cap, apidojo_extra={"includeSearchTerms": False}, until=until)
    if plat == "linkedin":
        return {"targetUrls": [f"https://www.linkedin.com/company/{h}/"], "maxPosts": cap, "postedLimit": "month" if full else "week", "includeReposts": False}
    if plat == "youtube":
        url = h if h.startswith("UC") and len(h) == 24 and not h.startswith("@") else ("@" + h.lstrip("@"))
        url = f"https://www.youtube.com/channel/{h}" if url == h else f"https://www.youtube.com/{url}"
        half = max(1, cap // 2)
        return {"startUrls": [{"url": url}], "maxResults": half, "maxResultsShorts": half, "maxResultStreams": 0, "sortVideosBy": "NEWEST",
                "oldestPostDate": since}
    if plat == "tiktok":
        return {"profiles": [h], "resultsPerPage": cap, "profileSorting": "latest", "excludePinnedPosts": True, "oldestPostDateUnified": since}


def scrape_map(plat, i, h):
    """One actor item -> (post or None, profile dict or None)."""
    if plat == "x":
        au = i.get("author") or {}
        mine = str(au.get("userName") or "").lower() == h.lower()
        prof = {"name": au.get("name"), "followers": _n(au.get("followers")), "following": _n(au.get("following")),
                "pic_url": _first(au, "profilePicture", "profile_image_url_https"), "cover_url": _first(au, "coverPicture", "profile_banner_url"),
                "bio": _first(au, "description", "profile_bio.description"), "verified": bool(au.get("isBlueVerified") or au.get("isVerified")) or None} if mine else None
        if not mine or i.get("isRetweet") or i.get("retweet"):
            return None, prof
        pid = str(i.get("id") or "")
        return ({"id": pid, "text": str(i.get("fullText") or i.get("text") or "")[:1200], "published": _x_date(i.get("createdAt")),
                 "url": i.get("url") or i.get("twitterUrl") or f"https://x.com/{h}/status/{pid}",
                 "picture": _first(i, "extendedEntities.media.0.media_url_https", "entities.media.0.media_url_https", "media.0.media_url_https", "media.0.url") or "",
                 "media": _first(i, "extendedEntities.media.0.type", "entities.media.0.type", "media.0.type") or "",
                 "likes": _n(i.get("likeCount")), "reposts": _n(i.get("retweetCount")), "replies": _n(i.get("replyCount")),
                 "quotes": _n(i.get("quoteCount")), "bookmarks": _n(i.get("bookmarkCount")), "views": _n(i.get("viewCount"))} if pid else None), prof
    if plat == "facebook":
        pid = str(_first(i, "postId", "id") or "")
        return ({"id": pid, "text": str(_first(i, "text", "message", "postText") or "")[:1200], "published": _date(_first(i, "time", "timestamp", "date")),
                 "url": _first(i, "url", "topLevelUrl") or "", "picture": _first(i, "media.0.thumbnail", "media.0.photo_image.uri", "media.0.image.uri", "thumbnail", "fullPicture") or "",
                 "likes": _n(_first(i, "likes", "reactionsCount")), "comments": _n(_first(i, "comments", "commentsCount")), "shares": _n(_first(i, "shares", "sharesCount")),
                 "views": _n(_first(i, "viewsCount", "videoViewCount")),
                 "media": "video" if (_first(i, "viewsCount", "videoViewCount") is not None or _first(i, "media.0.__typename") == "Video") else ""} if pid else None), None
    if plat == "instagram":
        pid = str(_first(i, "id", "shortCode") or "")
        prof = {"name": i.get("ownerFullName"), "followers": None} if i.get("ownerUsername") else None
        return ({"id": pid, "text": str(i.get("caption") or "")[:1200], "published": _date(i.get("timestamp")), "url": i.get("url") or "",
                 "picture": _first(i, "displayUrl", "images.0", "thumbnailUrl") or "", "type": i.get("type") or "",
                 "likes": _n(i.get("likesCount")), "comments": _n(i.get("commentsCount")), "views": _n(_first(i, "videoPlayCount", "videoViewCount"))} if pid else None), prof
    if plat == "linkedin":
        pid = str(_first(i, "id", "entityId", "linkedinUrl", "url") or "")
        foll = _n(_first(i, "author.info.followers", "author.followers", "author.followerCount"))
        return ({"id": pid, "text": str(_first(i, "content", "text", "commentary") or "")[:1200], "published": _date(_first(i, "postedAt.timestamp", "postedAt.date", "postedAt", "date")),
                 "url": _first(i, "linkedinUrl", "url", "postUrl") or "", "picture": _first(i, "postImages.0.url", "images.0.url", "image.url", "article.image.url") or "",
                 "likes": _n(_first(i, "engagement.likes", "numLikes")), "comments": _n(_first(i, "engagement.comments", "numComments")),
                 "shares": _n(_first(i, "engagement.shares", "numShares")),
                 "media": "video" if _first(i, "postVideo", "video", "videoUrl") else ("document" if _first(i, "document", "postDocument") else "")} if pid else None), ({"name": _first(i, "author.name"), "followers": foll} if foll is not None else None)
    if plat == "youtube":
        pid = str(_first(i, "id") or "")
        prof = {"name": i.get("channelName"), "followers": _n(_first(i, "numberOfSubscribers", "channelSubscribers"))}
        return ({"id": pid, "title": str(i.get("title") or "")[:300], "text": str(_first(i, "text", "description") or "")[:1200], "published": _date(_first(i, "date", "uploadDate", "publishedAt")),
                 "url": i.get("url") or f"https://www.youtube.com/watch?v={pid}", "picture": _first(i, "thumbnailUrl", "thumbnail") or (f"https://i.ytimg.com/vi/{pid}/mqdefault.jpg" if pid else ""),
                 "likes": _n(i.get("likes")), "comments": _n(_first(i, "commentsCount", "comments")), "views": _n(i.get("viewCount"))} if pid else None), prof
    if plat == "tiktok":
        pid = str(_first(i, "id") or "")
        prof = {"name": _first(i, "authorMeta.nickName", "authorMeta.name"), "followers": _n(_first(i, "authorMeta.fans"))}
        return ({"id": pid, "text": str(i.get("text") or "")[:1200], "published": _date(_first(i, "createTimeISO", "createTime")), "url": i.get("webVideoUrl") or "",
                 "picture": _first(i, "videoMeta.coverUrl", "covers.0") or "", "likes": _n(i.get("diggCount")), "comments": _n(i.get("commentCount")),
                 "shares": _n(i.get("shareCount")), "saves": _n(i.get("collectCount")), "views": _n(i.get("playCount"))} if pid else None), prof
    return None, None


def actor_for(plat):
    """The Apify actor for a brand's own posts. X follows the X actor chosen on Sources & keys (one setting for listening and brand posts)."""
    if plat == "x":
        try:
            a = str((fetch.load_settings().get("actors") or {}).get("x") or "").strip()
            if re.fullmatch(r"[A-Za-z0-9_.\-]+[~/][A-Za-z0-9_.\-]+", a):
                return a.replace("/", "~")
        except Exception:
            pass
    return APIFY_ACTORS[plat]


def sync_scrape(bid, plat, full=False, frm=None, to=None):
    """Collect a brand's own posts with Apify. frm/to (YYYY-MM-DD, X only): fetch that date range instead of the newest posts (a past month)."""
    b = sma.get_brand(bid)
    handle = config(b)["handles"].get(plat, "")
    name = fname(plat)
    d = load(bid, name)
    month = datetime.now(timezone.utc).strftime("%Y-%m")
    try:
        if not handle:
            raise ValueError(f"Add the brand's {plat} handle in Settings first.")
        tok = token(TOKEN_GROUP[plat])
        if not tok:
            raise ValueError("No Apify token for this platform. Add it in Sources > API keys (shared by all brands).")
        if (d.get("profile") or {}).get("handle", "").lower() != handle.lower():
            d = {"followers_hist": {}, "posts": [], "billed": d.get("billed") or {}}
        last = max([p.get("published", "") for p in d.get("posts") or []] or [""])
        back = bool(frm and to and plat == "x")
        first = (full or not last) and not back
        since = sma.iso(time.time() - 35 * 86400) if first else sma.iso(min(time.time() - 7 * 86400, datetime.strptime(last, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc).timestamp() - 2 * 86400))
        cap = 400 if back else 60 if first else 30
        until = ""
        if back:   # a past period: everything the account posted between frm and to
            since = frm + "T00:00:00Z"
            until = (datetime.strptime(to, "%Y-%m-%d") + timedelta(days=1)).strftime("%Y-%m-%d")

        def run(since_day):
            return fetch.with_keys(TOKEN_GROUP[plat], lambda t: fetch.apify_run_capped(actor_for(plat), scrape_input(plat, handle, cap, since_day, first, actor_for(plat), until), t, cap),
                                   key_env(), label=f"{sma.get_brand(bid)['name']} {plat} posts" + (f" {frm}..{to}" if back else ""))

        def parse(items):
            posts, prof, why = [], {}, {"items": len(items), "flagged": 0, "reposts": 0, "others": 0, "undated": 0, "msgs": [], "authors": set()}
            for i in items:
                if not isinstance(i, dict):
                    continue
                if i.get("noResults") or i.get("error") or i.get("demo"):
                    why["flagged"] += 1
                    m = str(i.get("error") or i.get("message") or i.get("errorDescription") or ("Apify found no results" if i.get("noResults") else "")).strip()
                    if m and m not in why["msgs"]:
                        why["msgs"].append(m[:200])
                    continue
                post, pr = scrape_map(plat, i, handle)
                if pr:
                    prof.update({k: v for k, v in pr.items() if v is not None})
                if post and post.get("published"):
                    posts.append(post)
                elif post:
                    why["undated"] += 1
                elif plat == "x" and (i.get("isRetweet") or i.get("retweet")):
                    why["reposts"] += 1
                else:
                    why["others"] += 1
                    au = str(_first(i, "author.userName", "ownerUsername", "username") or "")
                    if au:
                        why["authors"].add(au)
            return posts, prof, why

        (items, billed), tok = run(since[:10])
        posts, prof, why = parse(items)
        if first and not posts:   # nothing in the last 35 days: look back a year once (accounts that post rarely)
            since = sma.iso(time.time() - 365 * 86400)
            (items2, b2), tok = run(since[:10])
            billed += b2
            posts, prof2, why = parse(items2)
            prof.update(prof2)
        if plat == "x" and tok and prof.get("followers") is None:
            try:  # follower count from the profile when no own tweet carried it
                its, b2 = fetch.apify_run_capped(X_USER_ACTOR, {"twitterHandles": [handle], "maxItems": 1, "getFollowers": False, "getFollowing": False}, tok, 3)
                f = next((x for x in its if _key(_first(x, "userName", "username", "screen_name")) == _key(handle)), None)
                if f:
                    prof.update({"name": f.get("name") or prof.get("name"), "followers": _n(_first(f, "followers", "followersCount", "followers_count"))})
                    prof.update({k: v for k, v in {"pic_url": _first(f, "profilePicture"), "cover_url": _first(f, "coverPicture"), "bio": _first(f, "description"),
                                                   "following": _n(_first(f, "following", "followingCount"))}.items() if v})
                elif not its:
                    why["msgs"].append(f"No X profile found for @{handle}: check the handle")
                billed += b2
            except Exception as e:
                sma.log(f"x followers {bid}: {e}")
        if plat in ("facebook", "instagram") and tok:
            try:  # follower count: one profile lookup
                if plat == "instagram":
                    its, b2 = fetch.apify_run_capped(IG_PROFILE_ACTOR, {"usernames": [handle]}, tok, 2)
                    f = next((x for x in its if _key(x.get("username")) == _key(handle)), None)
                    if f:
                        prof.update({"name": f.get("fullName") or prof.get("name"), "followers": _n(f.get("followersCount"))})
                        prof.update({k: v for k, v in {"pic_url": _first(f, "profilePicUrlHD", "profilePicUrl"), "bio": f.get("biography"),
                                                       "following": _n(f.get("followsCount"))}.items() if v})
                else:
                    its, b2 = fetch.apify_run_capped(FB_PAGES_ACTOR, {"startUrls": [{"url": f"https://www.facebook.com/{handle}"}]}, tok, 2)
                    f = its[0] if its else None
                    if f:
                        prof.update({"name": f.get("title") or f.get("pageName"), "followers": _n(f.get("followers") if f.get("followers") is not None else f.get("likes"))})
                        prof.update({k: v for k, v in {"pic_url": _first(f, "profilePictureUrl", "profilePhoto"), "cover_url": _first(f, "coverPhotoUrl"),
                                                       "bio": _first(f, "intro", "info.0")}.items() if v})
                billed += b2
            except Exception as e:
                sma.log(f"{plat} followers {bid}: {e}")
        for p in posts:
            p["thumb"] = sma.cache_thumb(bid, plat[:2] if plat != "x" else "x", p["id"], p.get("picture")) or None
        d["posts"] = sma.merge_posts(d.get("posts"), posts)
        pic_url, cover_url = prof.pop("pic_url", None), prof.pop("cover_url", None)
        if isinstance(prof.get("bio"), str):
            prof["bio"] = prof["bio"][:600]
        d["profile"] = {**(d.get("profile") or {}), "handle": handle, **{k: v for k, v in prof.items() if v is not None}}
        if pic_url or d["profile"].get("pic"):
            d["profile"]["pic"] = sma.cache_profile_img(bid, f"{plat}_pic_{_key(handle)}", pic_url)
        if cover_url or d["profile"].get("cover"):
            d["profile"]["cover"] = sma.cache_profile_img(bid, f"{plat}_cover_{_key(handle)}", cover_url)
        if prof.get("followers") is not None:
            d.setdefault("followers_hist", {})[datetime.now(timezone.utc).strftime("%Y-%m-%d")] = prof["followers"]
        d.setdefault("billed", {})[month] = (d.get("billed") or {}).get(month, 0) + billed
        d["last_sync"] = sma.iso()
        note = ""
        if not posts:
            bits = []
            if why["msgs"]:
                bits.append("Apify said: " + "; ".join(why["msgs"][:3]))
            if why["reposts"]:
                bits.append(f"{why['reposts']} were reposts")
            if why["others"]:
                bits.append(f"{why['others']} were by other accounts" + (f" ({', '.join(sorted(why['authors'])[:3])})" if why["authors"] else ""))
            if why["undated"]:
                bits.append(f"{why['undated']} had no date")
            note = (f"No posts by {handle} since {since[:10]}. " + (f"Apify returned {why['items']} item{'s' if why['items'] != 1 else ''}: " + "; ".join(bits) + "." if bits else
                    "Apify returned nothing for this account: check the handle, and that the account is public."))[:600]
        if back:
            note = f"Fetched {frm} to {to}: {len(posts)} post{'s' if len(posts) != 1 else ''}." + (f" {note}" if note else "")
            d.setdefault("backfills", {})[frm[:7] if frm[:7] == to[:7] else f"{frm}..{to}"] = {"at": sma.iso(), "posts": len(posts)}
        d["last_note"] = note
        _log(d, True, f"{len(posts)} posts" + (f" ({note})" if note else ""), {"billed": billed})
        if not back:
            d["last_sync_date"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    except Exception as e:
        _log(d, False, f"{plat}: {e}")
        sma.log(f"apify {plat} sync {bid}: {e}")
    d["last_attempt_at"] = sma.iso()
    save(bid, name, d)


# ---------------- competitors via Apify ----------------

def _key(h):
    return str(h or "").strip().lstrip("@").lower()


COMP_PLATS = {"fb": "facebook", "ig": "instagram", "x": "x", "li": "linkedin", "yt": "youtube"}
X_USER_ACTOR = "apidojo~twitter-user-scraper"
LI_COMPANY_ACTOR = "harvestapi~linkedin-company"
YT_CHANNEL_ACTOR = "streamers~youtube-scraper"


def competitor_handles(b):
    """{"fb": [...], "ig": [...], ...}: every competitor handle per platform, plus the brand's own handles."""
    cfg = config(b)
    rows = cfg["competitors"]["national"] + cfg["competitors"]["international"]
    out = {}
    for pk, field in COMP_PLATS.items():
        k = (lambda h: str(h or "").strip().lstrip("@")) if pk == "yt" else _key  # YouTube channel IDs are case-sensitive
        hs = {k(r.get(field)) for r in rows if r.get(field)}
        if cfg["handles"].get(field):
            hs.add(k(cfg["handles"][field]))
        out[pk] = sorted({h for h in hs if h}, key=str.lower)
        if pk == "yt":
            seen, uniq = set(), []
            for h in out[pk]:
                if h.lower() not in seen:
                    seen.add(h.lower())
                    uniq.append(h)
            out[pk] = uniq
    return out


def _norm(s):
    return re.sub(r"[^a-z0-9]", "", str(s or "").lower())


def _yt_api(handles):
    key = env().get("YOUTUBE_API_KEY") or os.environ.get("YOUTUBE_API_KEY")
    if not key:
        return None
    import urllib.parse, urllib.request
    base = os.environ.get("SENTIMETER_YT_KEY_BASE", "https://www.googleapis.com/youtube/v3")
    got = {}
    for h in handles:
        q = {"part": "statistics,snippet", "key": key}
        q.update({"id": h} if re.fullmatch(r"UC[A-Za-z0-9_\-]{22}", h) else {"forHandle": "@" + h})
        try:
            with urllib.request.urlopen(f"{base}/channels?" + urllib.parse.urlencode(q), timeout=20) as r:
                it = (json.loads(r.read()).get("items") or [None])[0]
            if it and not (it.get("statistics") or {}).get("hiddenSubscriberCount"):
                got[h.lower()] = (_n((it.get("statistics") or {}).get("subscriberCount")), ((it.get("snippet") or {}).get("title") or "")[:80])
        except Exception as e:
            sma.log(f"youtube competitor {h}: {e}")
    return got


def _collect(pk, hs, tok):
    """Follower counts for one platform: {handle: (count, account name)}."""
    got = {}
    if pk == "ig":
        items, _ = fetch.apify_run_capped(IG_PROFILE_ACTOR, {"usernames": hs}, tok, len(hs) + 2)
        for i in items:
            k = _key(i.get("username"))
            if k in hs and _n(i.get("followersCount")) is not None:
                got[k] = (_n(i.get("followersCount")), str(i.get("fullName") or "")[:80])
    elif pk == "fb":
        items, _ = fetch.apify_run_capped(FB_PAGES_ACTOR, {"startUrls": [{"url": f"https://www.facebook.com/{h}"} for h in hs]}, tok, len(hs) + 2)
        for i in items:
            urls = " ".join(str(i.get(f) or "") for f in ("facebookUrl", "pageUrl", "url", "inputUrl")).lower()
            k = next((h for h in hs if re.search(r"facebook\.com/" + re.escape(h) + r"(/|\b|$)", urls)), None) or (_key(i.get("pageName")) if _key(i.get("pageName")) in hs else None)
            n = _n(i.get("followers")) if i.get("followers") is not None else _n(i.get("likes"))
            if k and n is not None:
                got[k] = (n, str(i.get("title") or i.get("pageName") or "")[:80])
    elif pk == "x":
        items, _ = fetch.apify_run_capped(X_USER_ACTOR, {"twitterHandles": hs, "maxItems": len(hs), "getFollowers": False, "getFollowing": False}, tok, len(hs) + 2)
        by = {_norm(h): h for h in hs}
        for i in items:
            k = by.get(_norm(_first(i, "userName", "username", "screen_name", "author.userName")))
            n = _n(_first(i, "followers", "followersCount", "followers_count", "author.followers"))
            if k and n is not None:
                got[k] = (n, str(_first(i, "name", "author.name") or "")[:80])
    elif pk == "li":
        items, _ = fetch.apify_run_capped(LI_COMPANY_ACTOR, {"companies": [f"https://www.linkedin.com/company/{h}/" for h in hs]}, tok, len(hs) + 2)
        by = {_norm(h): h for h in hs}
        for i in items:
            ident = _first(i, "universalName", "publicIdentifier", "linkedinUrl", "url", "companyUrl") or ""
            k = by.get(_norm(str(ident).rstrip("/").split("/")[-1])) or by.get(_norm(i.get("name")))
            n = _n(_first(i, "followerCount", "followersCount", "followers", "follower_count"))
            if k and n is not None:
                got[k] = (n, str(i.get("name") or "")[:80])
    elif pk == "yt":
        api = _yt_api(hs)
        if api is not None:
            got.update({h: v for h, v in api.items() if v[0] is not None})
            hs = [h for h in hs if h.lower() not in got]
        for h in hs:  # no API key, or not found through the API: one Apify lookup per channel
            url = f"https://www.youtube.com/channel/{h}" if re.fullmatch(r"UC[A-Za-z0-9_\-]{22}", h) else f"https://www.youtube.com/@{h}"
            items, _ = fetch.apify_run_capped(YT_CHANNEL_ACTOR, {"startUrls": [{"url": url}], "maxResults": 1, "maxResultsShorts": 0, "maxResultStreams": 0}, tok, 2)
            i = next((x for x in items if _n(x.get("numberOfSubscribers")) is not None), None)
            if i:
                got[h.lower()] = (_n(i.get("numberOfSubscribers")), str(i.get("channelName") or "")[:80])
    return got


def sync_competitors(bid):
    b = sma.get_brand(bid)
    d = load(bid, "competitors.json")
    month = datetime.now(timezone.utc).strftime("%Y-%m")
    try:
        hs = competitor_handles(b)
        if not any(hs.values()):
            raise ValueError("Add competitor handles in the Competitors tab first.")
        snap = (d.get("months") or {}).get(month) or {}
        for pk in COMP_PLATS:
            snap.setdefault(pk, {})
        snap.setdefault("names", {})
        errors, missing, found = [], [], 0
        for pk, lst in hs.items():
            if not lst:
                continue
            group = {"fb": "meta", "ig": "meta", "x": "x_linkedin", "li": "x_linkedin", "yt": "other"}[pk]
            tok = token(group)
            if not tok and not (pk == "yt" and (env().get("YOUTUBE_API_KEY") or os.environ.get("YOUTUBE_API_KEY"))):
                errors.append((COMP_PLATS[pk].title(), "no Apify token"))
                continue
            try:
                if tok:
                    got, _ = fetch.with_keys(group, lambda t: _collect(pk, lst, t), key_env(), label=f"competitors {COMP_PLATS[pk]}")
                else:
                    got = _collect(pk, lst, "")
            except Exception as e:
                errors.append((COMP_PLATS[pk].title(), str(e)))
                continue
            for h, (n, name) in got.items():
                snap[pk][h] = n
                if name:
                    snap["names"][f"{pk}:{h}"] = name
            found += len(got)
            missing += [f"{COMP_PLATS[pk].title()} {h}" for h in lst if h.lower() not in snap[pk]]
        snap["at"] = sma.iso()
        d.setdefault("months", {})[month] = snap
        d["last_sync"] = sma.iso()
        by = {}
        for plat, why in errors:   # one line per distinct reason ("Facebook and Instagram: ...")
            by.setdefault(why, []).append(plat)
        errors = [f"{' and '.join(ps)}: {why}" for why, ps in by.items()]
        msg = "; ".join(errors + ([f"Not found: {', '.join(missing[:8])}{'…' if len(missing) > 8 else ''}"] if missing else [])) or "OK"
        _log(d, not errors, msg, {"found": found, "missing": len(missing)})
        if missing and not errors:
            d["last_error"] = msg
    except Exception as e:
        _log(d, False, str(e))
        sma.log(f"competitors sync {bid}: {e}")
    d["last_attempt_month"] = month
    save(bid, "competitors.json", d)


# ---------------- competitors' public posts (Apify): what they posted in a month and how it performed ----------------
CP_PLATS = {"fb": "facebook", "ig": "instagram", "x": "x"}
CP_PER = 40   # posts per competitor and platform per month (cost cap)


def _owner(pk, i):
    """Which tracked account an actor item belongs to."""
    if pk == "x":
        return _key(_first(i, "author.userName", "author.username"))
    if pk == "ig":
        return _key(_first(i, "ownerUsername", "username"))
    u = str(_first(i, "facebookUrl", "inputUrl", "pageUrl", "user.profileUrl", "url") or "")
    m = re.search(r"facebook\.com/(?:pg/)?([^/?#]+)", u, re.I)
    return _key(m.group(1) if m else _first(i, "pageName", "user.name"))


def _post_eng(p):
    return sum(int(p.get(k) or 0) for k in ("likes", "comments", "shares", "reposts", "replies", "quotes", "bookmarks"))


def sync_competitor_posts(bid, month=None):
    """Collect every competitor's (and the brand's own) public posts for a month on Facebook, Instagram and X,
    and keep per-account totals plus the top post: competitors.json["content"][month][fb|ig|x][handle]."""
    b = sma.get_brand(bid)
    d = load(bid, "competitors.json")
    if not month:
        t = datetime.now(timezone.utc).replace(day=1) - timedelta(days=1)
        month = t.strftime("%Y-%m")
    if not re.fullmatch(r"20\d\d-(0[1-9]|1[0-2])", str(month)):
        raise ValueError("Choose a month like 2026-11.")
    y, mo = int(month[:4]), int(month[5:])
    since = f"{month}-01"
    until = f"{y + (mo == 12):04d}-{(mo % 12) + 1:02d}-01"
    errors, out, billed_all = [], (d.get("content") or {}).get(month) or {}, 0
    try:
        hs = competitor_handles(b)
        if not any(hs.get(pk) for pk in CP_PLATS):
            raise ValueError("Add competitor Facebook, Instagram or X handles in Competitor Analysis first.")
        for pk, plat in CP_PLATS.items():
            lst = hs.get(pk) or []
            if not lst:
                continue
            group = TOKEN_GROUP[plat]
            if not token(group):
                errors.append(f"{plat.title()}: no Apify token")
                continue
            cap = CP_PER * len(lst)
            actor = actor_for(plat)
            if pk == "x":
                payload = fetch.x_input(actor, handles=lst, since=since, until=until, total=cap)
            elif pk == "ig":
                payload = {"username": lst, "resultsLimit": CP_PER, "onlyPostsNewerThan": since, "skipPinnedPosts": True}
            else:
                payload = {"startUrls": [{"url": f"https://www.facebook.com/{h}"} for h in lst], "resultsLimit": CP_PER, "onlyPostsNewerThan": since}
            try:
                (items, billed), _ = fetch.with_keys(group, lambda t: fetch.apify_run_capped(actor, payload, t, cap), key_env(), label=f"competitor posts {plat} {month}")
            except Exception as e:
                errors.append(f"{plat.title()}: {str(e)[:200]}")
                continue
            billed_all += billed
            want = {h.lower(): h for h in lst}
            agg = {}
            for i in items:
                if not isinstance(i, dict) or i.get("noResults") or i.get("error"):
                    continue
                h = _owner(pk, i)
                if h not in want:
                    continue
                post, _ = scrape_map(plat, i, want[h])
                if not post or not post.get("published") or not (since <= post["published"][:10] < until):
                    continue
                if plat == "x" and (i.get("isRetweet") or i.get("retweet")):
                    continue
                a = agg.setdefault(h, {"posts": 0, "likes": 0, "comments": 0, "shares": 0, "views": 0, "eng": 0, "has_views": False, "top": None, "ids": set()})
                if post["id"] in a["ids"]:
                    continue
                a["ids"].add(post["id"])
                e = _post_eng(post)
                a["posts"] += 1
                a["likes"] += int(post.get("likes") or 0)
                a["comments"] += int(post.get("comments") or post.get("replies") or 0)
                a["shares"] += int(post.get("shares") or post.get("reposts") or 0)
                if post.get("views") is not None:
                    a["views"] += int(post["views"] or 0)
                    a["has_views"] = True
                a["eng"] += e
                if not a["top"] or e > a["top"]["eng"]:
                    a["top"] = {"text": (post.get("text") or post.get("title") or "")[:200], "url": post.get("url") or "", "eng": e, "published": post["published"]}
            res = {}
            for h in lst:
                a = agg.get(h.lower())
                if a:
                    a.pop("ids", None)
                    if not a.pop("has_views"):
                        a["views"] = None
                    res[h.lower()] = a
                else:
                    res[h.lower()] = {"posts": 0, "likes": 0, "comments": 0, "shares": 0, "views": None, "eng": 0, "top": None}
            out[pk] = res
        out["at"] = sma.iso()
        d.setdefault("content", {})[month] = out
        d.setdefault("billed_posts", {})[month] = (d.get("billed_posts") or {}).get(month, 0) + billed_all
        d["content_error"] = "; ".join(errors)[:600]
        _log(d, not errors, f"competitor posts {month}: " + ("; ".join(errors) or "OK"))
    except Exception as e:
        d["content_error"] = str(e)[:600]
        _log(d, False, f"competitor posts {month}: {e}")
        sma.log(f"competitor posts {bid} {month}: {e}")
    d.setdefault("content_attempt", {})[month] = sma.iso()
    save(bid, "competitors.json", d)


FOLLOW_NETS = ("facebook", "instagram", "youtube", "x", "linkedin", "tiktok", "pinterest", "reddit")


def set_follow_manual(bid, net, month, value, user=""):
    """A brand's own follower count at the end of a month, typed by hand. Used only where no automatic count exists."""
    if net not in FOLLOW_NETS or not re.fullmatch(r"20\d\d-(0[1-9]|1[0-2])", str(month)):
        raise ValueError("Unknown platform or month.")
    d = load(bid, "follow_manual.json")
    c = d.setdefault("counts", {}).setdefault(net, {})
    if value in (None, ""):
        c.pop(month, None)
    else:
        try:
            v = int(str(value).replace(",", "").strip())
        except ValueError:
            raise ValueError("Type a whole number.")
        if v < 0 or v > 5_000_000_000:
            raise ValueError("That follower count is out of range.")
        c[month] = v
    d.setdefault("log", []).append({"at": sma.iso(), "by": user, "net": net, "month": month, "value": value})
    d["log"] = d["log"][-200:]
    save(bid, "follow_manual.json", d)


AUD_AGES = ("13-17", "18-24", "25-34", "35-44", "45-54", "55-64", "65+")


def set_audience_manual(bid, net, month, value, user=""):
    """Audience typed by hand for a platform and month (e.g. Facebook age & gender from Meta Business Suite).
    value: {"age": {"18-24": [men %, women %], ...}, "cities": [[name, %], ...], "countries": [[name, %], ...]} or None to remove.
    Used only for parts the platform doesn't provide."""
    if net not in FOLLOW_NETS or not re.fullmatch(r"20\d\d-(0[1-9]|1[0-2])", str(month)):
        raise ValueError("Unknown platform or month.")
    d = load(bid, "audience_manual.json")
    c = d.setdefault("data", {}).setdefault(net, {})
    if not value:
        c.pop(month, None)
    else:
        if not isinstance(value, dict):
            raise ValueError("That audience can't be saved.")
        def pct(x):
            try:
                v = float(str(x).replace("%", "").replace(",", "").strip())
            except ValueError:
                raise ValueError("Use numbers for the percentages.")
            if not 0 <= v <= 100:
                raise ValueError("Percentages are between 0 and 100.")
            return round(v, 2)
        clean = {}
        age = value.get("age") or {}
        if isinstance(age, dict):
            a = {k: [pct(v[0]) if v[0] not in (None, "") else 0, pct(v[1]) if v[1] not in (None, "") else 0] for k, v in age.items()
                 if k in AUD_AGES and isinstance(v, list) and len(v) == 2 and any(x not in (None, "") for x in v)}
            if a:
                clean["age"] = a
        for k in ("cities", "countries"):
            rows = [[str(r[0]).strip()[:80], pct(r[1])] for r in (value.get(k) or []) if isinstance(r, list) and len(r) == 2 and str(r[0]).strip()][:15]
            if rows:
                clean[k] = rows
        if clean:
            c[month] = clean
        else:
            c.pop(month, None)
    d.setdefault("log", []).append({"at": sma.iso(), "by": user, "net": net, "month": month})
    d["log"] = d["log"][-200:]
    save(bid, "audience_manual.json", d)
    return d["data"]


def set_manual(bid, month, platform, handle, value):
    if not re.fullmatch(r"20\d\d-\d\d", str(month)) or platform not in COMP_PLATS:
        raise ValueError("Unknown month or platform.")
    d = load(bid, "competitors.json")
    snap = d.setdefault("months", {}).setdefault(month, {"names": {}})
    k = _key(handle)
    if value in (None, ""):
        snap.setdefault("manual", {}).pop(platform + ":" + k, None)
    else:
        try:
            v = int(str(value).replace(",", ""))
        except ValueError:
            raise ValueError("Type a whole number.")
        if v < 0 or v > 5_000_000_000:
            raise ValueError("That follower count is out of range.")
        snap.setdefault("manual", {})[platform + ":" + k] = v
    save(bid, "competitors.json", d)


# ---------------- background runs ----------------

def run_async(bid, what, **kw):
    if (bid, what) in BUSY:
        raise RuntimeError("Already running.")
    BUSY.add((bid, what))

    def go():
        try:
            if what == "competitors":
                sync_competitors(bid)
            elif what == "competitor_posts":
                sync_competitor_posts(bid, **kw)
            else:
                sync_scrape(bid, what, **kw)
        finally:
            BUSY.discard((bid, what))
    threading.Thread(target=go, daemon=True).start()


def daily_due(today):
    """Called by the scheduler after the daily run time: X once a day, competitors once a month."""
    month = today[:7]
    for b in sma.brands():
        cfg = config(b)
        bid = b["id"]
        try:
            for k in APIFY_PLATFORMS:
                st = load(bid, fname(k))
                retry_ok = not st.get("last_attempt_at") or time.time() - datetime.strptime(st["last_attempt_at"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc).timestamp() > 3 * 3600
                if cfg["apify"][k] and cfg["handles"].get(k) and st.get("last_sync_date") != today and retry_ok and (bid, k) not in BUSY:
                    run_async(bid, k)   # daily; a failed run is retried every 3 hours until one succeeds that day
            c = load(bid, "competitors.json")
            if c.get("last_attempt_month") != month and (bid, "competitors") not in BUSY and any(competitor_handles(b).values()):
                run_async(bid, "competitors")
            # competitor posts are not collected (kept off to save the Apify budget); only follower counts run monthly
        except Exception as e:
            sma.log(f"extra daily {bid}: {e}")


# ---------------- one-time data updates shipped with the code ----------------

SEEDS = {
    # Karnataka Tourism: domestic competitors (Facebook + Instagram) and the brand's own handles
    "kt-domestic-2026-11": {
        "brand": "Karnataka Tourism",
        "handles": {"facebook": "KarnatakaWorld", "instagram": "karnatakaworld"},
        "national": [
            {"name": "Gujarat Tourism", "facebook": "gujtourism", "instagram": "gujarattourism"},
            {"name": "Madhya Pradesh Tourism", "facebook": "MPTourism", "instagram": "mptourism"},
            {"name": "Incredible India Tourism", "facebook": "incredibleindia", "instagram": "incredibleindia"},
            {"name": "Uttarakhand Tourism", "facebook": "UttarakhandTourismOfficialPage", "instagram": "uttarakhand_tourismofficial"},
            {"name": "Maharashtra Tourism", "facebook": "MaharashtraTourismOfficial", "instagram": "maharashtratourismofficial"},
            {"name": "Goa Tourism", "facebook": "officialgoatourism"},
            {"name": "Rajasthan Tourism", "facebook": "rajasthantourism", "instagram": "rajasthan_tourism"},
            {"name": "Uttar Pradesh Tourism", "instagram": "uttarpradeshtourism"},
        ],
    },
    # Karnataka Tourism: international competitors (Facebook + Instagram)
    "kt-international-2026-11": {
        "brand": "Karnataka Tourism",
        "handles": {"facebook": "KarnatakaWorld", "instagram": "karnatakaworld"},
        "international": [
            {"name": "Australia", "facebook": "SeeAustralia", "instagram": "australia"},
            {"name": "Dubai", "facebook": "visitdubai", "instagram": "visit.dubai"},
            {"name": "USA", "facebook": "VisitTheUSA", "instagram": "visittheusa"},
            {"name": "Singapore", "facebook": "VisitSingaporeOfficial", "instagram": "visit_singapore"},
            {"name": "Thailand", "facebook": "AmazingThailand", "instagram": "tourismthailand"},
            {"name": "Spain", "facebook": "spain.info", "instagram": "spain"},
            {"name": "Scotland", "facebook": "visitscotland", "instagram": "visitscotland"},
            {"name": "Malaysia", "facebook": "malaysia.travel.my", "instagram": "malaysia.truly.asia"},
            {"name": "Abu Dhabi", "facebook": "visitabudhabi", "instagram": "visitabudhabi"},
            {"name": "Vietnam", "facebook": "VietnamTourismBoard", "instagram": "vietnamtourismboard"},
            {"name": "South Korea", "facebook": "koreatourism", "instagram": "visitkorea_travel"},
            {"name": "Japan", "facebook": "visitjapan", "instagram": "visitjapan.us"},
            {"name": "Indonesia", "facebook": "WonderfulIndonesia", "instagram": "wonderfulindonesia"},
            {"name": "South Africa", "facebook": "SouthAfricanTourism", "instagram": "visitsouthafrica"},
            {"name": "Italy", "facebook": "italiait.EN", "instagram": "italiait"},
        ],
    },
}


SEEDS["kt-all-v2"] = {"brand_match": "karnataka", "handles": SEEDS["kt-domestic-2026-11"]["handles"],
                     "national": SEEDS["kt-domestic-2026-11"]["national"], "international": SEEDS["kt-international-2026-11"]["international"]}


def apply_seeds():
    """Apply each seed once (recorded in seeds.json); merges into existing settings, never removes anything."""
    path = sma._p("seeds.json")
    try:
        done = set(json.load(open(path)))
    except Exception:
        done = set()
    collect = set()
    for sid, s in SEEDS.items():
        if sid in done:
            continue
        try:
            if s.get("brand_match"):  # every brand whose name contains the text; never creates one
                targets = [x for x in sma.brands() if s["brand_match"] in x["name"].lower()]
            else:
                targets = [next((x for x in sma.brands() if x["name"].strip().lower() == s["brand"].lower()), None) or sma.create_brand(s["brand"])]
            for b in targets:
                _seed_brand(b, s)
                collect.add(b["id"])
                sma.log(f"seed {sid}: applied to {b['name']} ({b['id']})")
            done.add(sid)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            json.dump(sorted(done), open(path, "w"))
        except Exception as e:
            sma.log(f"seed {sid} failed: {e}")
    for bid in collect:  # one collection per brand, after every seed is in place
        if token("meta") and (bid, "competitors") not in BUSY:
            run_async(bid, "competitors")


def _seed_brand(b, s):
    """Merge one seed into a brand: fills empty brand handles, adds or updates competitors by name."""
    cfg = config(b)
    for f, h in s.get("handles", {}).items():
        if not cfg["handles"].get(f):
            cfg["handles"][f] = h
    for g in ("national", "international"):
        for row in s.get(g, []):
            cur = next((r for r in cfg["competitors"][g] if r["name"].lower() == row["name"].lower()), None)
            if cur is None:
                cfg["competitors"][g].append({"name": row["name"], **{f: "" for f in ("facebook", "instagram", "x", "linkedin", "youtube")}, **row})
            else:
                for f, h in row.items():
                    if f != "name" and h:
                        cur[f] = h
    sma.update_brand_record(b["id"], lambda r: r.update({"report": cfg}))
