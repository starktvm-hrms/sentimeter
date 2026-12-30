/* ===== Analytics widgets: catalogue, data settings and rendering ===== */
const SENT_C = { pos: "#22C55E", neu: "#F59E0B", neg: "#EF4444" };
const CNET = [["fb", "Facebook"], ["ig", "Instagram"], ["x", "X"], ["li", "LinkedIn"], ["yt", "YouTube"]];
const IC = {
  kpi: '<path d="M3 15h3V9H3zM8.5 15h3V5h-3zM14 15h3v-8h-3z"/>', line: '<path d="M2.5 14l4-5 3.5 3 5.5-7 2 2"/>', bar: '<path d="M3 16V9M8 16V4M13 16v-6M18 16V7"/>',
  pie: '<path d="M10 2.5a7.5 7.5 0 1 0 7.5 7.5H10z"/><path d="M12 1.5v6.5h6.5A6.5 6.5 0 0 0 12 1.5z"/>', donut: '<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="3"/>',
  area: '<path d="M2.5 15.5l4-6 4 3 6.5-8v11z"/>', table: '<rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M2.5 8h15M2.5 12h15M8 3.5v13"/>',
  compare: '<path d="M3 5h9M3 10h14M3 15h6"/>', sentiment: '<circle cx="10" cy="10" r="7.5"/><path d="M7 12c1.6 1.6 4.4 1.6 6 0M7.5 8h0M12.5 8h0"/>',
  competitor: '<path d="M6 3.5h8v4a4 4 0 0 1-8 0zM10 11.5V15M7 16.5h6M6 5H3.5c0 2 1 3 2.6 3.2M14 5h2.5c0 2-1 3-2.6 3.2"/>', sov: '<path d="M10 2.5v7.5l6 4.5A7.5 7.5 0 1 1 10 2.5z"/>',
  posts: '<rect x="2.5" y="3" width="15" height="14" rx="2"/><path d="M2.5 13l4-3.5 3 2.5 3-2 5 3.5"/>', mentions: '<path d="M3 4.5h14v9H8l-4 3v-3H3z"/>',
  tags: '<path d="M7 3l-2 14M15 3l-2 14M3.5 7.5h14M2.5 12.5h14"/>', growth: '<path d="M3 15.5l4.5-4.5 3 3L17 7.5M12.5 7.5H17V12"/>', geo: '<circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c2.2 2.2 2.2 12.8 0 15M10 2.5c-2.2 2.2-2.2 12.8 0 15"/>',
  text: '<path d="M4 5V3.5h12V5M10 3.5v13M7.5 16.5h5"/>', heading: '<path d="M5 3.5v13M15 3.5v13M5 10h10"/>', subheading: '<path d="M4 6h12M4 10h12M4 14h7"/>',
  image: '<rect x="2.5" y="3.5" width="15" height="13" rx="2"/><circle cx="7" cy="8" r="1.5"/><path d="M2.5 14l4-4 3 3 3-2 5 3.5"/>', video: '<rect x="2.5" y="4" width="15" height="12" rx="2"/><path d="M8.5 7.5v5l4.5-2.5z"/>',
  header: '<rect x="2.5" y="3" width="15" height="14" rx="1.5"/><path d="M2.5 7h15"/>', footer: '<rect x="2.5" y="3" width="15" height="14" rx="1.5"/><path d="M2.5 13h15"/>',
  pagebreak: '<path d="M4 3v4h12V3M4 17v-4h12v4M2 10h3M8 10h4M15 10h3"/>', divider: '<path d="M2.5 10h15"/>', spacer: '<path d="M10 3v14M7 6l3-3 3 3M7 14l3 3 3-3"/>',
  container: '<rect x="3" y="3" width="14" height="14" rx="2.5" stroke-dasharray="2.5 2"/>', columns: '<rect x="2.5" y="3.5" width="6.5" height="13" rx="1.5"/><rect x="11" y="3.5" width="6.5" height="13" rx="1.5"/>',
  field: '<path d="M6 4c-2 0-2 1.5-2 3s-1 3-2 3c1 0 2 1.5 2 3s0 3 2 3M14 4c2 0 2 1.5 2 3s1 3 2 3c-1 0-2 1.5-2 3s0 3-2 3"/>', shape: '<circle cx="10" cy="10" r="7"/>'
};
const icon = (k, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k] || ""}</svg>`;

const WIDGETS = {
  kpi: { label: "KPI / Metric card", ic: "kpi", w: 200, h: 118, cfg: { metric: "reach", label: "", override: "", overrideChg: "" } },
  line: { label: "Line chart", ic: "line", w: 460, h: 260, cfg: { metric: "reach", split: true } },
  bar: { label: "Bar chart", ic: "bar", w: 460, h: 260, cfg: { metric: "engagements", mode: "platform", split: false, manual: "" } },
  pie: { label: "Pie chart", ic: "pie", w: 320, h: 260, cfg: { metric: "engagements", manual: "" } },
  donut: { label: "Donut chart", ic: "donut", w: 320, h: 260, cfg: { metric: "reach", manual: "" } },
  area: { label: "Area chart", ic: "area", w: 460, h: 260, cfg: { metric: "impressions", split: false } },
  table: { label: "Data table", ic: "table", w: 560, h: 220, cfg: { metrics: ["followers", "reach", "impressions", "engagements", "engagement_rate"] } },
  platcompare: { label: "Platform comparison", ic: "compare", w: 460, h: 250, cfg: { metric: "engagements", manual: "" } },
  sentiment: { label: "Sentiment analysis", ic: "sentiment", w: 360, h: 240, cfg: { alert: "", override: "" } },
  competitor: { label: "Competitor comparison", ic: "competitor", w: 520, h: 300, cfg: { net: "ig", group: "all", limit: 10 } },
  sov: { label: "Share of voice", ic: "sov", w: 360, h: 260, cfg: { basis: "followers", net: "ig", group: "all", limit: 6, alert: "", manual: "" } },
  topposts: { label: "Top performing posts", ic: "posts", w: 560, h: 330, cfg: { sort: "eng", limit: 3, campaign: "" } },
  postlist: { label: "Monthly posts", ic: "posts", w: 698, h: 600, cfg: { title: "Posts this period", layout: "cards", cols: 3, sort: "date_asc", paid: "all", combine: true, limit: 9, offset: 0, campaign: "" } },
  lrsec: { label: "Listening report section", ic: "mentions", w: 698, h: 360, cfg: { lsec: "mentions", lplat: "X", lhead: true, limit: 10, alert: "" } },
  topmentions: { label: "Top mentions", ic: "mentions", w: 520, h: 300, cfg: { sort: "reach", limit: 4, tone: "all", alert: "" } },
  hashtags: { label: "Top hashtags", ic: "tags", w: 360, h: 240, cfg: { source: "listening", limit: 15, style: "cloud", alert: "" } },
  growth: { label: "Audience growth", ic: "growth", w: 460, h: 260, cfg: {} },
  geo: { label: "Geographic insights", ic: "geo", w: 360, h: 260, cfg: { limit: 8, alert: "" } },
  xstats: { label: "X performance", ic: "kpi", w: 698, h: 440, cfg: { xshow: "all", limit: 5 } },
  contentmix: { label: "Content type mix", ic: "donut", w: 460, h: 330, cfg: { cby: "auto", platform: "all" } },
  contentcmp: { label: "Content type comparison", ic: "bar", w: 460, h: 330, cfg: { cby: "format", platform: "all" } },
  audience: { label: "Audience & demographics", ic: "geo", w: 698, h: 460, cfg: { showTitle: false, net: "instagram", ashow: "all", limit: 8 } },
  followcmp: { label: "Monthly follower comparison", ic: "growth", w: 698, h: 360, cfg: { showTitle: false, net: "facebook", months: 2, flayout: "side", fzero: false, fcolor: "" } },
  followtbl: { label: "Follower comparison table", ic: "table", w: 698, h: 220, cfg: { showTitle: false, nets: [], months: 2, thc1: "#000000", thc2: "#4285F4", tnum: "intl" } },
  pagecard: { label: "Brand page preview", ic: "posts", w: 698, h: 380, cfg: { showTitle: false, net: "facebook", pcover: true, pbio: true, pstats: true, pmeta: true, coverImg: "", picImg: "", bioText: "" } },
  compposts: { label: "Competitor posts", ic: "competitor", w: 698, h: 360, cfg: { net: "fb", cmetric: "eng", cstyle: "bars", group: "all", limit: 10 } }
};
const WIDGET_GROUPS = [["Metrics", ["kpi", "table", "platcompare", "growth", "followcmp", "followtbl", "audience"]], ["Charts", ["line", "bar", "area", "pie", "donut"]],
  ["Listening & competitors", ["lrsec", "sentiment", "topmentions", "hashtags", "geo", "competitor", "sov"]], ["Content", ["pagecard", "contentmix", "contentcmp", "postlist", "topposts"]], ["X (public data)", ["xstats"]]];

function manualRows(txt) {
  return String(txt || "").split(/\n/).map(l => l.split(/[,\t]/)).filter(a => a.length >= 2 && a[0].trim() && !isNaN(parseFloat(a[1]))).map(a => [a[0].trim(), parseFloat(a[1])]);
}
const fmtMetric = (metric, v) => v == null ? "–" : METRICS[metric] && METRICS[metric].pct ? pctf(v) : metric === "net_sentiment" ? (v > 0 ? "+" : "") + Math.round(v) : compact(v);
/* metric cards: text grows and shrinks with the box; the big number also fits the width */
function kpiFit(w, h, valHTML) {
  const s = Math.max(.55, Math.min(6, h / 90, w / 168));   // 1 at the default card (200 × 118 with its padding)
  const len = Math.max(2, String(valHTML).replace(/<[^>]*>/g, "").replace(/&[a-z#0-9]+;/gi, "x").length);
  const kv = Math.max(12, Math.min(30 * Math.max(s, Math.min(h / 90, 6)), w / (len * .64), h * .5));
  return { box: `style="--ks:${s.toFixed(3)};gap:${(3 * s).toFixed(1)}px"`, kv: `font-size:${kv.toFixed(1)}px;` };
}
/* grids of metric cards: each card's text follows the card's share of the box (designed at about 120 × 72 per card) */
function gridFit(w, h, n, cols, vals) {
  const g0 = 10; cols = Math.max(1, Math.min(cols, n || 1));
  while (cols > 1 && (w - g0 * (cols - 1)) / cols < 100) cols--;   // narrow box: fewer columns rather than squeezed cards
  const rows = Math.max(1, Math.ceil((n || 1) / cols));
  const cw = (w - g0 * (cols - 1)) / cols, chh = (h - g0 * (rows - 1)) / rows;
  const s = Math.max(.6, Math.min(4, chh / 72, cw / 120)), gap = g0 * Math.min(Math.max(s, .6), 1.8);
  const len = Math.max(2, ...(vals || []).map(v => String(v).replace(/<[^>]*>/g, "").replace(/&[a-z#0-9]+;/gi, "x").length));
  const kb = Math.max(10, Math.min(21 * s, (cw - 28 * s) / (len * .64), chh * .42));
  return `class="rbw-pgrid fit" style="--c:${cols};--ks:${s.toFixed(3)};--kb:${kb.toFixed(1)}px;gap:${gap.toFixed(1)}px;`;
}
function chgHTML(c) {
  if (!c || c.chg == null) return "";
  const up = c.chg >= 0, t = c.abs ? (up ? "+" : "") + (c.metric === "net_sentiment" ? Math.round(c.chg) + " pts" : (c.chg * 100).toFixed(1) + " pts") : (up ? "+" : "") + (c.chg * 100).toFixed(1) + "%";
  return `<span class="rbw-chg ${up ? "up" : "down"}">${up ? "↑" : "↓"} ${t}</span>`;
}

