/* ===== Custom Report Builder: core document model ===== */
const MM = 96 / 25.4;                                   // px per mm at 96 dpi
const PAGE_SIZES = { A4: [210, 297], A3: [297, 420], Letter: [215.9, 279.4] };
const FONTS = ["Inter", "Jost", "Poppins", "Montserrat", "Roboto", "Lato", "Open Sans", "Playfair Display", "Merriweather", "Arial", "Georgia", "Times New Roman", "Verdana", "Courier New"];
const GFONTS = ["Poppins", "Montserrat", "Roboto", "Lato", "Open Sans", "Playfair Display", "Merriweather"];
const PALETTE = ["#6739F5", "#3B82F6", "#14B8A6", "#F59E0B", "#EC4899", "#22C55E", "#EF4444", "#8B5CF6", "#0EA5E9", "#64748B"];
const PLAT_COLORS = { facebook: "#1877F2", instagram: "#D62976", youtube: "#E60000", linkedin: "#0A66C2", x: "#111111", tiktok: "#25F4EE" };
const FIELDS = [["client_name", "Client Name"], ["brand_name", "Brand Name"], ["report_title", "Report Title"], ["reporting_period", "Reporting Period"],
  ["generated_date", "Report Generated Date"], ["agency_name", "Agency Name"], ["page_number", "Page Number"], ["total_pages", "Total Pages"]];

const uid = (p = "e") => p + Math.random().toString(36).slice(2, 10);
const clone = o => JSON.parse(JSON.stringify(o));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = v => Math.round(v * 10) / 10;

