/* ===== Paid ads widgets: Meta ad results (read-only Marketing API), shared with the Paid ads page and report decks ===== */
const PAID_WIDGETS = {
  paidkpi: { label: "Paid KPI card", ic: "kpi", w: 200, h: 118, cfg: { pmetric: "spend", label: "" } },
  paidsummary: { label: "Paid summary", ic: "table", w: 698, h: 210, cfg: { pmetrics: ["spend", "reach", "impressions", "link_clicks", "ctr", "cpc", "cpm", "freq"], cols: 4 } },
  paidtrend: { label: "Paid per day", ic: "bar", w: 460, h: 260, cfg: { pmetric: "spend", pchart: "bar" } },
  paidplace: { label: "Ad placements", ic: "donut", w: 340, h: 260, cfg: { pmetric: "impressions", pstyle: "donut" } },
  paidtable: { label: "Campaign table", ic: "table", w: 698, h: 330, cfg: { plevel: "campaign", psort: "spend", limit: 10 } },
  paidtopads: { label: "Top ads", ic: "posts", w: 698, h: 330, cfg: { psort: "spend", limit: 3 } },
  paidpreview: { label: "Ad preview", ic: "image", w: 698, h: 560, cfg: { adid: "", psort: "spend", count: 2, offset: 0, showText: true, showStats: true } },
  paidresults: { label: "Results by objective", ic: "table", w: 698, h: 200, cfg: {} }
};
Object.assign(WIDGETS, PAID_WIDGETS);
const PAID_GROUP = ["Paid ads", Object.keys(PAID_WIDGETS)];
const PAID_METRICS = PAID_K.map(([k, l]) => [k, l]);
const PAID_DAILY = [["spend", "Amount spent"], ["impressions", "Impressions"], ["reach", "Reach"], ["link_clicks", "Link clicks"]];
const PAID_SORT = [["spend", "Amount spent"], ["results", "Results"], ["reach", "Reach"], ["impressions", "Impressions"], ["link_clicks", "Link clicks"], ["ctr", "CTR"]];
const isPaidW = k => !!PAID_WIDGETS[k];
const paidLevel = (k, c) => k === "paidtopads" || k === "paidpreview" ? "ad" : k === "paidtable" ? (c.plevel || "campaign") : "campaign";
const isPaidDoc = doc => doc && doc.type === "paid";

let PAID_RR = null;
function paidRerender() {
  clearTimeout(PAID_RR);
  PAID_RR = setTimeout(() => {
    if (!ST || current() !== "builder") return;
    if (ST.step === 3 && $q("#rb-prev")) renderPreview($q("#rb-prev"));
    else if ($q("#rb-stage-host")) { renderStage(); renderNavSoon(); }
  }, 80);
}
/* data for one widget: { msg } while loading / unavailable, otherwise { b, D, S, P } */
function paidState(doc, c, kind, P) {
  const b = brandOf(doc, c);
  if (!b) return { msg: "Choose a brand for this report" };
  if (!b.meta || !b.meta.can_read_ads) return { msg: `Paid ads aren't connected for ${b.name}. Reconnect Facebook & Instagram with ads access in the brand's Settings.` };
  P = P || rbPeriod(doc, c.period);
  const lv = paidLevel(kind, c), k = paidKey(b.id, P.from, P.to, lv);
  if (ADS.err[k]) return { msg: ADS.err[k] };
  const D = ADS.data[k];
  if (!D) { paidFetch(b, P.from, P.to, lv).then(paidRerender); return { msg: "Loading paid results…", loading: true }; }
  if (D.need_choice) return { msg: `Choose ${b.name}'s ad accounts on Analytics › Paid ads first` };
  if (!paidOK(D)) return { msg: `No ad delivery in ${rangeLabel(P.from, P.to)}` };
  return { b, D, S: paidSum(D), P };
}
function paidPrevSum(doc, c, P) {
  const Q = prevP(doc, P); if (!Q) return null;
  const st = paidState(doc, c, "paidkpi", Q);
  return st.S || null;
}
async function paidEnsure(doc) {
  const jobs = [];
  doc.pages.forEach(p => p.elements.forEach(e => {
    if (e.type !== "widget" || !isPaidW(e.props.kind)) return;
    const c = e.props.cfg, b = brandOf(doc, c);
    if (!b || !b.meta || !b.meta.can_read_ads) return;
    const P = rbPeriod(doc, c.period);
    jobs.push(paidFetch(b, P.from, P.to, paidLevel(e.props.kind, c)));
    if (e.props.kind === "paidkpi" || e.props.kind === "paidsummary") { const Q = prevP(doc, P); if (Q) jobs.push(paidFetch(b, Q.from, Q.to, "campaign")); }
  }));
  await Promise.all(jobs);
}
const paidChgHTML = ch => ch == null ? "" : `<span class="rbw-chg ${ch >= 0 ? "up" : "down"}">${ch >= 0 ? "↑" : "↓"} ${ch >= 0 ? "+" : ""}${(ch * 100).toFixed(1)}%</span>`;
const paidLabel = k => (PAID_K.find(x => x[0] === k) || [k, k])[1];
const paidImg = (b, r) => r.full_name ? thumbUrl(b.id, r.full_name) : r.thumb_name ? thumbUrl(b.id, r.thumb_name) : "";