function renderWidget(el, doc) {
  const c = el.props.cfg, W = WIDGETS[el.props.kind];
  if (!W) return "";
  const pad = el.style.pad || 0, tH = c.showTitle && el.props.kind !== "kpi" ? 26 : 0;
  const iw = Math.max(40, el.w - pad * 2), ih = Math.max(30, el.h - pad * 2 - tH);
  const title = tH ? `<div class="rbw-t">${esc(c.title || W.label)}</div>` : "";
  let body = "";
  try { body = widgetBody(el, doc, c, iw, ih); } catch (e) { console.warn(e); body = `<div class="rbc-empty">This widget could not be drawn</div>`; }
  return title + `<div class="rbw-b" style="height:${ih}px">${body}</div>`;
}
function widgetBody(el, doc, c, w, h) {
  const k = el.props.kind;
  if (isPaidW(k)) return paidBody(el, doc, c, w, h);
  const b = brandOf(doc, c);
  if (!b && !(c.manual || c.override)) return `<div class="rbc-empty">Choose a brand for this report</div>`;
  const P = rbPeriod(doc, c.period);
  const met = METRICS[c.metric] || METRICS.reach;
  if (k === "kpi") {
    const cmp = c.override !== "" && c.override != null ? { cur: null, chg: c.overrideChg !== "" ? parseFloat(c.overrideChg) / 100 : null } : metricCompare(doc, c, c.metric);
    const val = c.override !== "" && c.override != null ? esc(c.override) : fmtMetric(c.metric, cmp.cur);
    const fit = kpiFit(w, h, val);
    return `<div class="rbw-kpi fit" ${fit.box}><div class="rbw-kl">${esc(c.label || (c.platform && c.platform !== "all" ? (MRP[c.platform] || { n: "" }).n + " " : "") + met.l)}</div><div class="rbw-kv" style="${fit.kv}color:${doc.theme.ink}">${val}</div>${chgHTML(cmp)}${cmp.prev != null ? `<div class="rbw-kp">vs ${fmtMetric(c.metric, cmp.prev)} previous ${doc.compare === "year" ? "year" : "period"}</div>` : ""}</div>`;
  }
  if (k === "line" || k === "area" || (k === "bar" && c.mode === "daily")) {
    const d = dailySeries(doc, c, c.metric, !!c.split);
    return (k === "bar" ? svgBars : svgLine)({ w, h, labels: d.days.map(x => fmtD(x)), series: d.series, area: k === "area" });
  }
  if (k === "bar" || k === "pie" || k === "donut" || k === "platcompare") {
    let rows = manualRows(c.manual).map(([n, v], i) => ({ name: n, value: v, color: PALETTE[i % PALETTE.length] }));
    let prev = null;
    if (!rows.length) {
      rows = byPlatform(doc, c, c.metric, P).filter(r => r.value != null).map(r => ({ name: r.name, value: r.value, color: PLAT_COLORS[r.key] || PALETTE[0], key: r.key }));
      if (k === "platcompare" && doc.compare !== "none") { const Q = prevP(doc, P); prev = rows.map(r => metricValue(doc, { ...c, platform: r.key }, c.metric, Q)); }
    }
    if (k === "pie" || k === "donut") return svgPie({ w, h, items: rows, donut: k === "donut", center: k === "donut" ? fmtMetric(c.metric, rows.reduce((a, r) => a + r.value, 0)) : "", sub: met.l });
    const series = [{ name: "This period", values: rows.map(r => r.value), colors: rows.map(r => r.color), color: doc.theme.accent }];
    if (prev && prev.some(v => v != null)) series.push({ name: doc.compare === "year" ? "Previous year" : "Previous period", values: prev, color: "#CFC9E6" });
    return svgBars({ w, h, labels: rows.map(r => r.name), series, horizontal: k === "platcompare", values: true, legend: series.length > 1 });
  }
  if (k === "table") {
    const ms = (c.metrics || []).filter(m => METRICS[m] && !METRICS[m].listen);
    const rows = byPlatform(doc, c, "reach", P).map(r => r.key);
    if (!rows.length) return `<div class="rbc-empty">No connected platforms for this brand</div>`;
    const tot = ms.map(m => metricValue(doc, { ...c, platform: "all" }, m, P));
    return `<table class="rbw-tbl"><thead><tr><th>Platform</th>${ms.map(m => `<th>${esc(METRICS[m].l)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><td><span class="rbw-dot" style="background:${PLAT_COLORS[r] || "#999"}"></span>${esc((MRP[r] || { n: r }).n)}</td>${ms.map(m => `<td>${fmtMetric(m, metricValue(doc, { ...c, platform: r }, m, P))}</td>`).join("")}</tr>`).join("")}</tbody>
      ${rows.length > 1 ? `<tfoot><tr><td>All platforms</td>${tot.map((v, i) => `<td>${fmtMetric(ms[i], v)}</td>`).join("")}</tr></tfoot>` : ""}</table>`;
  }
  if (k === "sentiment") {
    const L = listening(b, P, c.alert);
    if (!L || !L.cur.length) return `<div class="rbc-empty">No listening mentions for this period</div>`;
    const it = [["Positive", L.sp.c.pos, SENT_C.pos], ["Neutral", L.sp.c.neu, SENT_C.neu], ["Negative", L.sp.c.neg, SENT_C.neg]].map(([n, v, col]) => ({ name: n, value: v, color: col }));
    return svgPie({ w, h, items: it, donut: true, center: Math.round(L.sp.p * 100) + "%", sub: "Positive" }) + `<div class="rbw-foot">${fmtInt(L.cur.length)} mentions · net sentiment ${L.sp.net > 0 ? "+" : ""}${L.sp.net}</div>`;
  }
  if (k === "competitor" || (k === "sov" && c.basis === "followers")) {
    const manual = k === "sov" ? manualRows(c.manual) : [];
    let rows;
    if (manual.length) rows = manual.map(([n, v]) => ({ name: n, v }));
    else {
      const C = competitors(b, P);
      rows = C.groups.filter(g => c.group === "all" || g.g === c.group).flatMap(g => g.rows).filter((r, i, a) => a.findIndex(x => x.name === r.name) === i)
        .map(r => ({ name: r.name, v: r[c.net], self: r.self })).filter(r => r.v != null).sort((x, y) => y.v - x.v);
    }
    if (!rows.length) return `<div class="rbc-empty">No competitor follower counts yet (Competitor Analysis)</div>`;
    if (k === "sov") {
      const top = rows.slice(0, c.limit || 6), rest = rows.slice(c.limit || 6).reduce((a, r) => a + r.v, 0);
      const it = top.map((r, i) => ({ name: r.name, value: r.v, color: r.self ? doc.theme.accent : PALETTE[(i + 1) % PALETTE.length] }));
      if (rest) it.push({ name: "Others", value: rest, color: "#CBD5E1" });
      return svgPie({ w, h, items: it, donut: true, center: "", legend: true });
    }
    const rs = rows.slice(0, c.limit || 10);
    return svgBars({ w, h, labels: rs.map(r => r.name), series: [{ name: CNET.find(x => x[0] === c.net)[1] + " followers", values: rs.map(r => r.v), colors: rs.map(r => r.self ? doc.theme.accent : "#B9B2D6") }], horizontal: true, legend: false });
  }
  if (k === "sov") {
    const manual = manualRows(c.manual);
    let it;
    if (manual.length) it = manual.map(([n, v], i) => ({ name: n, value: v, color: PALETTE[i % PALETTE.length] }));
    else {
      const L = listening(b, P, c.alert); if (!L || !L.cur.length) return `<div class="rbc-empty">No listening mentions for this period</div>`;
      const names = [b.name, ...competitors(b, P).groups.flatMap(g => g.rows).map(r => r.name)].filter((n, i, a) => n && a.indexOf(n) === i && !(/^self$/i.test(n)));
      const all = MENTIONS.filter(m => m.day >= P.from && m.day <= P.to);
      it = names.map((n, i) => { const re = new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*"), "i"); return { name: n, value: i === 0 ? L.cur.length : all.filter(m => re.test(m.text)).length, color: i === 0 ? doc.theme.accent : PALETTE[i % PALETTE.length] }; })
        .filter(x => x.value > 0).slice(0, c.limit || 6);
    }
    return svgPie({ w, h, items: it, donut: true, center: "", legend: true });
  }
  if (k === "topposts") {
    const ps = topPosts(doc, c);
    if (!ps.length) return `<div class="rbc-empty">No posts in this period</div>`;
    const n = ps.length, wide = w / n > 150 && n <= 4;
    return `<div class="rbw-posts ${wide ? "cols" : "rows"}" style="--n:${n}">${ps.map(p => `<div class="rbw-post">${p.img ? `<img src="${esc(p.img)}" alt="" crossorigin="anonymous" referrerpolicy="no-referrer">` : `<div class="rbw-noimg">${esc((MRP[p.plat] || { a: "" }).a)}</div>`}
      <div class="rbw-pb"><div class="rbw-pm"><span class="rbw-chip" style="background:${PLAT_COLORS[p.plat] || "#555"}">${esc((MRP[p.plat] || { a: p.plat }).a)}</span>${p.paid ? `<span class="rbw-chip" style="background:#F59E0B">PAID</span>` : ""}${fmtD(localDay(new Date(p.published)), true)}</div>
      <div class="rbw-pt">${esc((p.title || p.text || "(No caption)").slice(0, 160))}</div>
      <div class="rbw-ps"><span><b>${p.reach == null ? "–" : compact(p.reach)}</b> ${p.plat === "youtube" || p.plat === "x" ? "views" : "reach"}</span><span><b>${compact(p.eng || 0)}</b> engagements</span></div></div></div>`).join("")}</div>`;
  }
  if (k === "postlist") {
    const all = postList(doc, c), from = Math.max(0, +c.offset || 0), n = Math.max(1, +c.limit || 9), ps = all.slice(from, from + n);
    if (!all.length) return `<div class="rbc-empty">No posts in this period${c.paid !== "all" ? " for this filter" : ""}</div>`;
    if (!ps.length) return `<div class="rbc-empty">No more posts: this period has ${all.length}</div>`;
    const range = `<div class="rbw-lrange">Posts ${from + 1}–${from + ps.length} of ${all.length}</div>`;
    const chips = p => p.plats.map(k => `<span class="rbw-chip" style="background:${PLAT_COLORS[k] || "#555"}">${esc((MRP[k] || { a: k }).a)}</span>`).join("") + (p.paid ? `<span class="rbw-chip" style="background:#F59E0B">PAID</span>` : "");
    const rate = p => p.reach ? pctf((p.eng || 0) / p.reach) : "–";
    if (c.layout === "table") {
      return `<table class="rbw-tbl rbw-ltbl"><thead><tr><th>Date</th><th>Platform</th><th>Post</th><th>Reach / views</th><th>Engagements</th><th>Rate</th></tr></thead><tbody>${ps.map(p => `<tr><td>${fmtD(localDay(new Date(p.published)))}</td><td>${chips(p)}</td><td class="t">${esc((p.title || p.text || "(No caption)").slice(0, 90))}</td><td>${p.reach == null ? "–" : compact(p.reach)}</td><td>${compact(p.eng || 0)}</td><td>${rate(p)}</td></tr>`).join("")}</tbody></table>` + range;
    }
    const cols = clamp(+c.cols || 3, 1, 5);
    return `<div class="rbw-lgrid" style="--c:${cols}">${ps.map(p => `<div class="rbw-lcard">${p.img ? `<img src="${esc(p.img)}" alt="" crossorigin="anonymous" referrerpolicy="no-referrer">` : `<div class="rbw-noimg">${esc((MRP[p.plats[0]] || { a: "" }).a)}</div>`}
      <div class="rbw-pb"><div class="rbw-pm">${chips(p)}<span>${fmtD(localDay(new Date(p.published)), true)}</span></div>
      ${p.title ? `<div class="rbw-pt b">${esc(p.title.slice(0, 90))}</div>` : ""}<div class="rbw-pt">${esc((p.text || (p.title ? "" : "(No caption)")).slice(0, 180))}</div>
      <div class="rbw-ps"><span><b>${p.reach == null ? "–" : compact(p.reach)}</b> reach</span><span><b>${compact(p.eng || 0)}</b> eng.</span><span><b>${rate(p)}</b></span></div></div></div>`).join("")}</div>` + range;
  }
  if (k === "topmentions") {
    const L = listening(b, P, c.alert);
    if (!L || !L.cur.length) return `<div class="rbc-empty">No listening mentions for this period</div>`;
    let ms = L.cur.filter(m => c.tone === "all" || labelOf(m) === c.tone);
    ms = ms.slice().sort((x, y) => c.sort === "date" ? (y.date > x.date ? 1 : -1) : y.reach - x.reach).slice(0, c.limit || 4);
    return `<div class="rbw-ments">${ms.map(m => { const l = labelOf(m); return `<div class="rbw-ment"><div class="rbw-mh"><b>${esc(m.author || "Unknown")}</b><span>${esc(m.platform)} · ${new Date(m.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span><span class="rbw-tone" style="background:${SENT_C[l]}">${esc(LABEL[l] || l)}</span></div><div class="rbw-mt">${esc(String(m.title || m.text || "").slice(0, 220))}</div><div class="rbw-mr">${compact(m.reach)} reach</div></div>`; }).join("")}</div>`;
  }
  if (k === "hashtags") {
    const tags = hashtags(doc, c);
    if (!tags.length) return `<div class="rbc-empty">No hashtags in this period</div>`;
    if (c.style === "bars") return svgBars({ w, h, labels: tags.map(t => t[0]), series: [{ name: "Uses", values: tags.map(t => t[1]), color: doc.theme.accent }], horizontal: true, legend: false });
    const max = tags[0][1];
    return `<div class="rbw-cloud">${tags.map(([t, n]) => `<span style="font-size:${(11 + 13 * n / max).toFixed(1)}px;opacity:${(.55 + .45 * n / max).toFixed(2)};color:${doc.theme.accent}">${esc(t)}</span>`).join("")}</div>`;
  }
  if (k === "xstats") return xstatsBody(doc, c, b, P, w, h);
  if (k === "pagecard") return pagecardBody(doc, c, b, w, h);
  if (k === "followcmp") return followcmpBody(doc, c, b, P, w, h);
  if (k === "followtbl") return followtblBody(doc, c, b, P, w, h);
  if (k === "lrsec") return lrsecBody(doc, c, b, P, w, h);
  if (k === "contentmix" || k === "contentcmp") { const M = model(b, P), ps = postsOf(M, c.platform, c.campaign);
    if (ps.length < 1) return `<div class="rbc-empty">No posts in this period</div>`;
    const by = c.cby === "category" || (c.cby === "auto" && ((((b.extra || {}).config || {}).categories) || []).length) ? "category" : "format", rows = contentRows(ps, by, b);
    if (by === "category" && !((((b.extra || {}).config || {}).categories) || []).length) return `<div class="rbc-empty">Add ${esc(b.name)}'s content categories in Brand › Settings › Report (e.g. "Nature: forest, river, #nature")</div>`;
    return k === "contentmix" ? contentMixHTML(rows, { w, h }) : contentCmpHTML(rows, { w, h }); }
  if (k === "audience" && net0(c) !== "youtube" && audNeeds(b) && !AUD_TRIED[b.id]) audEnsure(b).then(ch => { if (ch && ST && ST.doc) { renderStage(); renderNavSoon(); } });
  if (k === "audience") { const net = AUD_NETS.some(x => x[0] === c.net) ? c.net : "instagram", Au = audienceOf(b, net, (P.allDays[P.allDays.length - 1] || localDay(new Date())).slice(0, 7));
    if (!Au.has) return `<div class="rbc-empty">No ${esc(AUD_NETS.find(x => x[0] === net)[1])} audience data for ${esc(b.name)} yet: it arrives with the next sync${net === "facebook" ? " (cities and countries; age & gender can be typed in this element's Content tab)" : ""}, or type it in this element's Content tab.</div>`;
    return audienceHTML(Au, { w, h, show: c.ashow || "all", limit: clamp(+c.limit || 8, 3, 15) }); }
  if (k === "compposts") {
    const net = ["fb", "ig", "x"].includes(c.net) ? c.net : "fb", R = compContent(b, P.month, net), m = c.cmetric || "eng";
    if (!R) return `<div class="rbc-empty">No competitor ${(CPP.find(x => x[0] === net) || [])[1]} posts collected for ${esc(cmpMonthName(P.month))}: collect them in Competitor Analysis › Competitors' posts</div>`;
    const rows = R.rows.filter(r => c.group === "all" || !c.group || r.group === c.group || r.self).filter(r => r[m] != null).sort((x, y) => (y[m] || 0) - (x[m] || 0)).slice(0, clamp(+c.limit || 10, 1, 30));
    if (!rows.length) return `<div class="rbc-empty">No posts for this selection</div>`;
    const ml = (CPM.find(x => x[0] === m) || [m, m])[1];
    if (c.cstyle === "table") return `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>Account</th><th>Posts</th><th>Engagements</th><th>Avg. / post</th><th>Rate</th><th>Views</th></tr></thead><tbody>${rows.map(r => `<tr${r.self ? ' style="font-weight:700;background:#F1FAEE"' : ""}><td class="t">${esc(r.name)}</td><td>${fmtInt(r.posts)}</td><td>${compact(r.eng || 0)}</td><td>${cpFmt("avg", r.avg)}</td><td>${cpFmt("rate", r.rate)}</td><td>${r.views == null ? "–" : compact(r.views)}</td></tr>`).join("")}</tbody></table>`;
    return svgBars({ w, h, labels: rows.map(r => r.name), series: [{ name: ml, values: rows.map(r => m === "rate" ? Math.round(r.rate * 10000) / 100 : Math.round(r[m] || 0)), colors: rows.map(r => r.self ? doc.theme.accent : "#B9B2D6") }], horizontal: true, values: true, legend: false });
  }
  if (k === "growth") {
    const d = dailySeries(doc, c, "followers_gained", true);
    const ser = d.series.map(s => { let a = 0; return { ...s, values: s.values.map(v => v == null ? (a || null) : (a += v)) }; });
    const fol = byPlatform(doc, c, "followers", P).filter(r => r.value != null && (!c.platform || c.platform === "all" || r.key === c.platform));   // only the chosen platform's legend
    const chartH = Math.max(60, h - (fol.length ? 30 : 0));
    return svgLine({ w, h: chartH, labels: d.days.map(x => fmtD(x)), series: ser }) +
      (fol.length ? `<div class="rbw-foot">${fol.map(r => `<span><i class="rbw-dot" style="background:${PLAT_COLORS[r.key] || "#999"}"></i>${esc(r.name)} <b>${compact(r.value)}</b></span>`).join("")}</div>` : "");
  }
  if (k === "geo") {
    const L = listening(b, P, c.alert);
    if (!L || !L.countries.length) return `<div class="rbc-empty">No location data for this period</div>`;
    const cs = L.countries.slice(0, c.limit || 8);
    return svgBars({ w, h, labels: cs.map(x => x[0]), series: [{ name: "Share of located mentions", values: cs.map(x => Math.round(x[2] * 1000) / 10), color: doc.theme.accent }], horizontal: true, legend: false });
  }
  return "";
}

const net0 = c => AUD_NETS.some(x => x[0] === c.net) ? c.net : "instagram";
/* Monthly follower comparison: the shared followCmp / followCmpHTML (app), at the element's size */
/* Listening report section: one section of Reports › Listening report (shared lrSections), for the element's alert and period */
function lrsecAlert(b, c) {
  const id = c.alert || (((b.extra || {}).config || {}).alert_id) || "";
  const nk = v => String(v || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  return (id && id !== "__brand__" ? S.alerts.find(a => a.id === id) : null) || brandAlert(b.name) || S.alerts.find(a => !String(a.brand || "").trim() && nk(a.name) === nk(b.name)) || null;
}
function lrsecModel(b, c, P) {
  const al = lrsecAlert(b, c); if (!al) return null;
  const today = iso(new Date()), days = P.allDays.filter(k => k <= today), pd = P.prevDays || [];
  const k = "LR|" + verKey(b) + "|" + al.id + "|" + P.from + "|" + P.to + "|" + MENTIONS.length + "|" + Object.keys(LR_AUD).join(",");
  if (!MODELS.has(k)) {
    const base = MENTIONS.filter(m => !isHidden(m) && matches(m, al));
    const cur = base.filter(m => m.day >= P.from && m.day <= P.to), prev = pd.length ? base.filter(m => m.day >= pd[0] && m.day <= pd[pd.length - 1]) : [];
    let R = null; try { R = lrSections(al, cur, prev, days.length ? days : P.allDays, pd.length > 0, [], () => { MODELS.clear(); if (ST && ST.doc) { renderStage(); renderNavSoon(); } }); } catch (e) { console.warn("lrsec", e); }
    MODELS.set(k, R && { al, R });
  }
  return MODELS.get(k);
}
function lrsecBody(doc, c, b, P, w, h) {
  const M = lrsecModel(b, c, P);
  if (!M) return `<div class="rbc-empty">No listening alert for ${esc(b.name)}: choose one in this element's Content tab, or add an alert for the brand in Listening & Mentions</div>`;
  const key = c.lsec === "inf" || c.lsec === "act" ? c.lsec + ":" + (c.lplat || "X") : c.lsec || "mentions";
  const s = M.R.sections.find(x => x.key === key);
  if (!s) return `<div class="rbc-empty">This section isn't available for ${esc(M.al.name)}</div>`;
  const html = s.key === "topmentions" && s.top ? s.top(clamp(+c.limit || 10, 1, 10)) : s.html;
  const W = WIDGETS.lrsec, ttl = c.title && c.title !== W.label ? c.title : s.title;
  return `<div class="lr-w" style="height:${h}px"><div class="lr-wi">${c.lhead !== false ? `<div class="lr-wh">${esc(ttl)}</div>` : ""}${html}</div></div>`;
}
/* a section is taller than its box (it depends on the data): shrink it to fit, widening it by the same factor */
function fitLr(root) {
  (root || document).querySelectorAll(".lr-w").forEach(box => {
    const inner = box.querySelector(":scope > .lr-wi"); if (!inner) return;
    inner.style.transform = ""; inner.style.width = "";
    const H = box.clientHeight; if (!H) return;
    const n0 = inner.offsetHeight; if (n0 <= H + 1) return;
    const sA = Math.max(.35, H / n0);   // shrink as it is (charts keep their shape, so this always fits)
    let sB = sA;   // or widen while shrinking, so text and tables wrap less (better for lists)
    for (let i = 0; i < 4; i++) { inner.style.width = (100 / sB).toFixed(2) + "%"; const n = inner.offsetHeight, nx = Math.min(1, H / n); if (Math.abs(nx - sB) < .005) { sB = nx; break; } sB = Math.max(.35, nx); }
    inner.style.width = (100 / sB).toFixed(2) + "%"; const fitsB = inner.offsetHeight * sB <= H + 1;
    const s = fitsB && sB > sA ? sB : sA;
    inner.style.width = s === sA ? "" : (100 / s).toFixed(2) + "%"; inner.style.transformOrigin = "0 0"; inner.style.transform = `scale(${s.toFixed(4)})`;
  });
}
/* Follower comparison table: months down the side, each platform's followers and % growth on the previous month */
function followtblNets(b, c, end, n) {
  const pick = (c.nets || []).filter(k => FOLLOW_NETS.some(x => x[0] === k));
  const ord = ["facebook", "instagram", "x", "youtube", "linkedin", "tiktok", "pinterest", "reddit"], nets = FOLLOW_NETS.slice().sort((p, q) => ord.indexOf(p[0]) - ord.indexOf(q[0]));
  return (pick.length ? nets.filter(x => pick.includes(x[0])) : nets.filter(([k]) => followCmp(b, k, end, n + 1).has));
}
function followtblBody(doc, c, b, P, w, h) {
  const end = P.allDays[P.allDays.length - 1] || localDay(new Date()), n = clamp(+c.months || 2, 1, 12);
  const nets = followtblNets(b, c, end, n);
  if (!nets.length) return `<div class="rbc-empty">No follower counts for ${esc(b.name)} in these months yet. Tick the platforms in this element's Content tab and type the missing counts there.</div>`;
  const nf = { in: v => Math.round(v).toLocaleString("en-IN"), intl: v => Math.round(v).toLocaleString("en-US"), plain: v => String(Math.round(v)), compact: v => compact(v) }[c.tnum] || (v => Math.round(v).toLocaleString("en-US"));
  const data = nets.map(([k, nl]) => ({ k, nl, F: followCmp(b, k, end, n + 1) }));
  const cols = 1 + nets.length * 2, fs = clamp(Math.min(w / (cols * 6.4), h / ((n + 2) * 2.5)), 7, 26), pad = Math.round(fs * .45);
  const bd = "1px solid #3a3a3a", cell = (x, st) => `<td style="border:${bd};padding:${pad}px ${Math.round(pad * .7)}px;text-align:center;${st || ""}">${x}</td>`;
  const h1 = c.thc1 || "#000000", h2 = c.thc2 || "#4285F4", tx = col => { const m = /^#([0-9a-f]{6})$/i.exec(col || ""); if (!m) return "#fff"; const v = parseInt(m[1], 16), L = .299 * (v >> 16) + .587 * (v >> 8 & 255) + .114 * (v & 255); return L > 160 ? "#111" : "#fff"; };
  const rows = [];
  for (let i = 1; i <= n; i++) {
    const tds = data.map(({ F }) => { const p = F.pts[i], q = F.pts[i - 1];
      const g = p && q && p.v != null && q.v != null && q.v ? (p.v - q.v) / q.v * 100 : null;
      return cell(p && p.v != null ? nf(p.v) : "–") + cell(g == null ? "–" : (g < 0 ? "-" : "") + Math.abs(g).toFixed(2) + "%"); }).join("");
    const p0 = data[0].F.pts[i];
    rows.push(`<tr>${cell(esc(p0.label), "white-space:nowrap")}${tds}</tr>`);
  }
  return `<table class="rbw-ftbl" style="width:100%;height:100%;border-collapse:collapse;table-layout:fixed;font-size:${fs.toFixed(1)}px;color:${doc.theme.ink || "#17132B"};background:#fff">
    <colgroup><col style="width:${(100 / (cols + .6) * 1.6).toFixed(2)}%">${data.map(() => "<col><col>").join("")}</colgroup>
    <thead><tr><td rowspan="2" style="border:${bd};text-align:center;padding:${pad}px">Month</td>${data.map(d => `<td colspan="2" style="border:${bd};background:${h1};color:${tx(h1)};text-align:center;padding:${pad}px">${esc(d.nl)}</td>`).join("")}</tr>
    <tr>${data.map(d => `<td style="border:${bd};background:${h2};color:${tx(h2)};text-align:center;padding:${pad}px ${Math.round(pad * .5)}px">${d.k === "youtube" ? "Subscribers" : "Followers"}</td><td style="border:${bd};background:${h2};color:${tx(h2)};text-align:center;padding:${pad}px ${Math.round(pad * .5)}px">% Growth</td>`).join("")}</tr></thead>
    <tbody>${rows.join("")}</tbody></table>`;
}
function followcmpBody(doc, c, b, P, w, h) {
  const net = FOLLOW_NETS.some(x => x[0] === c.net) ? c.net : "facebook", nl = FOLLOW_NETS.find(x => x[0] === net)[1];
  const F = followCmp(b, net, P.allDays[P.allDays.length - 1] || localDay(new Date()), clamp(+c.months || 2, 2, 12));
  if (!F.has) return `<div class="rbc-empty">No ${esc(nl)} follower history for ${esc(b.name)} in these months yet: type the counts in this element's Content tab (Manual counts). Daily snapshots are kept from now on.</div>`;
  return followCmpHTML(F, { w, h, color: c.fcolor || (doc.theme && doc.theme.accent), layout: c.flayout || "side", zero: !!c.fzero, hint: "Type the missing counts in this element's Content tab (Manual counts)." });
}

/* Brand page preview: the shared pageCardHTML (app) drawn at the element's size, with the platform mark */
function pagecardBody(doc, c, b, w, h) {
  const net = c.net || "facebook";
  if (!PG_TRIED[b.id + net] && pageNeeds(b, net)) pageEnsure(b, [net]).then(ch => { if (ch && ST && ST.doc) { renderStage(); renderNavSoon(); } });
  return pageCardHTML(b, c, w, h, { accent: doc.theme.accent, mark: (net, px) => { const I = SOCIAL_ICONS[net];
    return I ? `<svg viewBox="0 0 ${I.w} ${I.h}" style="position:absolute;top:${px(10)};right:${px(10)};width:${px(20)};height:${px(20)};z-index:2"><path fill="${I.c === "#000000" ? "#111" : I.c}" d="${I.d}"/></svg>` : ""; } });
}

/* X performance: the brand's own X posts (public data via Apify), the same figures as the X tab and the deck's X slide */
function xstatsBody(doc, c, b, P, w, h) {
  const xd = (SMA.extra[b.id] || {}).x || {};
  if (!(xd.posts || []).length && (xd.profile || {}).followers == null) return `<div class="rbc-empty">No X data for ${esc(b.name)} yet: add the X handle in the brand's Settings › Apify integration and sync</div>`;
  const today = iso(new Date()), days = P.allDays.filter(k => k <= today), Q = prevP(doc, P);
  const X = xStats(b, days, Q ? Q.allDays : []), cc = X.cur, pp = X.prv, show = c.xshow || "all";
  const chg = (a, z) => X.hasPrev && a != null && z ? chgHTML({ chg: (a - z) / Math.abs(z), metric: "x" }) : "";
  const K = [["Followers", X.fNow == null ? "–" : compact(X.fNow), X.gained != null ? `<span class="rbw-sub" style="display:block">${X.gained >= 0 ? "+" : ""}${fmtInt(X.gained)} in period</span>` : ""],
    ["Posts", fmtInt(cc.posts), chg(cc.posts, pp.posts)], ["Views", compact(cc.views), chg(cc.views, pp.views)], ["Engagements", compact(cc.engagements), chg(cc.engagements, pp.engagements)],
    ["Engagement rate", X.er(cc) != null ? pctf(X.er(cc)) : "–", ""], ["Avg. views / post", cc.posts ? compact(cc.views / cc.posts) : "–", ""],
    ["Likes", compact(cc.likes), chg(cc.likes, pp.likes)], ["Reposts", compact(cc.reposts), chg(cc.reposts, pp.reposts)], ["Replies", compact(cc.replies), chg(cc.replies, pp.replies)], ["Bookmarks", compact(cc.bookmarks), chg(cc.bookmarks, pp.bookmarks)]];
  const kpiH = show === "kpis" ? Math.max(60, h - 24) : 150;
  const kpis = `<div ${gridFit(w, kpiH, K.length, 5, K.map(x => x[1]))}height:${kpiH}px;align-content:stretch">${K.map(([l, v, x]) => `<div class="rbw-pcard" style="--a:#111"><i>${l}</i><b>${v}</b>${x || ""}</div>`).join("")}</div>`;
  const top = X.top.slice(0, clamp(+c.limit || 5, 1, 15));
  const table = top.length ? `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>Post</th><th>Date</th><th>Views</th><th>Eng.</th><th>Rate</th></tr></thead><tbody>${top.map(t => `<tr><td class="t">${esc((t.text || "").slice(0, 90))}</td><td>${fmtD(localDay(new Date(t.published)))}</td><td>${t.views == null ? "–" : compact(t.views)}</td><td>${compact(t.eng)}</td><td>${t.views ? pctf(t.eng / t.views) : "–"}</td></tr>`).join("")}</tbody></table>` : `<div class="rbc-empty">No X posts in this period</div>`;
  const chart = (hh, ww) => cc.views ? svgBars({ w: ww || w, h: hh, labels: days.map(x => fmtD(x)), series: [{ name: "Views (by post date)", values: days.map(k => (X.daily[k] || {}).views || 0), color: "#111111" }], legend: false }) : `<div class="rbc-empty" style="height:${hh}px">No views on posts from this period</div>`;
  const handle = `<div class="rbw-sub" style="display:block;margin-bottom:6px">X · @${esc(X.prof.handle || "")} · the brand's own posts (public data)</div>`;
  /* single sections, so each can be placed on its own */
  const big = (label, v, sub2) => { const fit = kpiFit(w, h > 170 ? 110 : h, v);
    return `<div class="rbw-kpi fit" ${fit.box.replace('style="', 'style="height:auto;padding:4px 0;')}><div class="rbw-kl">${label}</div><div class="rbw-kv" style="${fit.kv}color:${doc.theme.ink || "#17132B"}">${v}</div>${sub2 || ""}</div>`; };
  const perDay = (f, hh, colr, name) => (cc[f] ? svgBars({ w, h: hh, labels: days.map(x => fmtD(x)), series: [{ name, values: days.map(k => (X.daily[k] || {})[f] || 0), color: colr }], legend: false }) : `<div class="rbc-empty" style="height:${hh}px">No ${name.toLowerCase()} in this period</div>`);
  const prevLine = (a, z, fmt) => X.hasPrev && z != null ? `<span class="rbw-sub" style="display:block">Previous period: ${fmt(z)}</span>` : "";
  const room = h > 170, ch = Math.max(70, h - 92);
  if (show === "followers") return big("Total followers", X.fNow == null ? "–" : fmtInt(X.fNow), X.gained != null ? `<span class="rbw-sub" style="display:block">${X.gained >= 0 ? "+" : ""}${fmtInt(X.gained)} in period</span>` : X.fNow == null ? `<span class="rbw-sub" style="display:block">No count for this period: type it in a follower comparison element (X)</span>` : `<span class="rbw-sub" style="display:block">@${esc(X.prof.handle || "")}</span>`);
  if (show === "posts") return big("Posts", fmtInt(cc.posts), chg(cc.posts, pp.posts) + prevLine(cc.posts, pp.posts, fmtInt)) + (room ? perDay("posts", ch, "#111111", "Posts") : "");
  if (show === "views") return (room ? `<div class="rbw-sub" style="display:block;margin-bottom:4px">By post date · total <b>${compact(cc.views)}</b>${chg(cc.views, pp.views)}</div>` + perDay("views", Math.max(70, h - 24), "#111111", "Views") : big("Views", compact(cc.views), chg(cc.views, pp.views)));
  if (show === "engagement") return big("Engagements", compact(cc.engagements), chg(cc.engagements, pp.engagements) + `<span class="rbw-sub" style="display:block">${compact(cc.likes)} likes · ${compact(cc.reposts)} reposts · ${compact(cc.replies)} replies · ${compact(cc.bookmarks)} bookmarks</span>`) + (room ? perDay("engagements", Math.max(60, ch - 20), "#1D9BF0", "Engagements") : "");
  if (show === "er") { const e1 = X.er(cc), e0 = X.er(pp);
    return big("Engagement rate", e1 != null ? pctf(e1) : "–", (X.hasPrev && e1 != null && e0 != null ? chgHTML({ chg: e0 ? (e1 - e0) / e0 : null, metric: "x" }) : "") + `<span class="rbw-sub" style="display:block">Engagements ÷ views${e0 != null && X.hasPrev ? " · previous " + pctf(e0) : ""}</span>`)
      + (room ? (() => { const v = days.map(k => { const o = X.daily[k] || {}; return o.views ? Math.round(o.engagements / o.views * 10000) / 100 : 0; }); return v.some(Boolean) ? svgBars({ w, h: Math.max(60, ch - 20), labels: days.map(x => fmtD(x)), series: [{ name: "Engagement rate %", values: v, color: "#7C3AED" }], legend: false }) : ""; })() : ""); }
  if (show === "kpis") return handle + kpis;
  if (show === "chart") return handle + chart(Math.max(80, h - 22));
  if (show === "top") return handle + table;
  const kh = 150, rest = Math.max(120, h - kh - 34);
  const cw = Math.floor((w - 12) / 2.2);
  return handle + kpis + `<div style="display:grid;grid-template-columns:${cw}px 1fr;gap:12px;margin-top:10px;height:${rest}px"><div style="overflow:hidden">${chart(rest, cw)}</div><div style="overflow:hidden">${table}</div></div>`;
}

/* data settings shown in the right panel for each widget */
function widgetFields(k) {
  if (isPaidW(k)) return paidFields(k);
  const per = ["period"], brand = ["brand"];
  const F = {
    kpi: [...brand, "platform", "metric", "campaign", ...per, "label", "override", "overrideChg"],
    line: [...brand, "platform", "metric", "split", "campaign", ...per], area: [...brand, "platform", "metric", "split", "campaign", ...per],
    bar: [...brand, "mode", "platform", "metric", "split", ...per, "manual"], pie: [...brand, "metric", ...per, "manual"], donut: [...brand, "metric", ...per, "manual"],
    table: [...brand, "metrics", ...per], platcompare: [...brand, "metric", ...per, "manual"], sentiment: [...brand, "alert", ...per],
    competitor: [...brand, "net", "group", "limit"], sov: [...brand, "basis", "net", "group", "alert", "limit", ...per, "manual"],
    topposts: [...brand, "platform", "sort", "limit", "campaign", ...per],
    postlist: [...brand, "platform", "paidf", "layout", "cols", "lsort", "limit", "offset", "combine", "campaign", ...per], topmentions: [...brand, "alert", "tone", "msort", "limit", ...per], lrsec: [...brand, "alert", "lsec", "lplat", "lhead", "llimit", ...per],
    hashtags: [...brand, "source", "platform", "alert", "style", "limit", ...per], growth: [...brand, "platform", ...per], geo: [...brand, "alert", "limit", ...per],
    xstats: [...brand, "xshow", "limit", ...per],
    pagecard: [...brand, "pnet", "pparts", "pimgs"],
    followcmp: [...brand, "fnet", "fmonths", "fmanual", "flayout", "fcolor", "fzero"],
    followtbl: [...brand, "tnets", "tmonths", "tnum", "thc1", "thc2", "tmanual"],
    audience: [...brand, "anet", "ashow", "limit", "aman"],
    contentmix: [...brand, "platform", "cby", "campaign", ...per], contentcmp: [...brand, "platform", "cby", "campaign", ...per],
    compposts: [...brand, "net3", "cmetric", "cstyle", "group", "limit", ...per]
  };
  return F[k] || brand;
}