function loadGoogleFont(f) {
  if (!GFONTS.includes(f) || document.querySelector(`link[data-rbfont="${f}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet"; l.dataset.rbfont = f;
  l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f)}:wght@400;600;700&display=swap`;
  document.head.appendChild(l);
}
function fontsInDoc(doc) {
  const s = new Set([doc.theme.font]);
  doc.pages.forEach(p => p.elements.forEach(e => { if (e.props && e.props.font) s.add(e.props.font); }));
  s.forEach(loadGoogleFont);
}

function pageDims(doc, pg) {
  const sz = doc.page.size === "Custom" ? [+doc.page.w || 210, +doc.page.h || 297] : (PAGE_SIZES[doc.page.size] || PAGE_SIZES.A4);
  const o = (pg && pg.orientation) || doc.page.orientation;
  const w = Math.round(sz[0] * MM), h = Math.round(sz[1] * MM);
  return o === "landscape" ? [h, w] : [w, h];
}
function pageMM(doc, pg) { const [w, h] = pageDims(doc, pg); return [w / MM, h / MM]; }

/* ----- new documents ----- */
function newDoc(opts = {}) {
  const b = opts.brand ? SMA.brands.find(x => x.id === opts.brand) : null;
  return {
    v: 1, kind: opts.kind || "report", name: opts.name || "Untitled report", brand: opts.brand || "", client: opts.client || (b ? b.name : ""),
    agency: "Stark Agency", website: "starkpeople.in", copyright: `© ${new Date().getFullYear()} Stark Agency. All rights reserved.`,
    period: { preset: "last_month" }, compare: "prev",
    page: { size: "A4", orientation: opts.orientation || "landscape", w: 210, h: 297 },
    theme: { font: "Inter", accent: "#6739F5", ink: "#17132B" },
    header: { enabled: true, height: 64, bg: "#6739F5", color: "#FFFFFF", clientLogo: true, agencyLogo: true, title: true, brand: true, text: "", firstPage: "hide" },
    footer: { enabled: true, height: 36, bg: "#F4F2FB", color: "#5B5675", pageNumber: true, total: true, copyright: false, agency: true, website: true, text: "", firstPage: "hide" },
    pages: [newPage("Page 1")], template_for: ""
  };
}
function newPage(name) {
  return { id: uid("p"), name: name || "Page", bg: "#FFFFFF", bgImage: "", orientation: "", header: "inherit", footer: "inherit", headerText: "", elements: [] };
}

/* ----- element factories ----- */
const TEXT_PRESETS = {
  heading: { html: "Heading", size: 32, weight: 700 },
  subheading: { html: "Subheading", size: 20, weight: 600 },
  text: { html: "Write your text here. Double-click to edit; use {{brand_name}} and other fields for values that fill in automatically.", size: 13, weight: 400 }
};
function baseEl(type, x, y, w, h, props, style) {
  return { id: uid(), type, x, y, w, h, locked: false, hidden: false, group: "", name: "", opacity: 1, link: "",
    style: Object.assign({ bg: "", borderW: 0, borderC: "#E4E1F0", borderS: "solid", radius: 0, shadow: false, pad: 0 }, style || {}), props: props || {} };
}
function makeEl(kind, doc, at) {
  const [pw] = pageDims(doc, curPage());
  const ac = doc.theme.accent;
  const P = (x, y) => at ? [at[0], at[1]] : [x, y];
  let e;
  if (TEXT_PRESETS[kind]) {
    const t = TEXT_PRESETS[kind];
    const [x, y] = P(56, 120);
    e = baseEl("text", x, y, kind === "text" ? 420 : 520, kind === "heading" ? 56 : kind === "subheading" ? 36 : 90,
      { html: t.html, font: "", size: t.size, weight: t.weight, color: kind === "text" ? "#3D3856" : doc.theme.ink, align: "left", lh: 1.35, ls: 0, valign: "top" });
    e.name = kind[0].toUpperCase() + kind.slice(1);
    return e;
  }
  const [x, y] = P(56, 140);
  if (kind.startsWith("shape:")) {   // drawn shapes (SVG): fill, outline and shape type are editable
    e = baseEl("shape", x, y, 140, 140, { shape: kind.slice(6), fill: ac, stroke: "", strokeW: 0 });
    e.name = (SHAPES.find(s => s[0] === kind.slice(6)) || ["", "Shape"])[1];
    if (["arrow_r", "arrow_l", "chevron", "parallelogram", "banner"].includes(kind.slice(6))) e.w = 200;
    if (["arrow_u", "arrow_d"].includes(kind.slice(6))) e.h = 200;
    if (kind.slice(6) === "halfcircle") { e.w = 200; e.h = 100; }
    return e;
  }
  if (kind.startsWith("icon:")) {   // social media / contact icon, optionally with a handle or label beside it
    const k = kind.slice(5), I = SOCIAL_ICONS[k] || SOCIAL_ICONS.facebook;
    e = baseEl("icon", x, y, 56, 56, { icon: k, mode: "brand", bgShape: "none", bgColor: "", fg: "#FFFFFF", color: "", label: "", labelColor: "#17132B", labelSize: 0 });
    e.name = I.l + " icon";
    return e;
  }
  switch (kind) {
    case "image": e = baseEl("image", x, y, 320, 200, { src: "", fit: "cover", px: 50, py: 50, zoom: 1, ratio: "free", align: "center" }, { radius: 8 }); break;
    case "video": e = baseEl("video", x, y, 420, 236, { url: "", src: "", thumb: "", title: "Video title", desc: "", play: true, showText: true }, { radius: 10 }); break;
    case "divider": e = baseEl("divider", x, y, pw - 112, 12, { color: "#E4E1F0", thick: 2, dash: "solid", dir: "h" }); break;
    case "spacer": e = baseEl("spacer", x, y, 200, 40, {}); break;
    case "container": e = baseEl("container", x, y, 340, 200, {}, { bg: "#F6F4FE", radius: 12, borderW: 1, borderC: "#E7E2FB" }); break;
    case "shape": e = baseEl("container", x, y, 120, 120, {}, { bg: ac, radius: 60 }); break;
    case "field": e = baseEl("text", x, y, 260, 28, { html: "{{reporting_period}}", font: "", size: 13, weight: 600, color: "#3D3856", align: "left", lh: 1.3, ls: 0, valign: "top" }); e.name = "Field"; break;
    default:
      if (WIDGETS[kind]) {
        const W = WIDGETS[kind];
        e = baseEl("widget", x, y, W.w || 340, W.h || 220, { kind, cfg: Object.assign({ title: W.label, showTitle: true, platform: "all", brand: "" }, clone(W.cfg || {})) },
          { bg: "#FFFFFF", radius: 12, borderW: 1, borderC: "#ECE9F5", pad: 14, shadow: true });
        e.name = W.label;
      }
  }
  return e;
}

/* ----- editor state ----- */
let ST = null;   // { doc, rid, page, sel, zoom, ... }
const curPage = () => ST && ST.doc.pages[ST.page];
const findEl = id => { for (const p of ST.doc.pages) { const e = p.elements.find(x => x.id === id); if (e) return e; } return null; };
const selEls = () => { const pg = curPage(); return pg ? pg.elements.filter(e => ST.sel.includes(e.id)) : []; };

/* ----- undo / redo (whole-document snapshots) ----- */
function snapshot() { return JSON.stringify({ d: ST.doc, p: ST.page }); }
function commit(label) {
  const s = snapshot();
  if (ST.hist.length && ST.hist[ST.hist.length - 1] === s) return;
  ST.hist.push(s); if (ST.hist.length > 120) ST.hist.shift();
  ST.fut = []; ST.dirty = true; scheduleAutosave();
}
function undo() {
  if (ST.hist.length < 2) return;
  ST.fut.push(ST.hist.pop());
  restore(ST.hist[ST.hist.length - 1]);
}
function redo() {
  if (!ST.fut.length) return;
  const s = ST.fut.pop(); ST.hist.push(s); restore(s);
}
function restore(s) {
  const o = JSON.parse(s); ST.doc = o.d; ST.page = clamp(o.p, 0, ST.doc.pages.length - 1);
  ST.sel = ST.sel.filter(id => curPage().elements.some(e => e.id === id)); ST.editing = null; ST.dirty = true;
  scheduleAutosave(); renderAll();
}

/* ----- HTML sanitising for rich text (only simple formatting and safe links survive) ----- */
const OK_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "BR", "P", "DIV", "SPAN", "UL", "OL", "LI", "A", "FONT", "SUB", "SUP", "S", "STRIKE"]);
const OK_CSS = /^(color|background-color|font-weight|font-style|text-decoration(-line)?|font-size|font-family|text-align)$/;
/* Pasted content: keep the structure (paragraphs, line breaks, bold, italic, underline, lists, links) but drop the source's
   fonts, sizes, colours and classes, so the text box's own formatting applies and can still be changed afterwards. */