function paidBody(el, doc, c, w, h) {
  const k = el.props.kind;
  const st = paidState(doc, c, k);
  if (!st.S) return `<div class="rbc-empty">${st.loading ? `<span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>` : ""}${esc(st.msg)}</div>`;
  const { S, D, b, P } = st;
  if (k === "paidkpi") {
    const m = c.pmetric || "spend", Sp = paidPrevSum(doc, c, P), ch = paidChg(S, Sp, m);
    return `<div class="rbw-kpi"><div class="rbw-kl">${esc(c.label || paidLabel(m))}</div><div class="rbw-kv" style="color:${doc.theme.ink}">${paidFmt(S, m, true)}</div>${paidChgHTML(ch)}${Sp && Sp[m] != null ? `<div class="rbw-kp">vs ${paidFmt(Sp, m, true)} previous ${doc.compare === "year" ? "year" : "period"}</div>` : ""}</div>`;
  }
  if (k === "paidsummary") {
    const ms = (c.pmetrics || []).filter(m => PAID_K.some(x => x[0] === m)), Sp = paidPrevSum(doc, c, P);
    if (!ms.length) return `<div class="rbc-empty">Tick at least one metric</div>`;
    return `<div class="rbw-pgrid" style="--c:${clamp(+c.cols || 4, 1, 6)}">${ms.map(m => { const d = PAID_K.find(x => x[0] === m); return `<div class="rbw-pcard" style="--a:#${d[2]}"><i>${esc(d[1])}</i><b>${paidFmt(S, m, true)}</b>${paidChgHTML(paidChg(S, Sp, m))}</div>`; }).join("")}</div>`;
  }
  if (k === "paidtrend") {
    const m = PAID_DAILY.some(x => x[0] === c.pmetric) ? c.pmetric : "spend";
    if (m === "spend" && !S.one) return `<div class="rbc-empty">The ad accounts use different currencies (${esc(S.curs.join(", "))})</div>`;
    const days = S.days.filter(x => x <= iso(new Date()));
    const vals = S.daily[m].slice(0, days.length).map(v => Math.round(v * 100) / 100);
    const ser = [{ name: paidLabel(m) || m, values: vals, color: doc.theme.accent }];
    return (c.pchart === "line" ? svgLine : svgBars)({ w, h, labels: days.map(x => fmtD(x)), series: ser, area: c.pchart === "line" });
  }
  if (k === "paidplace") {
    const m = ["spend", "impressions", "reach", "link_clicks"].includes(c.pmetric) ? c.pmetric : "impressions";
    if (m === "spend" && !S.one) return `<div class="rbc-empty">The ad accounts use different currencies</div>`;
    const items = S.plats.filter(([, v]) => v[m] > 0).map(([p, v], i) => ({ name: ADS_PLAT[p] || p, value: Math.round(v[m] * 100) / 100, color: PALETTE[i % PALETTE.length] }));
    if (!items.length) return emptyChart(w, h);
    if (c.pstyle === "bars") return svgBars({ w, h, labels: items.map(x => x.name), series: [{ name: paidLabel(m), values: items.map(x => x.value), colors: items.map(x => x.color), color: doc.theme.accent }], horizontal: true, values: true, legend: false });
    return svgPie({ w, h, items, donut: c.pstyle !== "pie", center: m === "spend" ? adsMoney(S.spend, S.cur, true) : compact(items.reduce((a, x) => a + x.value, 0)), sub: paidLabel(m), legend: true });
  }
  if (k === "paidresults") {
    const G = {};
    (D.rows || []).forEach(r => { if (r.results == null || !r.result_type) return; const g = G[r.result_type] = G[r.result_type] || { n: 0, res: 0, spend: 0, cur: r.currency, mixed: false };
      g.n++; g.res += r.results; g.spend += r.spend || 0; if (g.cur !== r.currency) g.mixed = true; });
    const rs = Object.entries(G).sort((x, y) => y[1].spend - x[1].spend);
    if (!rs.length) return `<div class="rbc-empty">No results reported for these campaigns' objectives</div>`;
    return `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>Result</th><th>Campaigns</th><th>Results</th><th>Spent</th><th>Cost per result</th></tr></thead><tbody>${rs.map(([t, g]) => `<tr><td class="t">${esc(t)}</td><td>${g.n}</td><td>${fmtInt(Math.round(g.res))}</td><td>${g.mixed ? "–" : adsMoney(g.spend, g.cur)}</td><td>${g.mixed || !g.res ? "–" : adsMoney(g.spend / g.res, g.cur)}</td></tr>`).join("")}</tbody></table>`;
  }
  if (k === "paidpreview") {
    const all = [...(D.rows || [])].sort((x, y) => (y[c.psort || "spend"] ?? -1) - (x[c.psort || "spend"] ?? -1));
    const ads = c.adid ? all.filter(r => r.id === c.adid) : all.slice(Math.max(0, +c.offset || 0), Math.max(0, +c.offset || 0) + clamp(+c.count || 1, 1, 4));
    if (!ads.length) return `<div class="rbc-empty">${c.adid ? "That ad had no delivery in this period" : "No ads with delivery in this period"}</div>`;
    return `<div class="rbw-adprev" style="--n:${ads.length}">${ads.map(r => { const im = paidImg(b, r); return `<div class="rbw-adp">
      <div class="rbw-adimg">${im ? `<img src="${esc(im)}" alt="${esc(r.name || "")}" crossorigin="anonymous">` : `<span>No preview available</span>`}${r.format === "video" ? `<i class="rbw-adplay">▶</i>` : ""}</div>
      ${c.showText !== false ? `<div class="rbw-adtx"><b>${esc(r.title || r.name || "")}</b>${r.body ? `<p>${esc(r.body)}</p>` : ""}</div>` : ""}
      ${c.showStats !== false ? `<div class="rbw-ps"><span><b>${adsMoney(r.spend, r.currency, true)}</b> spent</span><span><b>${compact(r.reach || 0)}</b> reach</span><span><b>${r.ctr == null ? "–" : r.ctr.toFixed(2) + "%"}</b> CTR</span>${r.result_type && r.result_type !== "Reach" ? `<span><b>${r.results == null ? "–" : compact(r.results)}</b> ${esc(r.result_type.toLowerCase())}</span>` : ""}</div>` : ""}</div>`; }).join("")}</div>`;
  }
  const sortK = c.psort || "spend";
  const rows = [...(D.rows || [])].sort((x, y) => (y[sortK] ?? -1) - (x[sortK] ?? -1)).slice(0, clamp(+c.limit || 10, 1, 40));
  if (!rows.length) return `<div class="rbc-empty">No ${k === "paidtopads" ? "ads" : "campaigns"} with delivery in this period</div>`;
  const multi = S.A.length > 1, acct = r => multi ? `<div class="rbw-sub">${esc((S.A.find(a => a.id === r.account) || {}).name || "")}</div>` : "";
  if (k === "paidtable") {
    const lvN = { campaign: "Campaign", adset: "Ad set", ad: "Ad" }[c.plevel || "campaign"];
    return `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>${lvN}</th><th>Results</th><th>Cost / result</th><th>Spent</th><th>Reach</th><th>Impr.</th><th>Link clicks</th><th>CTR</th><th>CPM</th></tr></thead><tbody>${rows.map(r => `<tr>
      <td class="t">${esc(r.name || "")}${c.plevel && c.plevel !== "campaign" && r.campaign ? `<div class="rbw-sub">${esc(r.campaign)}</div>` : ""}${acct(r)}</td>
      <td>${r.results == null ? "–" : fmtInt(Math.round(r.results))}<div class="rbw-sub">${esc(r.result_type || "")}</div></td><td>${adsMoney(r.cost_per_result, r.currency)}</td><td>${adsMoney(r.spend, r.currency)}</td>
      <td>${compact(r.reach || 0)}</td><td>${compact(r.impressions || 0)}</td><td>${compact(r.link_clicks || 0)}</td><td>${r.ctr == null ? "–" : r.ctr.toFixed(2) + "%"}</td><td>${adsMoney(r.cpm, r.currency)}</td></tr>`).join("")}</tbody></table>`;
  }
  /* top ads */
  const n = rows.length, wide = w / n > 150 && n <= 4;
  return `<div class="rbw-posts ${wide ? "cols" : "rows"}" style="--n:${n}">${rows.map(r => { const im = paidImg(b, r); return `<div class="rbw-post">${im ? `<img src="${esc(im)}" alt="" crossorigin="anonymous" style="object-fit:contain;background:#F4F2FB">` : `<div class="rbw-noimg">AD</div>`}
    <div class="rbw-pb"><div class="rbw-pm"><span class="rbw-chip" style="background:${doc.theme.accent}">AD</span>${esc(r.objective || "")}</div>
    <div class="rbw-pt"><b>${esc((r.name || "").slice(0, 90))}</b>${r.campaign ? ` · ${esc(r.campaign.slice(0, 80))}` : ""}</div>
    <div class="rbw-ps"><span><b>${adsMoney(r.spend, r.currency, true)}</b> spent</span><span><b>${compact(r.reach || 0)}</b> reach</span>${r.result_type && r.result_type !== "Reach" ? `<span><b>${r.results == null ? "–" : compact(r.results)}</b> ${esc(r.result_type.toLowerCase())}</span>` : ""}</div></div></div>`; }).join("")}</div>`;
}
function paidFields(k) {
  const per = ["period"], brand = ["brand"];
  return ({
    paidkpi: [...brand, "pmetric", ...per, "label"], paidsummary: [...brand, "pmetrics", "pcols", ...per],
    paidtrend: [...brand, "pdaily", "pchart", ...per], paidplace: [...brand, "pplace", "pstyle", ...per],
    paidtable: [...brand, "plevel", "psort", "limit", ...per], paidtopads: [...brand, "psort", "limit", ...per], paidresults: [...brand, ...per],
    paidpreview: [...brand, "padid", "psort", "pcount", "poffset", "ptext", "pstats", ...per]
  })[k] || brand;
}
function paidFieldHTML(c, ck) {
  return {
    pmetric: F("Metric", inSel(ck("pmetric"), PAID_METRICS, c.pmetric)),
    pdaily: F("Metric", inSel(ck("pmetric"), PAID_DAILY, c.pmetric)),
    pplace: F("Split by", inSel(ck("pmetric"), [["impressions", "Impressions"], ["reach", "Reach"], ["spend", "Amount spent"], ["link_clicks", "Link clicks"]], c.pmetric)),
    pmetrics: `<div class="rb-f"><span>Metrics</span><div class="rb-chks">${PAID_METRICS.map(([m, l]) => `<label class="rb-chk"><input type="checkbox" data-act="pmetric" value="${m}" ${(c.pmetrics || []).includes(m) ? "checked" : ""}> ${esc(l)}</label>`).join("")}</div></div>`,
    pcols: F("Cards per row", inSel(ck("cols"), [[2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]], c.cols)),
    pchart: F("Chart", inSel(ck("pchart"), [["bar", "Bars"], ["line", "Line"]], c.pchart)),
    pstyle: F("Show as", inSel(ck("pstyle"), [["donut", "Donut"], ["pie", "Pie"], ["bars", "Bars"]], c.pstyle)),
    plevel: F("Rows", inSel(ck("plevel"), [["campaign", "Campaigns"], ["adset", "Ad sets"], ["ad", "Ads"]], c.plevel)),
    psort: c.adid ? "" : F("Rank by", inSel(ck("psort"), PAID_SORT, c.psort)),
    padid: (() => { const st = paidState(ST.doc, c, "paidpreview"); const ads = st.D ? [...st.D.rows].sort((x, y) => (y.spend || 0) - (x.spend || 0)) : [];
      return F("Ad", inSel(ck("adid"), [["", "Top ads (ranked)"], ...ads.map(r => [r.id, (r.name || r.id).slice(0, 60) + " · " + adsMoney(r.spend, r.currency, true)])], c.adid), st.D ? "Pick one ad, or show the top ones." : esc(st.msg || "")); })(),
    pcount: c.adid ? "" : F("How many", inSel(ck("count"), [[1, "1"], [2, "2"], [3, "3"], [4, "4"]], c.count)),
    poffset: c.adid ? "" : F("Start from rank", inNum(ck("offset"), (+c.offset || 0) + 0, { min: 0, max: 200 }), "0 = the top ad."),
    ptext: inChk(ck("showText"), c.showText !== false, "Show headline and ad text"),
    pstats: inChk(ck("showStats"), c.showStats !== false, "Show results")
  };
}

