#!/usr/bin/env python3
"""Sentimeter settings service: login, shared settings and edits, and the collected data.

Listens on 127.0.0.1 only; nginx forwards /api/ to it. Every endpoint except
/api/auth/* needs a logged-in session (cookie) or "Authorization: Bearer
<SENTIMETER_ADMIN_KEY>". Users live in /var/lib/sentimeter/users.json with
scrypt password hashes. The first admin is created once with /api/auth/setup,
which needs a one-time secret whose SHA-256 is SETUP_TOKEN_SHA256 below.

Safeguards that apply to everyone: the monthly post limit cannot exceed
SENTIMETER_MAX_MONTHLY (default 5000), each Apify run is capped in posts and in
dollars (fetch.py), manual runs are limited to one per 30 minutes, and writes
are rate limited per visitor.

  POST /api/auth/login | logout, GET /api/auth/me, POST /api/auth/setup (first admin only)
  Forgotten password: on the server, python3 admin.py reset-password EMAIL  (see cli() below)
  GET  /api/data/mentions.json | imported.json   collected data (login only)
  Social Media Analytics (login only):
  GET/POST /api/sma/brands, PUT/DELETE /api/sma/brands/<id>, GET /api/sma/brands/<id>/linkedin
  POST /api/sma/brands/<id>/linkedin/{sync,org,disconnect}
  GET  /api/sma/linkedin/start?brand=<id>  -> LinkedIn sign-in;  GET /api/sma/linkedin/callback
  GET  /api/sma/brands/<id>/meta, POST /api/sma/brands/<id>/meta/{sync,page,disconnect}
  GET  /api/sma/meta/start?brand=<id>  -> Facebook Login;  GET /api/sma/meta/callback
  GET  /api/sma/brands/<id>/youtube, POST /api/sma/brands/<id>/youtube/{sync,disconnect}
  GET  /api/sma/youtube/start?brand=<id>  -> Google sign-in;  GET /api/sma/youtube/callback
  GET  /api/sma/x/start?brand=<id>  -> X sign-in (posting);  GET /api/sma/x/callback;  POST /api/sma/brands/<id>/x/disconnect
  GET /api/sma/rb/reports[/<id>], DELETE /api/sma/rb/reports/<id>, GET /api/sma/rb/assets/<file>   custom report builder
  POST /api/upload/rb/reports/<id|new> (JSON document), POST /api/upload/rb/assets (raw image/video)
  GET/PUT /api/sma/groups  named brand groups for multi-brand reports
  GET/PUT /api/sma/apps   shared LinkedIn / Meta / Google apps used by every brand (secrets write-only)
  POST /api/upload/sma/<id>/video   (raw video body, streamed to disk; nginx allows large bodies only here)
  GET  /api/settings   settings, which keys are set (never their values), usage
  PUT  /api/settings   save accounts, actors, keyword search toggles, monthly limit
  POST /api/keys       set the Apify tokens (default, meta, x_linkedin, other) and YOUTUBE_API_KEY (write-only)
  POST /api/run        start today's social collection now (counts toward the limit)
  GET  /api/status     whether a run is going, and the end of the fetch log
  GET  /api/shared     shared alerts, label corrections, stars, tags, hidden posts, blocked authors
  PUT  /api/shared/alerts         replace the alert list
  POST /api/shared/edits          merge edits {meta:{id:{...}|null}, overrides:{id:label|null}, blocked:[...]}
  POST /api/import?step=start|append|finish   upload an imported file in chunks (100 rows each)
  DELETE /api/import              remove the imported file
"""
import hashlib, hmac, json, os, re, secrets, subprocess, sys, threading, time, urllib.parse
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fetch  # noqa: E402  (settings defaults, paths, usage)
import sma  # noqa: E402  (Social Media Analytics: brands, LinkedIn)
import sma_meta  # noqa: E402  (Social Media Analytics: Facebook and Instagram)
import sma_youtube  # noqa: E402  (Social Media Analytics: YouTube)
import sma_pinterest  # noqa: E402
import sma_reddit  # noqa: E402
import sma_extra  # noqa: E402  (report settings, X and competitors via Apify)
import sma_x  # noqa: E402  (publishing to X)
import sma_rb  # noqa: E402  (custom report builder)
import sma_ads  # noqa: E402  (paid ads: Meta Marketing API, read-only)

ENV_FILE = os.environ.get("SENTIMETER_ENV", "/etc/sentimeter.env")
LOG_FILE = os.environ.get("SENTIMETER_LOG", "/var/log/sentimeter/fetch.log")
FETCH_CMD = os.environ.get("SENTIMETER_FETCH_CMD", "/usr/local/bin/sentimeter-fetch --only social --force").split()
SCHEDULED_CMD = os.environ.get("SENTIMETER_SCHEDULED_CMD", "/usr/local/bin/sentimeter-fetch --only social").split()
SHARED_PATH = os.environ.get("SENTIMETER_SHARED", "/var/lib/sentimeter/shared.json")
DATA_DIR = fetch.DATA_DIR
OLD_PUBLIC_DATA = os.path.join(fetch.ROOT, "public/data")
USERS_PATH = os.environ.get("SENTIMETER_USERS", "/var/lib/sentimeter/users.json")
SESSIONS_PATH = os.environ.get("SENTIMETER_SESSIONS", "/var/lib/sentimeter/sessions.json")
SETUP_TOKEN_SHA256 = "8fa8c2a8630c85283fb7e86444d444cb55694efbaa90ae379ea2af1d11aeda12"
SESSION_DAYS = 30
COOKIE = "sm_session"
FAILS = {}
LOCK = threading.Lock()
RATE = {}
LAST_MANUAL_RUN = [0.0]
IMPORT_BUF = {}
ACTOR_RE = re.compile(r"^[A-Za-z0-9_.-]{1,80}[~/][A-Za-z0-9_.-]{1,80}$")


GZ_CACHE = {}


def gzip_cached(path, st):
    """Compressed copy of a data file, rebuilt only when the file changes (mentions.json can be several MB)."""
    import gzip
    key = (path, st.st_mtime, st.st_size)
    if GZ_CACHE.get(path, (None,))[0] != key:
        GZ_CACHE[path] = (key, gzip.compress(open(path, "rb").read(), 6))
    return GZ_CACHE[path][1]


def read_env():
    env = {}
    try:
        for line in open(ENV_FILE):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    except FileNotFoundError:
        pass
    return env


