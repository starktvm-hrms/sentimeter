#!/usr/bin/env python3
"""Build public/index.html from src/: splice the scoring engine into the app and wrap it in a full HTML document."""
import re
from pathlib import Path
root = Path(__file__).parent
app = (root / "src/app.template.html").read_text()
engine = (root / "src/engine.js").read_text()
body = app.replace("/*ENGINE*/", engine).replace("Murmur Sentiment Reader", "Sentimeter").replace("Murmur", "Sentimeter")
head = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Sentimeter: sentiment analysis and social listening reports for social media and digital platforms.">
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="logo-180.png">
<meta name="theme-color" content="#6236ff">
<meta name="google-site-verification" content="na_CDAkpsC0SVVn3eR10VbOhnNmLOTZP1DsukTe7feY" />
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
"""
# Custom Report Builder: separate script and stylesheet, loaded on first use.
import hashlib
rb_parts = ["icons", "core", "data", "charts", "widgets", "templates", "paid", "editor", "panels", "export", "list"]
rb_js = "(()=>{\n\"use strict\";\n" + "\n".join((root / f"src/rb/{p}.js").read_text() for p in rb_parts) + "\n})();\n"
rb_css = (root / "src/rb/rb.css").read_text()
rbv = hashlib.sha256((rb_js + rb_css).encode()).hexdigest()[:10]
(root / "public/rb.js").write_text(rb_js)
(root / "public/rb.css").write_text(rb_css)
# legal pages: plain static pages (Google, Meta and Pinterest app reviews link to them)
for f in ("privacy.html", "terms.html", "legal.css"):
    (root / "public" / f).write_text((root / "src/legal" / f).read_text())
body = body.replace("__RBV__", rbv)
# Sentimeter logo (src/brand/logo.svg): inline in the page, and as the favicon
logo = (root / "src/brand/logo.svg").read_text()
mark = lambda px: re.sub(r'<svg [^>]*>', f'<svg class="logo-mark" width="{px}" height="{px}" viewBox="0 0 64 64" aria-hidden="true">', logo.strip(), count=1)
body = body.replace("__LOGO30__", mark(32)).replace("__LOGO28__", mark(28))
(root / "public/logo.svg").write_text(logo)
# maps for the countries / Indian states views (simplified from @svg-maps/world and @svg-maps/india, CC BY 4.0)
(root / "public/vendor/maps").mkdir(parents=True, exist_ok=True)
for f in ("world.json", "india.json"):
    (root / "public/vendor/maps" / f).write_text((root / "src/maps" / f).read_text())
(root / "public/logo-180.png").write_bytes((root / "src/brand/logo-180.png").read_bytes())
# public/version.txt: lets anyone check which code the server has (no secrets in it)
import datetime, subprocess
try:
    base = subprocess.run(["git", "-C", str(root), "rev-parse", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
except Exception:
    base = ""
(root / "public/version.txt").write_text(f"built {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d %H:%M} UTC on top of {base}\n")
out = root / "public/index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(head + body + "\n</body>\n</html>\n")
print("wrote", out, out.stat().st_size, "bytes")