/* ----- paid ads report templates ----- */
function paidTemplates(doc) {
  const A = doc.theme.accent;
  const w = (kind, x, y, ww, hh, cfg, extra) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.props.cfg, cfg || {}); if (extra) Object.assign(e, extra); return e; };
  const t = (kind, x, y, ww, hh, html, p) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; e.props.html = html; Object.assign(e.props, p || {}); return e; };
  const box = (x, y, ww, hh, st) => { const e = makeEl("container", doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.style, st || {}); return e; };
  const img = (x, y, ww, hh, src, p) => { const e = makeEl("image", doc, [x, y]); e.w = ww; e.h = hh; e.props.src = src; Object.assign(e.props, p || {}); e.style.radius = 0; return e; };
  const page = (name, els, opt) => Object.assign(newPage(name), { elements: els }, opt || {});
  const b = SMA.brands.find(x => x.id === doc.brand), logo = b && b.logo ? logoUrl(b) : "";
  const cover = (title, sub) => page("Cover", [
    box(0, 0, 794, 1123, { bg: "#17123A", radius: 0, borderW: 0 }), box(0, 0, 794, 560, { bg: A, radius: 0, borderW: 0 }),
    box(540, 380, 340, 340, { bg: "#FFFFFF", radius: 999, borderW: 0 }),
    ...(logo ? [img(578, 470, 200, 160, logo, { fit: "contain" })] : [t("heading", 566, 500, 212, 100, "{{brand_name}}", { color: "#17123A", align: "center", size: 24, valign: "middle", lh: 1.15 })]),
    t("text", 64, 150, 480, 30, "{{agency_name}} · {{client_name}}", { color: "#E9E3FF", size: 15, weight: 600 }),
    t("heading", 64, 196, 460, 170, title, { color: "#FFFFFF", size: 38, lh: 1.12 }),
    t("subheading", 64, 380, 460, 36, sub || "{{reporting_period}}", { color: "#FFFFFF", size: 22, weight: 500 }),
    t("text", 64, 1020, 500, 28, "Prepared on {{generated_date}}", { color: "#A9A3C9", size: 13 })
  ], { header: "hide", footer: "hide", bg: "#17123A" });
  const H = (txt, y) => t("heading", 48, y || 92, 698, 44, txt, { size: 26 });
  const kpis = (y, list) => list.map((m, i) => w("paidkpi", 48 + i * 178, y, 164, 118, { pmetric: m }));
  return {
    paid_monthly: () => ({
      period: { preset: "last_month" }, pages: [
        cover("Paid Media Report"),
        page("Summary", [H("Paid performance summary"),
          t("text", 48, 142, 698, 60, "{{brand_name}}'s Facebook and Instagram advertising for {{reporting_period}}. Add the highlights here: what the budget achieved and what changed from the previous period.", { color: "#5B5675" }),
          w("paidsummary", 48, 214, 698, 210, { showTitle: false }),
          w("paidtrend", 48, 440, 430, 280, { title: "Amount spent per day", showTitle: true }), w("paidplace", 492, 440, 254, 280, { title: "Where the ads ran", showTitle: true, pstyle: "bars" }),
          w("paidresults", 48, 736, 698, 200, { title: "Results by objective", showTitle: true })]),
        page("Campaigns", [H("Campaign performance"), w("paidtable", 48, 146, 698, 420, { title: "Campaigns", showTitle: true, limit: 12 }),
          w("paidtable", 48, 584, 698, 420, { title: "Ad sets", showTitle: true, plevel: "adset", limit: 12 })]),
        page("Ad previews", [H("Ad previews"), w("paidpreview", 48, 146, 698, 880, { showTitle: false, count: 2 })]),
        page("Creatives", [H("Top ads"), w("paidtopads", 48, 146, 698, 400, { title: "Highest spend", showTitle: true, limit: 3 }),
          w("paidtopads", 48, 566, 698, 400, { title: "Most link clicks", showTitle: true, limit: 3, psort: "link_clicks" }),
          t("text", 48, 990, 698, 60, "Creative learnings and next month's plan.", { color: "#5B5675" })])
      ]
    }),
    paid_campaign: () => ({
      period: { preset: "last_30" }, pages: [
        cover("Campaign Performance", "Paid campaigns · {{reporting_period}}"),
        page("Results", [H("Campaign results · {{reporting_period}}"), ...kpis(146, ["spend", "reach", "link_clicks", "cpm"]),
          w("paidtable", 48, 282, 698, 380, { title: "Campaigns", showTitle: true, limit: 10 }),
          w("paidtrend", 48, 680, 698, 260, { title: "Link clicks per day", showTitle: true, pmetric: "link_clicks", pchart: "line" })]),
        page("Ads", [H("Ads"), w("paidtable", 48, 146, 698, 480, { title: "All ads", showTitle: true, plevel: "ad", limit: 15 }), w("paidtopads", 48, 646, 698, 380, { title: "Top ads", showTitle: true, limit: 3 })])
      ]
    }),
    paid_onepage: () => ({
      period: { preset: "last_7" }, pages: [
        page("Paid snapshot", [H("Paid ads snapshot · {{reporting_period}}"), ...kpis(146, ["spend", "reach", "ctr", "cpc"]),
          w("paidtrend", 48, 282, 430, 260, { title: "Amount spent per day", showTitle: true }), w("paidplace", 492, 282, 254, 260, { title: "Placements", showTitle: true, pstyle: "bars" }),
          w("paidtable", 48, 560, 698, 300, { title: "Campaigns", showTitle: true, limit: 6 }),
          t("text", 48, 880, 698, 100, "Notes for the client.", { color: "#5B5675" })])
      ]
    })
  };
}
const PAID_TEMPLATE_LIST = [["paid_monthly", "Monthly Paid Media Report", "Cover, summary with spend and placements, campaigns, ad sets and top ads."],
  ["paid_campaign", "Paid Campaign Report", "Campaign results, daily link clicks, every ad and the best creatives."],
  ["paid_onepage", "Paid Ads Snapshot", "One page: key numbers, daily spend, placements and campaigns."]];