def write_env_keys(updates):
    lines = open(ENV_FILE).read().splitlines() if os.path.exists(ENV_FILE) else []
    seen = set()
    for i, line in enumerate(lines):
        k = line.split("=", 1)[0].strip()
        if k in updates:
            lines[i] = f"{k}={updates[k]}"
            seen.add(k)
    lines += [f"{k}={v}" for k, v in updates.items() if k not in seen]
    tmp = ENV_FILE + ".tmp"
    with open(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w") as f:
        f.write("\n".join(lines) + "\n")
    os.replace(tmp, ENV_FILE)


def clean_settings(body):
    s = fetch.load_settings()
    brand = " ".join(str(body.get("brand") or "").split())[:80]
    if brand:  # accounts and search terms for one brand; the rest of the settings stay shared
        bs = s.setdefault("brand_sources", {})
        cur = bs.get(brand) or {"accounts": {}, "search_terms": []}
        target = {"accounts": dict(cur.get("accounts") or {}), "search_terms": list(cur.get("search_terms") or [])}
        if "monthly_limit" in cur:
            target["monthly_limit"] = cur["monthly_limit"]
    else:
        target = s
    acc = body.get("accounts", {})
    for p in fetch.PLATFORMS:
        vals = acc.get(p, target["accounts"].get(p, []))
        if not isinstance(vals, list):
            raise ValueError(f"accounts.{p} must be a list")
        vals = [str(v).strip() for v in vals if str(v).strip()]
        if len(vals) > 25 or any(len(v) > 200 or "\n" in v or " " in v for v in vals):
            raise ValueError(f"accounts.{p}: up to 25 usernames or URLs, no spaces")
        target["accounts"][p] = vals
    for k, v in (body.get("actors") or {}).items():
        if k not in fetch.DEFAULT_ACTORS:
            continue
        v = str(v).strip() or fetch.DEFAULT_ACTORS[k]
        if not (ACTOR_RE.match(v) or (k == "youtube" and v == "youtube-data-api")):
            raise ValueError(f"actors.{k}: use an Apify actor ID like owner~actor-name")
        s["actors"][k] = v
    for k in fetch.KEYWORD_JOBS:
        if k in (body.get("keyword_search") or {}):
            s["keyword_search"][k] = bool(body["keyword_search"][k])
    for k in ("google_news", "bing_news"):
        if k in (body.get("news") or {}):
            s.setdefault("news", {})[k] = bool(body["news"][k])
    if "include_mentions" in body:
        s["include_mentions"] = bool(body["include_mentions"])
    if "search_terms" in body:
        terms = [str(x).strip() for x in body["search_terms"] or [] if str(x).strip()]
        if len(terms) > 10 or any(len(x) > 60 or "\n" in x for x in terms):
            raise ValueError("Search terms: up to 10, each at most 60 characters")
        target["search_terms"] = terms
    if "apify_reserve_pct" in body:   # share of each Apify account's monthly limit kept for brand data; listening uses the rest
        n = int(body["apify_reserve_pct"])
        if not 0 <= n <= 90:
            raise ValueError("Keep for brand data: 0 to 90 percent.")
        s["apify_reserve_pct"] = n
    if brand:
        if any(target["accounts"].values()) or target["search_terms"] or "monthly_limit" in target:
            s["brand_sources"][brand] = target
        else:
            s["brand_sources"].pop(brand, None)
    if "run_after" in body:
        if not re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", str(body["run_after"])):
            raise ValueError("run_after must be HH:MM")
        s["run_after"] = body["run_after"]
    return s


def now_local(s):
    from datetime import datetime, timezone, timedelta
    try:
        from zoneinfo import ZoneInfo
        return datetime.now(ZoneInfo(s.get("timezone", "Asia/Kolkata")))
    except Exception:
        return datetime.now(timezone(timedelta(hours=5, minutes=30)))


# ---------------- users and sessions ----------------

def _load(path, default):
    try:
        return json.load(open(path))
    except Exception:
        return default


def _save(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w") as f:
        json.dump(data, f)
    os.replace(tmp, path)


USER_MENTIONS = {}   # email -> (file version, filtered data)


def hash_pw(password, salt=None):
    salt = salt or secrets.token_hex(16)
    h = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=2 ** 14, r=8, p=1, dklen=32).hex()
    return salt, h


def check_pw(user, password):
    _, h = hash_pw(password, user["salt"])
    return hmac.compare_digest(h, user["hash"])


def users():
    return _load(USERS_PATH, {"users": []}).get("users", [])


def new_session(email):
    tok = secrets.token_urlsafe(32)
    with LOCK:
        s = _load(SESSIONS_PATH, {})
        now = time.time()
        s = {k: v for k, v in s.items() if v.get("exp", 0) > now}
        s[hashlib.sha256(tok.encode()).hexdigest()] = {"email": email, "exp": now + SESSION_DAYS * 86400}
        _save(SESSIONS_PATH, s)
    return tok


def session_user(tok):
    if not tok:
        return None
    s = _load(SESSIONS_PATH, {}).get(hashlib.sha256(tok.encode()).hexdigest())
    if not s or s.get("exp", 0) < time.time():
        return None
    u = next((u for u in users() if u["email"] == s["email"]), None)
    return pub_user(u) if u else None


STAFF_DOMAIN = "@stark.in"   # new accounts must use a Stark email


def pub_user(u):
    """What the browser may know about an account (never the password hash)."""
    return {"email": u["email"], "role": u.get("role", "admin"), "name": u.get("name", ""), "brands": list(u.get("brands") or []), "groups": list(u.get("groups") or []),
            "created": u.get("created"), "last_login": u.get("last_login")}


def user_admin(action, email, body, me):
    """Admin-only user management. action: create | update | delete. Returns the user list."""
    email = str(email or "").strip().lower()
    with LOCK:
        d = _load(USERS_PATH, {"users": []})
        lst = d.setdefault("users", [])
        u = next((x for x in lst if x["email"] == email), None)
        out = {}
        if action == "create":
            if not re.fullmatch(r"[a-z0-9._%+-]+" + re.escape(STAFF_DOMAIN), email):
                raise ValueError(f"Use a Stark email address (name{STAFF_DOMAIN}).")
            if u:
                raise ValueError("That user already exists.")
            u = {"email": email, "created": int(time.time()), "created_by": me}
            lst.append(u)
        elif not u:
            raise KeyError("User not found")
        if action == "delete":
            if email == me:
                raise ValueError("You can't remove your own account.")
            if u.get("role", "admin") == "admin" and sum(1 for x in lst if x.get("role", "admin") == "admin") <= 1:
                raise ValueError("Keep at least one admin.")
            lst.remove(u)
            _save(USERS_PATH, d)
            sess = _load(SESSIONS_PATH, {})
            _save(SESSIONS_PATH, {k: v for k, v in sess.items() if v.get("email") != email})
            return out
        if "name" in body or action == "create":
            u["name"] = " ".join(str(body.get("name") or "").split())[:80]
        if "role" in body or action == "create":
            role = body.get("role") if body.get("role") in ("admin", "user") else "user"
            if email == me and role != "admin":
                raise ValueError("You can't remove your own admin role.")
            u["role"] = role
        if "brands" in body or action == "create":
            known = {b["id"] for b in sma.brands()}
            u["brands"] = [x for x in (body.get("brands") or []) if x in known][:200]
        if "groups" in body or action == "create":   # group reports this user can open (read-only access to their brands there)
            gids = {g["id"] for g in sma.groups()}
            u["groups"] = [x for x in (body.get("groups") or []) if x in gids][:50]
        pw = body.get("password")
        if action == "create" or body.get("reset_password") or pw:
            if not pw:
                pw = secrets.token_urlsafe(9)
                out["password"] = pw   # shown once to the admin
            if len(str(pw)) < 8:
                raise ValueError("The password needs at least 8 characters.")
            u["salt"], u["hash"] = hash_pw(str(pw))
            u["password_set"] = int(time.time())
            if action != "create":
                sess = _load(SESSIONS_PATH, {})
                _save(SESSIONS_PATH, {k: v for k, v in sess.items() if v.get("email") != email})
        _save(USERS_PATH, d)
        out["user"] = pub_user(u)
        return out


def end_session(tok):
    if tok:
        with LOCK:
            s = _load(SESSIONS_PATH, {})
            s.pop(hashlib.sha256(tok.encode()).hexdigest(), None)
            _save(SESSIONS_PATH, s)


def migrate_public_data():
    """Collected data used to sit in the public web folder. Move it behind login."""
    os.makedirs(DATA_DIR, exist_ok=True)
    for f in ("mentions.json", "imported.json"):
        old, new = os.path.join(OLD_PUBLIC_DATA, f), os.path.join(DATA_DIR, f)
        try:
            if os.path.exists(old):
                if not os.path.exists(new):
                    os.replace(old, new)
                else:
                    os.remove(old)
        except Exception as e:
            sys.stderr.write(f"data migration {f}: {e}\n")


def max_monthly():
    try:
        return int(read_env().get("SENTIMETER_MAX_MONTHLY") or 5000)
    except ValueError:
        return 5000


def load_shared():
    try:
        return json.load(open(SHARED_PATH))
    except Exception:
        return {"alerts": None, "meta": {}, "overrides": {}, "blocked": [], "updated": 0}


def save_shared(d):
    d["updated"] = int(time.time() * 1000)
    os.makedirs(os.path.dirname(SHARED_PATH), exist_ok=True)
    tmp = SHARED_PATH + ".tmp"
    json.dump(d, open(tmp, "w"), ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, SHARED_PATH)


def short(v, n=300):
    return str(v)[:n]


def clean_alert(a):
    lst = lambda x, n=200: [short(s, 120) for s in (x or []) if str(s).strip()][:n]
    return {"id": short(a.get("id") or "a" + str(int(time.time() * 1000)), 40), "name": short(a.get("name") or "Untitled alert", 80),
            "keywords": lst(a.get("keywords")), "excluded": lst(a.get("excluded")), "langs": lst(a.get("langs"), 20),
            "locations": lst(a.get("locations"), 50), "unknown": bool(a.get("unknown", True)), "sources": lst(a.get("sources"), 20),
            "tracked": a.get("tracked") is not False, "srcV3": True,
            "brand": " ".join(short(a.get("brand") or "", 80).split()),
            "section": " ".join(short(a.get("section") or "", 60).split())}


def clean_meta(m):
    out = {}
    for k in ("star", "done", "del"):
        if m.get(k):
            out[k] = True
    tags = [short(x, 40) for x in (m.get("tags") or []) if str(x).strip()][:20]
    if tags:
        out["tags"] = tags
    return out or None


def running():
    """True while a fetch holds its lock file."""
    import fcntl
    try:
        with open(fetch.LOCK_PATH, "a") as f:
            fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
            fcntl.flock(f, fcntl.LOCK_UN)
        return False
    except OSError:
        return True


class H(BaseHTTPRequestHandler):
    server_version = "sentimeter-admin"

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.command, self.path))

    def send(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def client(self):
        return self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()

    def limited(self, per_min=120):
        now = time.time()
        ip = self.client()
        hits = [t for t in RATE.get(ip, []) if now - t < 60]
        hits.append(now)
        RATE[ip] = hits
        if len(hits) > per_min:
            self.send(429, {"error": "Too many changes at once. Wait a minute and try again."})
            return True
        return False

    def token(self):
        c = SimpleCookie()
        try:
            c.load(self.headers.get("Cookie", ""))
        except Exception:
            return ""
        return c[COOKIE].value if COOKIE in c else ""

    def set_cookie(self, tok, max_age):
        secure = "" if os.environ.get("SENTIMETER_INSECURE_COOKIE") == "1" else "; Secure"
        self._cookie = f"{COOKIE}={tok}; Path=/; HttpOnly; SameSite=Lax; Max-Age={max_age}{secure}"

    def end_headers(self):
        if getattr(self, "_cookie", None):
            self.send_header("Set-Cookie", self._cookie)
            self._cookie = None
        super().end_headers()

    ADMIN_ONLY = [(("GET", "PUT"), r"/api/settings"), (("POST",), r"/api/keys(/test)?"), (("POST",), r"/api/run"),
                  (("POST", "DELETE"), r"/api/import.*"), (("PUT",), r"/api/shared/alerts"), (("PUT",), r"/api/sma/apps"),
                  (("GET", "POST"), r"/api/sma/backfill"), (("POST",), r"/api/sma/brands"), (("DELETE",), r"/api/sma/brands/b[0-9a-f]{8}"),
                  (("PUT",), r"/api/sma/groups"), (("GET", "POST", "PUT", "DELETE"), r"/api/users(/.*)?")]

    def is_admin(self):
        u = getattr(self, "user", None)
        return u is None or u.get("role", "admin") == "admin"   # no user = the admin key

    def brand_ok(self, bid):
        return self.is_admin() or (bid or "") in (self.user.get("brands") or [])

    def group_brands(self):
        """Brands a user may read only because a group report allocated to them contains them."""
        if self.is_admin():
            return set()
        mine = set(self.user.get("groups") or [])
        return {b for g in sma.groups() if g.get("id") in mine for b in g.get("brands") or []} - set(self.user.get("brands") or [])

    def brand_view(self, bid):
        return self.brand_ok(bid) or (bid or "") in self.group_brands()

    def gate(self):
        """Users (not admins) see only their brands and can't change workspace settings. True = refused."""
        if self.is_admin():
            return False
        path, _, qs = self.path.partition("?")
        for meths, rx in self.ADMIN_ONLY:
            if self.command in meths and re.fullmatch(rx, path):
                self.send(403, {"error": "Only an admin can do this."})
                return True
        ids = re.findall(r"^/api/(?:sma/brands|upload/sma|sma/rb/brandstyle)/(b[0-9a-f]{8})", path) + re.findall(r"(?:^|&)brand=(b[0-9a-f]{8})", qs)
        write = self.command != "GET" or re.fullmatch(r"/api/sma/[a-z]+/start", path)
        if any(not (self.brand_ok(b) if write else self.brand_view(b)) for b in ids):   # group-report brands: reading only
            self.send(403, {"error": "You don't have access to this brand."})
            return True
        return False

    def brand_names(self):
        return {(b.get("name") or "").strip().lower() for b in sma.brands() if self.brand_ok(b["id"])}

    def user_mentions(self, f):
        """mentions.json for a user: mentions of their brands' alerts (keywords) or their brands' own profiles."""
        st = os.stat(f)
        key = (self.user["email"], int(st.st_mtime), st.st_size, tuple(sorted(self.user.get("brands") or [])))
        hit = USER_MENTIONS.get(self.user["email"])
        if hit and hit[0] == key:
            return hit[1]
        d = json.load(open(f))
        names = self.brand_names()
        regs = [fetch.kw_regex(k) for a in (load_shared().get("alerts") or []) if (a.get("brand") or "").strip().lower() in names for k in a.get("keywords") or [] if str(k).strip()]
        keep = lambda m: any(str(x).strip().lower() in names for x in m.get("brands") or []) or any(r.search((m.get("title") or "") + " " + (m.get("text") or "")) for r in regs)
        d["mentions"] = [m for m in d.get("mentions") or [] if keep(m)]
        USER_MENTIONS[self.user["email"]] = (key, d)
        return d

    def authed(self):
        self.user = session_user(self.token())
        if self.user:
            return not self.gate()
        env = read_env()
        key = env.get("SENTIMETER_ADMIN_KEY", "")
        got = self.headers.get("Authorization", "").removeprefix("Bearer ").strip()
        if len(key) >= 24 and hmac.compare_digest(got.encode(), key.encode()):
            return True
        if got:
            time.sleep(1.5)
        self.send(401, {"error": "Please log in."})
        return False

    def auth_routes(self):
        """Handle /api/auth/*. Returns True when the request was handled."""
        path = self.path.split("?")[0]
        if not path.startswith("/api/auth/"):
            return False
        if path == "/api/auth/me" and self.command == "GET":
            u = session_user(self.token())
            self.send(200 if u else 401, {"user": u} if u else {"error": "Not logged in", "setup_needed": not users()})
            return True
        if path == "/api/auth/logout" and self.command == "POST":
            end_session(self.token())
            self.set_cookie("", 0)
            self.send(200, {"ok": True})
            return True
        if path == "/api/auth/login" and self.command == "POST":
            ip = self.client()
            now = time.time()
            fails = [x for x in FAILS.get(ip, []) if now - x < 900]
            if len(fails) >= 8:
                self.send(429, {"error": "Too many attempts. Try again in 15 minutes."})
                return True
            try:
                b = self.body()
            except Exception:
                b = {}
            email = str(b.get("email", "")).strip().lower()
            pw = str(b.get("password", ""))
            u = next((u for u in users() if u["email"] == email), None)
            if not u or not check_pw(u, pw):
                FAILS[ip] = fails + [now]
                time.sleep(1)
                self.send(401, {"error": "Email or password is incorrect."})
                return True
            FAILS.pop(ip, None)
            self.set_cookie(new_session(u["email"]), SESSION_DAYS * 86400)
            with LOCK:
                d = _load(USERS_PATH, {"users": []})
                for x in d.get("users", []):
                    if x["email"] == u["email"]:
                        x["last_login"] = int(time.time())
                _save(USERS_PATH, d)
            self.send(200, {"user": pub_user(u)})
            return True
        if path == "/api/auth/password" and self.command == "POST":
            me = session_user(self.token())
            if not me:
                self.send(401, {"error": "Please log in."})
                return True
            try:
                b = self.body()
            except Exception:
                b = {}
            u = next((x for x in users() if x["email"] == me["email"]), None)
            if not u or not check_pw(u, str(b.get("old", ""))):
                time.sleep(1)
                self.send(400, {"error": "Your current password is incorrect."})
                return True
            new = str(b.get("new", ""))
            if len(new) < 8:
                self.send(400, {"error": "The new password needs at least 8 characters."})
                return True
            with LOCK:
                d = _load(USERS_PATH, {"users": []})
                for x in d.get("users", []):
                    if x["email"] == me["email"]:
                        x["salt"], x["hash"] = hash_pw(new)
                        x["password_set"] = int(time.time())
                _save(USERS_PATH, d)
                tok_h = hashlib.sha256((self.token() or "").encode()).hexdigest()
                sess = _load(SESSIONS_PATH, {})
                _save(SESSIONS_PATH, {k: v for k, v in sess.items() if v.get("email") != me["email"] or k == tok_h})   # other sign-ins end
            self.send(200, {"ok": True})
            return True
        if path == "/api/auth/setup" and self.command == "POST":
            try:
                b = self.body()
            except Exception:
                b = {}
            tok = str(b.get("token", ""))
            if users() or not hmac.compare_digest(hashlib.sha256(tok.encode()).hexdigest(), SETUP_TOKEN_SHA256):
                time.sleep(1.5)
                self.send(403, {"error": "Setup is not available."})
                return True
            email = str(b.get("email", "")).strip().lower()
            pw = str(b.get("password", ""))
            if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email) or len(pw) < 8:
                self.send(400, {"error": "Valid email and a password of 8+ characters required."})
                return True
            salt, h = hash_pw(pw)
            with LOCK:
                _save(USERS_PATH, {"users": [{"email": email, "salt": salt, "hash": h, "role": "admin", "created": int(time.time())}]})
            self.send(200, {"ok": True, "email": email})
            return True
        self.send(404, {"error": "Not found"})
        return True

    def redirect(self, location):
        self.send_response(302)
        self.send_header("Location", location)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", "0")
        self.end_headers()

    @staticmethod
    def pub_apps():
        out = sma.public_apps()
        out["linkedin"]["redirect_uri"] = sma.redirect_uri()
        out["meta"]["redirect_uri"] = sma_meta.redirect_uri()
        out["youtube"]["redirect_uri"] = sma_youtube.redirect_uri()
        out["pinterest"]["redirect_uri"] = sma_pinterest.redirect_uri()
        out["reddit"]["redirect_uri"] = sma_reddit.redirect_uri()
        return out

    @staticmethod
    def pub_brand(b, counts=True):
        out = sma.public_brand(b, counts)
        out["meta"] = sma_meta.public(b)
        if counts and out["meta"]["page_connected"]:
            out["meta_summary"] = sma_meta.summary(sma_meta.data(b["id"]))
        out["youtube"] = sma_youtube.public(b)
        out["xpub"] = sma_x.public(b)
        out["extra"] = sma_extra.public(b)
        if counts and out["youtube"].get("channel_id"):
            out["youtube_summary"] = sma_youtube.summary(sma_youtube.data(b["id"]))
        out["pinterest"] = sma_pinterest.public(b)
        out["reddit"] = sma_reddit.public(b)
        if counts:
            out["pinterest_summary"] = sma_pinterest.summary(sma_pinterest.data(b["id"]))
            out["reddit_summary"] = sma_reddit.summary(sma_reddit.data(b["id"]))
        return out

    def user_routes(self):
        """GET/POST /api/users, PUT/DELETE /api/users/<email> (admins only, enforced by the gate)."""
        path = self.path.split("?")[0]
        if not path.startswith("/api/users"):
            return False
        me = (getattr(self, "user", None) or {}).get("email", "")
        try:
            if path == "/api/users" and self.command == "GET":
                return self.send(200, {"users": [pub_user(u) for u in users()], "domain": STAFF_DOMAIN}) or True
            if path == "/api/users" and self.command == "POST":
                b = self.body()
                return self.send(200, user_admin("create", b.get("email"), b, me)) or True
            um = re.fullmatch(r"/api/users/([^/]+)", path)
            if um and self.command in ("PUT", "DELETE"):
                email = urllib.parse.unquote(um.group(1))
                return self.send(200, user_admin("update" if self.command == "PUT" else "delete", email, self.body() if self.command == "PUT" else {}, me)) or True
        except ValueError as e:
            return self.send(400, {"error": str(e)}) or True
        except KeyError as e:
            return self.send(404, {"error": str(e).strip("'")}) or True
        return self.send(405, {"error": "Method not allowed"}) or True

    def sma_routes(self):
        """Social Media Analytics API. Returns True when handled."""
        path, _, qs = self.path.partition("?")
        if not path.startswith("/api/sma/"):
            return False
        q = {k: v[0] for k, v in urllib.parse.parse_qs(qs).items()}
        m = self.command
        email = (getattr(self, "user", None) or {}).get("email", "admin key")
        try:
            if path == "/api/sma/brands" and m == "GET":
                gb = self.group_brands()
                return self.send(200, {"brands": [self.pub_brand(b) for b in sma.brands() if self.brand_ok(b["id"])], "view_brands": [self.pub_brand(b) for b in sma.brands() if b["id"] in gb],
                                       "redirect_uri": sma.redirect_uri(), "apps": self.pub_apps()}) or True
            if path == "/api/sma/rb/reports" and m == "GET":
                return self.send(200, {"items": [r for r in sma_rb.list_reports() if not r.get("brand") or self.brand_ok(r.get("brand"))]}) or True
            if path == "/api/sma/rb/prefs":
                if m == "GET":
                    return self.send(200, {"prefs": sma_rb.user_prefs(email)}) or True
                if m == "PUT":
                    try:
                        return self.send(200, {"prefs": sma_rb.set_user_prefs(email, self.body())}) or True
                    except ValueError as e:
                        return self.send(400, {"error": str(e)}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            bs = re.fullmatch(r"/api/sma/rb/brandstyle/(b[0-9a-f]{8})", path)
            if bs:
                if not sma.get_brand(bs.group(1)):
                    return self.send(404, {"error": "Brand not found"}) or True
                if m == "GET":
                    return self.send(200, {"style": sma_rb.brand_style(bs.group(1))}) or True
                if m == "PUT":
                    body = self.body()
                    try:
                        st = sma_rb.set_brand_style(bs.group(1), str(body.get("part") or ""), body.get("value"), email)
                    except ValueError as e:
                        return self.send(400, {"error": str(e)}) or True
                    return self.send(200, {"style": st}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            rr = re.fullmatch(r"/api/sma/rb/reports/(r[0-9a-f]{10})", path)
            if rr and m == "GET":
                rep = sma_rb.get_report(rr.group(1))
                if rep.get("brand") and not self.brand_ok(rep["brand"]):
                    return self.send(403, {"error": "You don't have access to this brand."}) or True
                return self.send(200, {"report": rep}) or True
            if rr and m == "DELETE":
                sma_rb.delete_report(rr.group(1))
                return self.send(200, {"ok": True}) or True
            ra = re.fullmatch(r"/api/sma/rb/assets/(a[0-9a-f]{16}\.(?:png|jpg|webp|gif|mp4|webm|mov))", path)
            if ra and m == "GET":
                fp = sma_rb.asset_path(ra.group(1))
                return self.send_file(fp, sma_rb.asset_type(fp) if fp else None, "private, max-age=604800") or True
            if path == "/api/sma/groups" and m == "GET":
                gs = sma.groups()
                if not self.is_admin():   # a user sees groups made only of their brands
                    mine = set(self.user.get("groups") or [])
                    gs = [g for g in gs if g.get("id") in mine or (g.get("brands") and all(self.brand_ok(x) for x in g.get("brands") or []))]
                return self.send(200, {"groups": gs}) or True
            if path == "/api/sma/groups" and m == "PUT":
                return self.send(200, {"groups": sma.save_groups(self.body().get("groups"), email)}) or True
            if path == "/api/sma/apps" and m == "GET":
                return self.send(200, {"apps": self.pub_apps()}) or True
            if path == "/api/sma/apps" and m == "PUT":
                body = self.body()
                for kind in ("linkedin", "meta", "youtube", "pinterest", "reddit"):
                    a = body.get(kind)
                    if isinstance(a, dict):
                        sma.set_app(kind, a.get("id") if "id" in a else None, a.get("secret"), email)
                return self.send(200, {"apps": self.pub_apps()}) or True
            if path == "/api/sma/brands" and m == "POST":
                b = sma.create_brand(self.body().get("name"))
                return self.send(201, {"brand": self.pub_brand(b)}) or True
            if path == "/api/sma/linkedin/start" and m == "GET":
                try:
                    return self.redirect(sma.li_start(q.get("brand", ""), email)) or True
                except (ValueError, KeyError) as e:
                    sma.update_brand_record(q.get("brand", ""), lambda r: r.setdefault("linkedin", {}).update({"last_error": str(e)}))
                    return self.redirect(f"/#sma-{q.get('brand', '')}-settings") or True
            if path == "/api/sma/linkedin/callback" and m == "GET":
                bid, err = sma.li_callback(q, email)
                if bid and not err and (sma.get_brand(bid) or {}).get("linkedin", {}).get("org_urn"):
                    sma.sync_async(bid, full=True)
                return self.redirect(f"/#sma-{bid}-settings" if bid else "/#sma") or True
            if path == "/api/sma/meta/start" and m == "GET":
                try:
                    return self.redirect(sma_meta.start(q.get("brand", ""), email)) or True
                except (ValueError, KeyError) as e:
                    sma.update_brand_record(q.get("brand", ""), lambda r: r.setdefault("meta", {}).update({"last_error": str(e)}))
                    return self.redirect(f"/#sma-{q.get('brand', '')}-settings") or True
            if path == "/api/sma/meta/callback" and m == "GET":
                bid, err = sma_meta.callback(q, email)
                if bid and not err and sma_meta.cfg(sma.get_brand(bid)).get("page_id"):
                    sma_meta.sync_async(bid, full=True)
                return self.redirect(f"/#sma-{bid}-settings" if bid else "/#sma") or True
            if path == "/api/sma/youtube/start" and m == "GET":
                try:
                    return self.redirect(sma_youtube.start(q.get("brand", ""), email)) or True
                except (ValueError, KeyError) as e:
                    sma.update_brand_record(q.get("brand", ""), lambda r: r.setdefault("youtube", {}).update({"last_error": str(e)}))
                    return self.redirect(f"/#sma-{q.get('brand', '')}-settings") or True
            if path == "/api/sma/youtube/callback" and m == "GET":
                bid, cid, err = sma_youtube.callback(q, email)
                if bid and cid and not err:
                    sma_youtube.sync_async(bid, full=True, cid=cid)
                return self.redirect(f"/#sma-{bid}-settings" if bid else "/#sma") or True
            for net, mod in (("pinterest", sma_pinterest), ("reddit", sma_reddit)):
                if path == f"/api/sma/{net}/start" and m == "GET":
                    try:
                        return self.redirect(mod.start(q.get("brand", ""), email)) or True
                    except (ValueError, KeyError) as e:
                        if sma.get_brand(q.get("brand", "")):
                            mod.set_cfg(q.get("brand", ""), last_error=str(e))
                        return self.redirect(f"/#sma-{q.get('brand', '')}-settings") or True
                if path == f"/api/sma/{net}/callback" and m == "GET":
                    bid, err = mod.callback(q, email)
                    if bid and not err:
                        mod.sync_async(bid, full=True)
                    return self.redirect(f"/#sma-{bid}-settings" if bid else "/#sma") or True
            pr = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/(pinterest|reddit)(?:/(sync|disconnect|settings))?", path)
            if pr:
                bid, net, action = pr.group(1), pr.group(2), pr.group(3)
                mod = sma_pinterest if net == "pinterest" else sma_reddit
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                if not action and m == "GET":
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False), "data": mod.data(bid)}) or True
                if action == "sync" and m == "POST":
                    if mod.key(bid) in sma.SYNCING:
                        return self.send(409, {"error": "A sync is already running."}) or True
                    mod.sync_async(bid, full=bool(self.body().get("full")))
                    return self.send(202, {"started": True}) or True
                if action == "disconnect" and m == "POST":
                    mod.disconnect(bid)
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                if action == "settings" and m == "POST":
                    body = self.body()
                    try:
                        if net == "pinterest":
                            mod.set_board(bid, str(body.get("board_id") or ""))
                        else:
                            mod.set_subreddit(bid, body.get("subreddit"))
                    except ValueError as e:
                        return self.send(400, {"error": str(e)}) or True
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            if path == "/api/sma/x/start" and m == "GET":
                try:
                    return self.redirect(sma_x.start(q.get("brand", ""), email)) or True
                except (ValueError, KeyError) as e:
                    sma.update_brand_record(q.get("brand", ""), lambda r: r.setdefault("xpub", {}).update({"last_error": str(e)}))
                    return self.redirect(f"/#sma-{q.get('brand', '')}-settings") or True
            if path == "/api/sma/x/callback" and m == "GET":
                bid, err = sma_x.callback(q, email)
                return self.redirect(f"/#sma-{bid}-settings" if bid else "/#sma") or True
            xd = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/xpub/disconnect", path)
            if xd and m == "POST":
                if not sma.get_brand(xd.group(1)):
                    return self.send(404, {"error": "Brand not found"}) or True
                sma_x.disconnect(xd.group(1))
                return self.send(200, {"brand": self.pub_brand(sma.get_brand(xd.group(1)), False)}) or True
            yt = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/youtube(?:/(sync|disconnect|select|remove))?", path)
            if yt:
                bid, action = yt.group(1), yt.group(2)
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                if not action and m == "GET":
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False), "data": sma_youtube.data(bid, q.get("channel") or None)}) or True
                if action == "sync" and m == "POST":
                    body = self.body()
                    cid = body.get("channel_id") or sma_youtube.active(sma.get_brand(bid))
                    if sma_youtube.key(bid, cid) in sma.SYNCING:
                        return self.send(409, {"error": "A sync is already running."}) or True
                    sma_youtube.sync_async(bid, full=bool(body.get("full")), cid=cid)
                    return self.send(202, {"started": True}) or True
                if action in ("select", "remove") and m == "POST":
                    cid = str(self.body().get("channel_id", ""))
                    (sma_youtube.select if action == "select" else sma_youtube.remove)(bid, cid)
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                if action == "disconnect" and m == "POST":
                    sma_youtube.disconnect(bid)
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            if path == "/api/sma/publish/recent" and m == "GET":
                since = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get("since", [""])[0][:40]
                return self.send(200, {"now": sma.iso(), "next_due": sma_extra.next_due(), "posts": [p for p in (sma_extra.recent_results(since) if since else []) if self.brand_ok(p["bid"])]}) or True   # no since: just the server's clock
            if path == "/api/sma/publish/multi" and m == "POST":
                try:
                    body = self.body()
                    if any(not self.brand_ok(str((t or {}).get("bid"))) for t in body.get("targets") or []):
                        return self.send(403, {"error": "You don't have access to one of these brands."}) or True
                    return self.send(200, sma_extra.save_multi(body, email)) or True
                except ValueError as e:
                    return self.send(400, {"error": str(e)}) or True
            ps = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/(posts|posts/(p[0-9a-f]{10})|posts/media|media/(m[0-9a-f]{12}))", path)
            if ps:
                bid = ps.group(1)
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                if ps.group(2) == "posts" and m == "GET":
                    return self.send(200, {"posts": sma_extra.posts(bid)}) or True
                if ps.group(2) == "posts" and m == "POST":
                    return self.send(200, {"post": sma_extra.save_post(bid, self.body(), email)}) or True
                if ps.group(3) and m == "DELETE":
                    sma_extra.delete_post(bid, ps.group(3))
                    return self.send(200, {"ok": True}) or True
                if ps.group(2) == "posts/media" and m == "POST":
                    return self.send(200, {"id": sma_extra.save_media(bid, self.body().get("data_url"))}) or True
                if ps.group(4) and m == "GET":
                    raw, ctype = sma_extra.media_bytes(bid, ps.group(4))
                    if not raw:
                        return self.send(404, {"error": "Not found"}) or True
                    self.send_response(200)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Cache-Control", "private, max-age=86400")
                    self.send_header("X-Content-Type-Options", "nosniff")
                    self.send_header("Content-Length", str(len(raw)))
                    self.end_headers()
                    self.wfile.write(raw)
                    return True
                return self.send(405, {"error": "Method not allowed"}) or True
            pr = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/promoted", path)
            if pr and m == "POST":
                if not sma.get_brand(pr.group(1)):
                    return self.send(404, {"error": "Brand not found"}) or True
                body = self.body()
                v = body.get("promoted")
                return self.send(200, {"promoted": sma_extra.set_promoted(pr.group(1), body.get("key"), None if v is None else bool(v), email)}) or True
            ex = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/(extra|x/sync|competitors/sync|competitors/posts|competitors/manual|followers/manual|audience/manual|apify/(facebook|instagram|x|linkedin|youtube|tiktok)/sync)", path)
            if ex:
                bid, what = ex.group(1), ex.group(2)
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                if what == "extra" and m == "GET":
                    return self.send(200, {"data": {**sma_extra.data(bid), "pinterest": sma_pinterest.data(bid), "reddit": sma_reddit.data(bid)}}) or True
                if (what in ("x/sync", "competitors/sync") or what.startswith("apify/")) and m == "POST":
                    try:
                        body = self.body()
                        if what == "x/sync" or what.startswith("apify/"):
                            plat = ex.group(3) or "x"
                            frm, to = str(body.get("from") or ""), str(body.get("to") or "")
                            if frm or to:   # a past date range (X): e.g. a whole month for its report
                                if plat != "x" or not (re.fullmatch(r"\d{4}-\d{2}-\d{2}", frm) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", to)) or frm > to:
                                    return self.send(400, {"error": "Choose a valid date range (X only)."}) or True
                                from datetime import date as _date
                                if (_date.fromisoformat(to) - _date.fromisoformat(frm)).days > 92:
                                    return self.send(400, {"error": "Fetch up to 3 months at a time."}) or True
                                sma_extra.run_async(bid, plat, frm=frm, to=to)
                            else:
                                sma_extra.run_async(bid, plat, full=bool(body.get("full")))
                        else:
                            sma_extra.run_async(bid, "competitors")
                    except RuntimeError:
                        return self.send(409, {"error": "A sync is already running."}) or True
                    return self.send(202, {"started": True}) or True
                if what == "competitors/posts" and m == "POST":
                    return self.send(410, {"error": "Competitor posts aren't collected (switched off to save the Apify budget)."}) or True
                    mon = str(self.body().get("month") or "")
                    if not re.fullmatch(r"20\d\d-(0[1-9]|1[0-2])", mon):
                        return self.send(400, {"error": "Choose a month."}) or True
                    try:
                        sma_extra.run_async(bid, "competitor_posts", month=mon)
                    except RuntimeError:
                        return self.send(409, {"error": "Competitor posts are already being collected."}) or True
                    return self.send(202, {"started": True}) or True
                if what == "audience/manual" and m == "POST":
                    body = self.body()
                    try:
                        out = sma_extra.set_audience_manual(bid, str(body.get("net", "")), str(body.get("month", "")), body.get("value"), (self.user or {}).get("email", "") if isinstance(getattr(self, "user", None), dict) else "")
                    except ValueError as e:
                        return self.send(400, {"error": str(e)}) or True
                    return self.send(200, {"ok": True, "audience_manual": out}) or True
                if what == "followers/manual" and m == "POST":
                    body = self.body()
                    try:
                        sma_extra.set_follow_manual(bid, str(body.get("net", "")), str(body.get("month", "")), body.get("value"), (getattr(self, "user", None) or {}).get("email", "") if isinstance(getattr(self, "user", None), dict) else "")
                    except ValueError as e:
                        return self.send(400, {"error": str(e)}) or True
                    return self.send(200, {"ok": True, "follow_manual": sma_extra.load(bid, "follow_manual.json").get("counts") or {}}) or True
                if what == "competitors/manual" and m == "POST":
                    body = self.body()
                    sma_extra.set_manual(bid, body.get("month"), body.get("platform"), body.get("handle"), body.get("value"))
                    return self.send(200, {"ok": True}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            lg = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/(logo|thumb/([a-z]+_[0-9a-f]{16}\.img))", path)
            if lg:
                bid = lg.group(1)
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                if lg.group(2) == "logo" and m == "POST":
                    sma.save_logo(bid, self.body().get("data_url"))
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                if lg.group(2) == "logo" and m == "DELETE":
                    sma.delete_logo(bid)
                    return self.send(200, {"ok": True}) or True
                if m == "GET":
                    if lg.group(2) == "logo":
                        raw, ctype = sma.logo_bytes(bid)
                    else:
                        fp = sma.thumb_path(bid, lg.group(3))
                        raw = open(fp, "rb").read() if fp and os.path.exists(fp) else None
                        ctype = "image/jpeg" if raw and raw[:3] == b"\xff\xd8\xff" else "image/png" if raw and raw[:4] == b"\x89PNG" else "image/webp" if raw and raw[:4] == b"RIFF" else "application/octet-stream"
                    if not raw:
                        return self.send(404, {"error": "Not found"}) or True
                    self.send_response(200)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Cache-Control", "private, max-age=86400")
                    self.send_header("X-Content-Type-Options", "nosniff")
                    self.send_header("Content-Length", str(len(raw)))
                    self.end_headers()
                    self.wfile.write(raw)
                    return True
                return self.send(405, {"error": "Method not allowed"}) or True
            ad = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/ads(/accounts|/geo)?", path)
            if ad:
                bid = ad.group(1)
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                try:
                    if ad.group(2) == "/geo" and m == "GET":
                        return self.send(200, sma_ads.geo(bid, q.get("since", ""), q.get("until", ""), q.get("level", "campaign"), q.get("dim", "country"), q.get("fresh") == "1")) or True
                    if ad.group(2) == "/accounts" and m == "GET":
                        return self.send(200, sma_ads.accounts(bid)) or True
                    if ad.group(2) == "/accounts" and m == "PUT":
                        return self.send(200, {"selected": sma_ads.choose(bid, self.body().get("ids"), email)}) or True
                    if not ad.group(2) and m == "GET":
                        return self.send(200, sma_ads.insights(bid, q.get("since", ""), q.get("until", ""), q.get("level", "campaign"), q.get("fresh") == "1")) or True
                except ValueError as e:
                    return self.send(400, {"error": str(e)}) or True
                except RuntimeError as e:
                    return self.send(502, {"error": "Meta: " + str(e)[:300]}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            if path == "/api/sma/backfill":
                if m == "GET":
                    return self.send(200, {"backfill": sma_meta.BACKFILL}) or True
                if m == "POST":
                    try:
                        return self.send(202, {"backfill": sma_meta.backfill_all(self.body().get("months") or str(self.body().get("month", "")), (self.user or {}).get("email", "") if isinstance(getattr(self, "user", None), dict) else "")}) or True
                    except (ValueError, RuntimeError) as e:
                        return self.send(400, {"error": str(e)}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            ar = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/audience/refresh", path)
            if ar and m == "POST":
                import sma_pages
                try:
                    return self.send(200, sma_pages.refresh_audience(ar.group(1), bool(self.body().get("force")))) or True
                except ValueError as e:
                    return self.send(400, {"error": str(e)}) or True
                except Exception as e:
                    sma.log(f"audience {ar.group(1)}: {e}")
                    return self.send(502, {"error": f"Could not read the audience from Meta: {str(e)[:200]}"}) or True
            pp = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/pageprofile", path)
            if pp and m == "POST":
                import sma_pages
                net = str(self.body().get("net", ""))
                try:
                    return self.send(200, sma_pages.refresh(pp.group(1), net)) or True
                except ValueError as e:
                    return self.send(400, {"error": str(e)}) or True
                except Exception as e:
                    sma.log(f"page profile {pp.group(1)} {net}: {e}")
                    return self.send(502, {"error": f"Could not read the page: {str(e)[:200]}"}) or True
            mt = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})/meta(?:/(sync|page|disconnect))?", path)
            if mt:
                bid, action = mt.group(1), mt.group(2)
                if not sma.get_brand(bid):
                    return self.send(404, {"error": "Brand not found"}) or True
                if not action and m == "GET":
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False), "data": sma_meta.data(bid)}) or True
                if action == "sync" and m == "POST":
                    if sma_meta.key(bid) in sma.SYNCING:
                        return self.send(409, {"error": "A sync is already running."}) or True
                    sma_meta.sync_async(bid, full=bool(self.body().get("full")))
                    return self.send(202, {"started": True}) or True
                if action == "page" and m == "POST":
                    pg = sma_meta.choose_page(bid, str(self.body().get("page_id", "")))
                    sma_meta.sync_async(bid, full=True)
                    return self.send(200, {"page": pg, "brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                if action == "disconnect" and m == "POST":
                    sma_meta.disconnect(bid)
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
                return self.send(405, {"error": "Method not allowed"}) or True
            mm = re.fullmatch(r"/api/sma/brands/(b[0-9a-f]{8})(/linkedin(?:/(sync|org|disconnect))?)?", path)
            if not mm:
                return self.send(404, {"error": "Not found"}) or True
            bid, sub, action = mm.group(1), mm.group(2), mm.group(3)
            if not sma.get_brand(bid):
                return self.send(404, {"error": "Brand not found"}) or True
            if not sub:
                if m == "GET":
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid))}) or True
                if m == "PUT":
                    body = self.body()
                    sma.update_brand(bid, body)
                    sma_meta.update(bid, body)
                    sma_youtube.update(bid, body)
                    sma_x.update(bid, body)
                    sma_extra.update(bid, body)
                    return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid))}) or True
                if m == "DELETE":
                    sma.delete_brand(bid)
                    return self.send(200, {"ok": True}) or True
            elif not action and m == "GET":
                d = sma.li_data(bid)
                d.pop("sync_log", None) if q.get("lite") else None
                return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False), "data": d}) or True
            elif action == "sync" and m == "POST":
                if bid in sma.SYNCING:
                    return self.send(409, {"error": "A sync is already running."}) or True
                sma.sync_async(bid, full=bool(self.body().get("full")))
                return self.send(202, {"started": True}) or True
            elif action == "org" and m == "POST":
                o = sma.choose_org(bid, str(self.body().get("urn", "")))
                sma.sync_async(bid, full=True)
                return self.send(200, {"org": o, "brand": self.pub_brand(sma.get_brand(bid), False)}) or True
            elif action == "disconnect" and m == "POST":
                sma.disconnect(bid)
                return self.send(200, {"brand": self.pub_brand(sma.get_brand(bid), False)}) or True
            return self.send(405, {"error": "Method not allowed"}) or True
        except ValueError as e:
            return self.send(400, {"error": str(e)}) or True
        except KeyError as e:
            return self.send(404, {"error": str(e).strip("'")}) or True
        except RuntimeError as e:
            return self.send(502, {"error": str(e)}) or True

    def send_file(self, path, ctype=None, cache="public, max-age=86400"):
        """Stream a stored video, with single-range support (media fetchers often ask for byte ranges)."""
        if not path:
            return self.send(404, {"error": "Not found"})
        size = os.path.getsize(path)
        start, end, code = 0, size - 1, 200
        rm = re.fullmatch(r"bytes=(\d*)-(\d*)", (self.headers.get("Range") or "").strip())
        if rm and (rm.group(1) or rm.group(2)):
            if rm.group(1):
                start = int(rm.group(1))
                end = min(int(rm.group(2)), size - 1) if rm.group(2) else size - 1
            else:
                start = max(0, size - int(rm.group(2)))
            if start > end or start >= size:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            code = 206
        self.send_response(code)
        self.send_header("Content-Type", ctype or sma_extra.video_type(path))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        if code == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        if self.command == "HEAD":
            return
        with open(path, "rb") as f:
            f.seek(start)
            left = end - start + 1
            while left > 0:
                chunk = f.read(min(1048576, left))
                if not chunk:
                    break
                self.wfile.write(chunk)
                left -= len(chunk)

    def do_HEAD(self):
        pv = re.fullmatch(r"/api/public/media/(b[0-9a-f]{8})/(v[0-9a-f]{12})/([0-9a-f]{40})\.(mp4|mov|webm|m4v)", self.path.split("?")[0])
        ok = pv and hmac.compare_digest(pv.group(3), sma_extra.media_sig(pv.group(1), pv.group(2)))
        if not ok:
            self.send_response(404)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        self.send_file(sma_extra.video_path(pv.group(1), pv.group(2)))

    def body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > 65536:
            raise ValueError("Request too large")
        return json.loads(self.rfile.read(n) or b"{}")

    def overview(self):
        env = read_env()
        s = fetch.load_settings()
        u = fetch.load_usage()
        month = now_local(s).strftime("%Y-%m")
        mu = u.get("months", {}).get(month, {"posts": 0, "runs": []})
        kl = fetch.key_lists(env)
        return {"settings": s, "keys": {"apify": len(kl["default"]), "apify_meta": len(kl["meta"]), "apify_x_linkedin": len(kl["x_linkedin"]),
                         "apify_other": len(kl["other"]), "youtube": bool(env.get("YOUTUBE_API_KEY"))},
                "key_status": fetch.key_status(env),
                "usage": {"month": month, "used": mu.get("posts", 0), "brands": mu.get("brands") or {"": {"posts": mu.get("posts", 0)}},
                          "runs": mu.get("runs", [])[-40:], "last_daily_run": u.get("last_daily_run"), "budget": mu.get("budget") or {}},
                "running": running(), "public": True, "user": getattr(self, "user", None), "max_monthly": max_monthly(),
                "next_manual_run_in": max(0, int(LAST_MANUAL_RUN[0] + 1800 - time.time()))}

    def do_GET(self):
        if self.auth_routes():
            return
        if re.match(r"/api/sma/(linkedin|meta|youtube|x|pinterest|reddit)/callback", self.path) and not session_user(self.token()):
            return self.redirect("/#login")
        pv = re.fullmatch(r"/api/public/media/(b[0-9a-f]{8})/(v[0-9a-f]{12})/([0-9a-f]{40})\.(mp4|mov|webm|m4v)", self.path.split("?")[0])
        if pv:  # post videos for Meta to fetch: same signed-link rule as images
            ok = hmac.compare_digest(pv.group(3), sma_extra.media_sig(pv.group(1), pv.group(2)))
            return self.send_file(sma_extra.video_path(pv.group(1), pv.group(2)) if ok else None)
        pm = re.fullmatch(r"/api/public/media/(b[0-9a-f]{8})/(m[0-9a-f]{12})/([0-9a-f]{40})\.jpg", self.path.split("?")[0])
        if pm:  # post images for Meta to fetch: unguessable signed link, no login
            ok = hmac.compare_digest(pm.group(3), sma_extra.media_sig(pm.group(1), pm.group(2)))
            raw, ctype = sma_extra.media_bytes(pm.group(1), pm.group(2)) if ok else (None, None)
            if not raw:
                return self.send(404, {"error": "Not found"})
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Cache-Control", "public, max-age=86400")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)
            return
        if not self.authed() or self.user_routes() or self.sma_routes():
            return
        if self.path.split("?")[0] in ("/api/data/mentions.json", "/api/data/imported.json"):
            f = os.path.join(DATA_DIR, os.path.basename(self.path.split("?")[0]))
            if not os.path.exists(f):
                return self.send(404, {"error": "No data yet"})
            if not self.is_admin():
                if f.endswith("imported.json"):
                    return self.send(404, {"error": "No data yet"})
                return self.send(200, self.user_mentions(f))
            st = os.stat(f)
            etag = f'"{int(st.st_mtime)}-{st.st_size}"'
            if self.headers.get("If-None-Match") == etag:
                self.send_response(304)
                self.send_header("ETag", etag)
                self.send_header("Cache-Control", "private, no-cache")
                self.end_headers()
                return
            gz = "gzip" in (self.headers.get("Accept-Encoding") or "")
            body = gzip_cached(f, st) if gz else open(f, "rb").read()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "private, no-cache")
            self.send_header("ETag", etag)
            self.send_header("Vary", "Accept-Encoding")
            if gz:
                self.send_header("Content-Encoding", "gzip")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if self.path == "/api/settings":
            return self.send(200, self.overview())
        if self.path == "/api/shared":
            d = load_shared()
            if not self.is_admin():
                names = self.brand_names()
                d = {**d, "alerts": [a for a in d.get("alerts") or [] if (a.get("brand") or "").strip().lower() in names]}
            return self.send(200, d)
        if self.path == "/api/status":
            tail = []
            try:
                tail = open(LOG_FILE).read().splitlines()[-25:]
            except Exception:
                pass
            return self.send(200, {"running": running(), "log": tail})
        self.send(404, {"error": "Not found"})

    def do_PUT(self):
        if self.auth_routes() or not self.authed() or self.limited() or self.user_routes() or self.sma_routes():
            return
        if self.path == "/api/shared/alerts":
            try:
                alerts = self.body().get("alerts")
                if not isinstance(alerts, list) or not 1 <= len(alerts) <= 50:
                    raise ValueError("Send 1 to 50 alerts")
                alerts = [clean_alert(a) for a in alerts]
            except (ValueError, TypeError, AttributeError, json.JSONDecodeError) as e:
                return self.send(400, {"error": str(e)})
            with LOCK:
                d = load_shared()
                d["alerts"] = alerts
                save_shared(d)
            return self.send(200, {"ok": True, "updated": d["updated"]})
        if self.path != "/api/settings":
            return self.send(404, {"error": "Not found"})
        # (settings validated below; monthly_limit is capped by SENTIMETER_MAX_MONTHLY)
        try:
            s = clean_settings(self.body())
        except (ValueError, TypeError, json.JSONDecodeError) as e:
            return self.send(400, {"error": str(e)})
        os.makedirs(os.path.dirname(fetch.SETTINGS_PATH), exist_ok=True)
        tmp = fetch.SETTINGS_PATH + ".tmp"
        json.dump(s, open(tmp, "w"), indent=2)
        os.replace(tmp, fetch.SETTINGS_PATH)
        self.send(200, self.overview())

    def do_DELETE(self):
        if self.auth_routes() or not self.authed() or self.limited() or self.user_routes() or self.sma_routes():
            return
        if self.path == "/api/import":
            for f in ("imported.json",):
                try:
                    os.remove(os.path.join(DATA_DIR, f))
                except FileNotFoundError:
                    pass
            return self.send(200, {"ok": True})
        self.send(404, {"error": "Not found"})

    def upload_video(self):
        """POST /api/upload/sma/<brand>/video with the raw file as the body. Returns True when handled."""
        um = re.fullmatch(r"/api/upload/sma/(b[0-9a-f]{8})/video", self.path.split("?")[0])
        rb = re.fullmatch(r"/api/upload/rb/(assets|reports/(new|r[0-9a-f]{10}))", self.path.split("?")[0])
        if rb:
            self.close_connection = True
            if not self.authed() or self.limited(240):
                return True
            n = int(self.headers.get("Content-Length") or 0)
            try:
                if rb.group(1) == "assets":
                    name = sma_rb.save_asset(self.rfile, n, self.headers.get("Content-Type"))
                    return self.send(200, {"id": name, "url": f"api/sma/rb/assets/{name}"}) or True
                if n > sma_rb.MAX_DOC:
                    raise ValueError("This report is too large to save (over 8 MB).")
                who = (getattr(self, "user", None) or {}).get("email", "admin key")
                raw = self.rfile.read(n)
                if not self.is_admin():
                    try:
                        bb = str((json.loads(raw or b"{}") or {}).get("brand") or "")
                    except Exception:
                        bb = ""
                    old = sma_rb.get_report(rb.group(2)) if rb.group(2) != "new" else {}
                    if (bb and not self.brand_ok(bb)) or (old.get("brand") and not self.brand_ok(old["brand"])):
                        return self.send(403, {"error": "You don't have access to this brand."}) or True
                doc = sma_rb.save_report(rb.group(2), raw, who)
                return self.send(200, {"id": doc["id"], "updated": doc["updated"], "updated_by": doc["updated_by"]}) or True
            except ValueError as e:
                return self.send(400, {"error": str(e)}) or True
            except KeyError as e:
                return self.send(404, {"error": str(e).strip("'")}) or True
        if not um:
            return False
        self.close_connection = True
        if not self.authed() or self.limited(240):
            return True
        if not sma.get_brand(um.group(1)):
            return self.send(404, {"error": "Brand not found"}) or True
        try:
            vid, size = sma_extra.save_video(um.group(1), self.rfile, int(self.headers.get("Content-Length") or 0), self.headers.get("Content-Type"))
        except ValueError as e:
            return self.send(400, {"error": str(e)}) or True
        return self.send(200, {"id": vid, "size": size}) or True

    def do_POST(self):
        if self.upload_video():
            return
        if self.auth_routes() or not self.authed() or self.limited(240) or self.user_routes() or self.sma_routes():
            return
        if self.path == "/api/shared/edits":
            try:
                b = self.body()
            except Exception as e:
                return self.send(400, {"error": str(e)})
            with LOCK:
                d = load_shared()
                for k, v in list((b.get("meta") or {}).items())[:500]:
                    v = clean_meta(v) if isinstance(v, dict) else None
                    if v:
                        d["meta"][short(k, 40)] = v
                    else:
                        d["meta"].pop(k, None)
                for k, v in list((b.get("overrides") or {}).items())[:500]:
                    if v in ("pos", "neu", "neg"):
                        d["overrides"][short(k, 40)] = v
                    else:
                        d["overrides"].pop(k, None)
                if isinstance(b.get("blocked"), list):
                    d["blocked"] = [short(x, 120) for x in b["blocked"]][:500]
                save_shared(d)
            return self.send(200, {"ok": True, "updated": d["updated"]})
        if self.path.startswith("/api/import"):
            step = self.path.partition("step=")[2]
            ip = self.client()
            try:
                b = self.body()
            except Exception as e:
                return self.send(400, {"error": str(e)})
            if step == "start":
                IMPORT_BUF[ip] = {"name": short(b.get("name") or "import", 120), "rows": []}
                return self.send(200, {"ok": True})
            buf = IMPORT_BUF.get(ip)
            if not buf:
                return self.send(400, {"error": "Start the upload first"})
            if step == "append":
                for r in (b.get("rows") or [])[:200]:
                    if isinstance(r, dict) and str(r.get("text", "")).strip():
                        buf["rows"].append({k: short(r.get(k, ""), 5000 if k == "text" else 300) for k in
                                            ("id", "text", "platform", "date", "author", "handle", "location", "lang", "reach", "url", "title", "gender", "age", "acct")})
                if len(buf["rows"]) > 20000:
                    IMPORT_BUF.pop(ip, None)
                    return self.send(400, {"error": "Imports are limited to 20,000 rows"})
                return self.send(200, {"ok": True, "rows": len(buf["rows"])})
            if step == "finish":
                IMPORT_BUF.pop(ip, None)
                os.makedirs(DATA_DIR, exist_ok=True)
                path = os.path.join(DATA_DIR, "imported.json")
                tmp = path + ".tmp"
                json.dump({"name": buf["name"], "uploaded": int(time.time() * 1000), "mentions": buf["rows"]}, open(tmp, "w"), ensure_ascii=False, separators=(",", ":"))
                os.replace(tmp, path)
                return self.send(200, {"ok": True, "rows": len(buf["rows"])})
            return self.send(400, {"error": "Unknown step"})
        if self.path == "/api/keys/test":
            return self.send(200, {"tests": fetch.test_keys(read_env()), "key_status": fetch.key_status(read_env())})
        if self.path == "/api/keys":
            try:
                b = self.body()
            except Exception as e:
                return self.send(400, {"error": str(e)})
            up = {}
            rm = b.get("remove")
            if isinstance(rm, dict):   # remove one Apify key by its fingerprint (keys themselves never reach the browser)
                var = fetch.KEY_GROUPS.get(str(rm.get("group")))
                if not var:
                    return self.send(400, {"error": "Unknown key group"})
                keep = [t for t in fetch.key_lists(read_env())[rm["group"]] if fetch.key_fp(t) != str(rm.get("fp"))]
                write_env_keys({var: ",".join(keep)})
                return self.send(200, self.overview())
            for field, var in (("apify_token", "APIFY_TOKEN"), ("apify_token_meta", "APIFY_TOKEN_META"), ("apify_token_x_linkedin", "APIFY_TOKEN_X_LINKEDIN"),
                               ("apify_token_other", "APIFY_TOKEN_OTHER"), ("youtube_api_key", "YOUTUBE_API_KEY")):
                if field in b and b[field] is not None:
                    if var == "YOUTUBE_API_KEY":
                        v = str(b[field]).strip()
                        if not re.fullmatch(r"[A-Za-z0-9_\-\.]{0,200}", v):
                            return self.send(400, {"error": f"{field} has unexpected characters"})
                        up[var] = v
                        continue
                    toks = fetch.split_keys(b[field])   # Apify fields take several keys (commas, spaces or new lines)
                    if len(toks) > 20 or any(not re.fullmatch(r"[A-Za-z0-9_\-\.]{8,200}", t) for t in toks):
                        return self.send(400, {"error": "An Apify key has unexpected characters (paste the API tokens separated by commas or new lines; up to 20)."})
                    if b.get("mode") == "add":
                        toks = fetch.split_keys(",".join(fetch.key_lists(read_env())[{"APIFY_TOKEN": "default", "APIFY_TOKEN_META": "meta", "APIFY_TOKEN_X_LINKEDIN": "x_linkedin", "APIFY_TOKEN_OTHER": "other"}[var]] + toks))
                    up[var] = ",".join(toks)
            if up:
                write_env_keys(up)
            return self.send(200, self.overview())
        if self.path == "/api/run":
            if running():
                return self.send(409, {"error": "A collection run is already going."})
            wait = int(LAST_MANUAL_RUN[0] + 1800 - time.time())
            if wait > 0:
                return self.send(429, {"error": f"A run was started recently. Try again in {wait // 60 + 1} min."})
            LAST_MANUAL_RUN[0] = time.time()
            with open(LOG_FILE, "a") as logf:
                subprocess.Popen(FETCH_CMD, stdout=logf, stderr=logf, start_new_session=True)
            return self.send(202, {"started": True})
        self.send(404, {"error": "Not found"})