function pasteHTML(html, text) {
  if (!html) return esc(text || "").replace(/\r?\n/g, "<br>");
  const d = new DOMParser().parseFromString(html, "text/html");
  const out = document.createElement("div");
  const KEEP = { B: "b", STRONG: "b", I: "i", EM: "i", U: "u", P: "p", DIV: "div", BR: "br", UL: "ul", OL: "ol", LI: "li", A: "a", SUB: "sub", SUP: "sup", S: "s", STRIKE: "s" };
  const BLOCK = /^(H[1-6]|TR|BLOCKQUOTE|PRE|SECTION|ARTICLE|HEADER|FOOTER|TABLE|TBODY|THEAD)$/;
  const conv = (n, into) => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { into.appendChild(document.createTextNode(c.nodeValue.replace(/\s+/g, " "))); return; }
      if (c.nodeType !== 1 || /^(SCRIPT|STYLE|META|LINK|TITLE|IFRAME|OBJECT|IMG|SVG|VIDEO|HEAD)$/.test(c.tagName)) return;
      const st = (c.getAttribute("style") || "").toLowerCase();
      const gdocsWrap = c.tagName === "B" && /^docs-internal-guid/.test(c.id || "");   // Google Docs wraps everything in a non-bold <b>
      let tag = gdocsWrap || (c.tagName === "B" && /font-weight:\s*(normal|400)/.test(st)) ? null : KEEP[c.tagName] || (BLOCK.test(c.tagName) ? "p" : null);
      if (!tag && c.tagName === "SPAN") tag = /font-weight:\s*(bold|[6-9]00)/.test(st) ? "b" : /font-style:\s*italic/.test(st) ? "i" : /text-decoration[^;]*underline/.test(st) ? "u" : null;
      if (c.tagName === "TD" || c.tagName === "TH") { conv(c, into); into.appendChild(document.createTextNode(" ")); return; }
      if (!tag) { conv(c, into); return; }
      const el = document.createElement(tag);
      if (tag === "a") { const h = c.getAttribute("href") || ""; if (/^(https?:|mailto:)/i.test(h)) { el.setAttribute("href", h); el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener noreferrer"); } }
      if (/^H[1-6]$/.test(c.tagName)) { const b = document.createElement("b"); conv(c, b); el.appendChild(b); } else conv(c, el);
      into.appendChild(el);
    });
  };
  conv(d.body, out);
  return cleanHTML(out.innerHTML.replace(/(<p>\s*<\/p>)+/g, "<br>").trim());
}
/* "Clear formatting": remove fonts, sizes, colours and highlights set inside a text box (structure and bold/italic stay) */
function stripTextStyles(html) {
  const d = new DOMParser().parseFromString(`<div>${html || ""}</div>`, "text/html");
  d.body.querySelectorAll("[style]").forEach(n => {
    const st = n.getAttribute("style").toLowerCase(), keep = [];
    if (/text-align:\s*(center|right|justify)/.test(st)) keep.push(st.match(/text-align:\s*(center|right|justify)/)[0]);
    if (/font-weight:\s*(bold|[6-9]00)/.test(st)) keep.push("font-weight:700");
    if (/font-style:\s*italic/.test(st)) keep.push("font-style:italic");
    if (keep.length) n.setAttribute("style", keep.join(";")); else n.removeAttribute("style");
  });
  d.body.querySelectorAll("font").forEach(f => f.replaceWith(...f.childNodes));
  d.body.querySelectorAll("[class]").forEach(n => n.removeAttribute("class"));
  return cleanHTML(d.body.firstChild.innerHTML);
}
function cleanHTML(html) {
  const d = new DOMParser().parseFromString(`<div>${html || ""}</div>`, "text/html");
  const walk = n => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) return;
      if (c.nodeType !== 1 || !OK_TAGS.has(c.tagName)) {
        if (c.nodeType === 1 && !["SCRIPT", "STYLE", "IFRAME", "OBJECT"].includes(c.tagName)) { walk(c); c.replaceWith(...c.childNodes); } else c.remove();
        return;
      }
      [...c.attributes].forEach(a => {
        const n2 = a.name.toLowerCase();
        if (n2 === "style") {
          const keep = String(a.value).split(";").map(x => x.trim()).filter(x => { const [k, v] = x.split(":"); return k && v && OK_CSS.test(k.trim().toLowerCase()) && !/url\(|expression|javascript/i.test(v); });
          keep.length ? c.setAttribute("style", keep.join(";")) : c.removeAttribute("style");
        } else if (c.tagName === "A" && n2 === "href") {
          if (!/^(https?:|mailto:)/i.test(a.value.trim())) c.removeAttribute("href");
        } else if (c.tagName === "FONT" && (n2 === "color" || n2 === "face" || n2 === "size")) {
          if (!/^[#\w\s,-]{1,40}$/.test(a.value)) c.removeAttribute(a.name);
        } else c.removeAttribute(a.name);
      });
      if (c.tagName === "A") { c.setAttribute("target", "_blank"); c.setAttribute("rel", "noopener noreferrer"); }
      walk(c);
    });
  };
  walk(d.body.firstChild);
  return d.body.firstChild.innerHTML;
}

/* ----- dynamic fields ----- */
function fieldValues(doc, pageIndex, total) {
  const b = SMA.brands && SMA.brands.find(x => x.id === doc.brand);
  const P = rbPeriod(doc);
  return {
    client_name: doc.client || (b ? b.name : ""), brand_name: b ? b.name : "", report_title: doc.name, reporting_period: P.label,
    generated_date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), agency_name: doc.agency || "",
    page_number: String(pageIndex + 1), total_pages: String(total)
  };
}
function fillFields(html, vals) {
  return String(html || "").replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (m, k) => k in vals ? esc(vals[k]) : m);
}