def scheduler():
    """Start the daily social collection at the configured time (India time). The fetch itself
    re-checks the time and skips if today's run already happened, so this cannot double-spend."""
    tried = {}
    while True:
        try:
            s = fetch.load_settings()
            loc = now_local(s)
            today = loc.strftime("%Y-%m-%d")
            hh, mm = (s.get("run_after") or "09:00").split(":")
            due = loc.hour * 60 + loc.minute >= int(hh) * 60 + int(mm)
            if due:
                sma.daily_sync_due(today)
                sma_meta.daily_due(today)
                sma_youtube.daily_due(today)
                sma_pinterest.daily_due(today)
                sma_reddit.daily_due(today)
                sma_extra.daily_due(today)
            done = fetch.load_usage().get("last_daily_run") == today
            last_try = tried.get(today, 0)
            if due and not done and not running() and time.time() - last_try > 3600:
                tried = {today: time.time()}
                sys.stderr.write(f"scheduler: starting daily collection {today} {loc:%H:%M}\n")
                with open(LOG_FILE, "a") as logf:
                    subprocess.Popen(SCHEDULED_CMD, stdout=logf, stderr=logf, start_new_session=True,
                                     env={**os.environ, **read_env()})
        except Exception as e:
            sys.stderr.write(f"scheduler error: {e}\n")
        try:
            sma_extra.publish_due()
        except Exception as e:
            sys.stderr.write(f"publisher: {e}\n")
        time.sleep(30)


def ensure_nginx_snippet():
    """Keep /etc/nginx/snippets/sentimeter-api.conf in step with deploy/ after an auto-update (git pull does not touch nginx).
    Only replaces the snippet setup-sources.sh installed; tests the config and puts the old file back if nginx rejects it."""
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "deploy", "nginx-sentimeter-api.conf")
    dst = os.environ.get("SENTIMETER_NGINX_SNIPPET", "/etc/nginx/snippets/sentimeter-api.conf")
    try:
        import shutil
        if os.geteuid() != 0 or not os.path.exists(dst) or not os.path.exists(src) or not shutil.which("nginx"):
            return
        new, old = open(src).read(), open(dst).read()
        if new == old:
            return
        open(dst, "w").write(new)
        try:
            ok = subprocess.run(["nginx", "-t"], capture_output=True, timeout=30).returncode == 0
        except Exception:
            ok = False
        if not ok:
            open(dst, "w").write(old)
            sys.stderr.write("nginx: updated snippet rejected by nginx -t; kept the old one\n")
            return
        subprocess.run(["systemctl", "reload", "nginx"], capture_output=True, timeout=30)
        sys.stderr.write("nginx: snippet updated and reloaded\n")
    except Exception as e:
        sys.stderr.write(f"nginx snippet: {e}\n")


def cli(argv):
    """Account maintenance on the server (run as root):
      python3 /var/www/sentimeter/fetcher/admin.py list-users
      python3 /var/www/sentimeter/fetcher/admin.py reset-password EMAIL [--generate] [--create]
    reset-password asks for the new password twice (or --generate prints a random one), and signs that account out everywhere.
    --create adds the email as a new admin if it does not exist yet."""
    import getpass
    cmd, args = argv[0], argv[1:]
    if cmd in ("-h", "--help", "help"):
        print(cli.__doc__)
        return 0
    if cmd == "list-users":
        us = users()
        if not us:
            print("No users yet.")
        for u in us:
            print(f"{u['email']}  ({u.get('role', 'admin')})")
        return 0
    if cmd != "reset-password":
        print(f"Unknown command: {cmd}\n{cli.__doc__}", file=sys.stderr)
        return 2
    flags = {a for a in args if a.startswith("--")}
    rest = [a for a in args if not a.startswith("--")]
    if len(rest) != 1 or flags - {"--generate", "--create"}:
        print("Usage: admin.py reset-password EMAIL [--generate] [--create]", file=sys.stderr)
        return 2
    email = rest[0].strip().lower()
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        print("That doesn't look like an email address.", file=sys.stderr)
        return 2
    exists = any(u["email"] == email for u in users())
    if not exists and "--create" not in flags:
        known = ", ".join(u["email"] for u in users()) or "none"
        print(f"No user {email}. Existing users: {known}. Add --create to make it a new admin.", file=sys.stderr)
        return 1
    if "--generate" in flags:
        pw = secrets.token_urlsafe(12)
    else:
        pw = getpass.getpass("New password (8+ characters): ")
        if len(pw) < 8:
            print("The password needs at least 8 characters.", file=sys.stderr)
            return 1
        if getpass.getpass("Type it again: ") != pw:
            print("The two passwords don't match. Nothing changed.", file=sys.stderr)
            return 1
    salt, h = hash_pw(pw)
    with LOCK:
        d = _load(USERS_PATH, {"users": []})
        lst = d.setdefault("users", [])
        u = next((x for x in lst if x["email"] == email), None)
        if u:
            u.update({"salt": salt, "hash": h, "password_reset": int(time.time())})
        else:
            lst.append({"email": email, "salt": salt, "hash": h, "role": "admin", "created": int(time.time())})
        _save(USERS_PATH, d)
        sess = _load(SESSIONS_PATH, {})
        _save(SESSIONS_PATH, {k: v for k, v in sess.items() if v.get("email") != email})
    print(("Password reset" if u else "Admin created") + f" for {email}. Existing sign-ins for this account were ended.")
    if "--generate" in flags:
        print(f"New password: {pw}")
    return 0


if __name__ == "__main__":
    if len(sys.argv) > 1:
        sys.exit(cli(sys.argv[1:]))
    ensure_nginx_snippet()
    migrate_public_data()
    try:
        if fetch.migrate_x_actor():
            print("X actor: moved the saved setting to", fetch.X_ACTOR, flush=True)
    except Exception as e:
        print("X actor migration:", e, flush=True)
    try:
        sma.migrate_apps()
    except Exception as e:
        sys.stderr.write(f"apps: {e}\n")
    try:
        sma_extra.apply_seeds()
    except Exception as e:
        sys.stderr.write(f"seeds: {e}\n")
    threading.Thread(target=scheduler, daemon=True).start()
    port = int(os.environ.get("SENTIMETER_ADMIN_PORT", "8787"))
    print(f"sentimeter-admin on 127.0.0.1:{port}", file=sys.stderr)
    ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
