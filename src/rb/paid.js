/* ===== Paid ads widgets: Meta ad results (read-only Marketing API), shared with the Paid ads page and report decks ===== */
const PAID_WIDGETS = {
  paidkpi: { label: "Paid KPI card", ic: "kpi", w: 200, h: 118, cfg: { pmetric: "spend", label: "" } },
  paidsummary: { label: "Paid summary", ic: "table", w: 698, h: 210, cfg: { pmetrics: ["spend", "reach", "impressions", "link_clicks", "ctr", "cpc", "cpm", "freq"], cols: 4 } },
  paidtrend: { label: "Paid per day", ic: "bar", w: 460, h: 260, cfg: { pmetric: "spend", pchart: "bar" } },
  paidplace: { label: "Ad placements", ic: "donut", w: 340, h: 260, cfg: { pmetric: "impressions", pstyle: "donut" } },
  paidtable: { label: "Campaign table", ic: "table", w: 698, h: 330, cfg: { plevel: "campaign", psort: "spend", pdir: "desc", limit: 10, q: "", objs: [], camps: [], adsets: [], cols: ["results", "cost_per_result", "spend", "reach", "impressions", "engagements", "link_clicks", "ctr", "cpm"], colw: {}, total: true } },
  paidgeo: { label: "Country / region split", ic: "geo", w: 698, h: 360, cfg: { dim: "country", gmetric: "spend", gstyle: "both", plevel: "campaign", limit: 10, q: "", objs: [], camps: [], adsets: [] } },
  paidtopads: { label: "Top ads", ic: "posts", w: 698, h: 330, cfg: { psort: "spend", limit: 3 } },
  paidpreview: { label: "Ad preview", ic: "image", w: 698, h: 560, cfg: { adid: "", psort: "spend", count: 2, offset: 0, showText: true, showStats: true } },
  paidresults: { label: "Results by objective", ic: "table", w: 698, h: 200, cfg: {} },
  paidviews: { label: "Views: organic vs ads", ic: "area", w: 698, h: 380, cfg: { vplat: "instagram" } }
};
Object.assign(WIDGETS, PAID_WIDGETS);
const PAID_GROUP = ["Paid ads", Object.keys(PAID_WIDGETS)];
const PAID_METRICS = PAID_K.map(([k, l]) => [k, l]);
const PAID_DAILY = [["spend", "Amount spent"], ["impressions", "Impressions"], ["reach", "Reach"], ["link_clicks", "Link clicks"]];
const PAID_SORT = ADS_COLS.map(([c, l]) => [c, c === "name" ? "Name" : l]);
const PAID_TCOLS = ADS_COLS.filter(([c]) => c !== "name");
/* rows after a widget's search and filters, sorted (same rules as the Paid ads page) */
function paidRowsOf(D, c, kind) {
  let rows = D.rows || [];
  const q = String(c.q || "").trim().toLowerCase();
  if (q) rows = rows.filter(r => [r.name, r.campaign, r.adset].some(x => String(x || "").toLowerCase().includes(q)));
  if ((c.objs || []).length) { const s = new Set(c.objs); rows = rows.filter(r => s.has(r.objective)); }
  if ((c.camps || []).length) { const s = new Set(c.camps); rows = rows.filter(r => s.has(r.campaign_id || r.id)); }
  if ((c.adsets || []).length && D.level === "ad") { const s = new Set(c.adsets); rows = rows.filter(r => s.has(r.adset_id)); }
  const k = c.psort || "spend", dir = c.pdir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => { const x = a[k], y = b[k]; if (typeof x === "string" || typeof y === "string") return dir * String(x || "").localeCompare(String(y || "")); return dir * ((x ?? -1) - (y ?? -1)); });
}
const paidFiltered = c => (c.objs || []).length + (c.camps || []).length + (c.adsets || []).length + (String(c.q || "").trim() ? 1 : 0);
const isPaidW = k => !!PAID_WIDGETS[k];
const paidLevel = (k, c) => k === "paidtopads" || k === "paidpreview" ? "ad" : k === "paidtable" || k === "paidgeo" ? (c.plevel || "campaign") : "campaign";
const isPaidDoc = doc => doc && doc.type === "paid";

let PAID_RR = null;
function paidRerender() {
  clearTimeout(PAID_RR);
  PAID_RR = setTimeout(() => {
    if (!ST || current() !== "builder") return;
    if (ST.step === 3 && $q("#rb-prev")) renderPreview($q("#rb-prev"));
    else if ($q("#rb-stage-host")) { renderStage(); renderNavSoon(); const e = selEls()[0]; if (e && e.type === "widget" && isPaidW(e.props.kind) && !$q("#rb-right").contains(document.activeElement)) renderRight(); }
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
const GEO_REQ = {};
function paidGeoFetch(b, a, z, lv, dim) {
  const k = [b.id, a, z, lv, dim].join("|");
  if (ADS_GEO.data[k]) return Promise.resolve(ADS_GEO.data[k]);
  return GEO_REQ[k] || (GEO_REQ[k] = smaApi(`/brands/${b.id}/ads/geo?since=${a}&until=${z}&level=${lv}&dim=${dim}`).then(j => { ADS_GEO.data[k] = j; return j; })
    .catch(e => { ADS_GEO.err[k] = e.message; return null; }).finally(() => { delete GEO_REQ[k]; }));
}
async function paidEnsure(doc) {
  const jobs = [];
  doc.pages.forEach(p => p.elements.forEach(e => {
    if (e.type !== "widget" || !isPaidW(e.props.kind)) return;
    const c = e.props.cfg, b = brandOf(doc, c);
    if (!b || !b.meta || !b.meta.can_read_ads) return;
    const P = rbPeriod(doc, c.period);
    jobs.push(paidFetch(b, P.from, P.to, paidLevel(e.props.kind, c)));
    if (e.props.kind === "paidgeo") jobs.push(paidGeoFetch(b, P.from, P.to, paidLevel("paidgeo", c), c.dim || "country"));
    if (e.props.kind === "paidkpi" || e.props.kind === "paidsummary" || e.props.kind === "paidviews") { const Q = prevP(doc, P); if (Q) jobs.push(paidFetch(b, Q.from, Q.to, "campaign")); }
  }));
  await Promise.all(jobs);
}
const paidChgHTML = ch => ch == null ? "" : `<span class="rbw-chg ${ch >= 0 ? "up" : "down"}">${ch >= 0 ? "↑" : "↓"} ${ch >= 0 ? "+" : ""}${(ch * 100).toFixed(1)}%</span>`;
const paidLabel = k => (PAID_K.find(x => x[0] === k) || [k, k])[1];
const paidImg = (b, r) => r.full_name ? thumbUrl(b.id, r.full_name) : r.thumb_name ? thumbUrl(b.id, r.thumb_name) : "";

function paidViewsBody(doc, c, w, h) {
  const b = brandOf(doc, c); if (!b) return `<div class="rbc-empty">Choose a brand for this report</div>`;
  const P = rbPeriod(doc, c.period), Q = prevP(doc, P), plat = c.vplat === "facebook" ? "facebook" : "instagram";
  if (b.meta && b.meta.can_read_ads) {
    const miss = [[P.from, P.to], Q ? [Q.from, Q.to] : null].filter(r => r && !ADS.data[paidKey(b.id, r[0], r[1], "campaign")] && !ADS.err[paidKey(b.id, r[0], r[1], "campaign")]);
    if (miss.length) { Promise.all(miss.map(r => paidFetch(b, r[0], r[1], "campaign"))).then(paidRerender); return `<div class="rbc-empty"><span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>Loading…</div>`; }
  }
  const V = viewsSplit(b, { ...P, prevDays: Q ? Q.allDays : [] }, plat);
  if (!V) return `<div class="rbc-empty">No ${plat === "facebook" ? "Facebook" : "Instagram"} views for this period (connect and sync Facebook & Instagram)</div>`;
  if (!V.cur.hasAds) return `<div class="rbc-empty">${plat === "facebook" ? "Meta didn't return an organic / ads split for this Page and no ad account is connected" : "Instagram's split needs the brand's ad accounts: reconnect Facebook & Instagram with ads access and choose them on Paid ads"}</div>`;
  const c0 = V.cur, p0 = V.prev || {}, col = plat === "facebook" ? "#1877F2" : "#D62976";
  const chg = (a, z) => paidChgHTML(vsChg(a, z));
  const card = (l, v, z, sub) => `<div class="rbw-pcard" style="--a:${col}"><i>${l}</i><b>${v == null ? "–" : compact(v)}</b>${chg(v, z)}${sub || ""}</div>`;
  const side = 150, kh = 86, ch = Math.max(80, h - kh - 10);
  return `<div style="display:flex;flex-direction:column;gap:10px;height:100%">
    <div ${gridFit(w, kh, 4, 4, [V.followers, c0.T, c0.reach, c0.inter].map(v => v == null ? "–" : compact(v)))}height:${kh}px">${card((plat === "facebook" ? "Facebook" : "Instagram") + " followers", V.followers, null)}${card("Views", c0.T, p0.T)}${card("Reach", c0.reach, p0.reach)}${card("Content interactions", c0.inter, p0.inter)}</div>
    <div style="display:flex;gap:12px;min-height:0;flex:1">
      <div style="flex:1;min-width:0">${svgLine({ w: w - side - 12, h: ch, labels: V.days.map(x => fmtD(x)), series: [{ name: "Views", values: c0.tot, color: "#3F6E73" }, { name: "From organic", values: c0.org, color: "#7AA7D9" }, { name: "From ads", values: c0.ads, color: "#B9D3EC" }] })}</div>
      <div style="width:${side}px;flex:none;display:flex;flex-direction:column;justify-content:center;gap:10px;font-size:11px">
        <b style="font-size:12.5px">Views breakdown</b>${[["Total", c0.T, p0.T], ["From organic", c0.O, p0.O], ["From ads", c0.A, p0.A]].map(([l, v, z]) => `<div><div style="color:#6b6585;font-weight:700">${l}</div><div style="font-size:17px;font-weight:800">${v == null ? "–" : fmtInt(Math.round(v))}</div>${chg(v, z)}</div>`).join("")}
        ${V.est ? `<div class="rbw-sub" style="white-space:normal">${plat === "instagram" ? "From ads = Instagram ad impressions of the brand's ad accounts; organic = the rest." : "From ads = Facebook ad impressions of the brand's ad accounts."}</div>` : ""}</div></div></div>`;
}
function paidBody(el, doc, c, w, h) {
  const k = el.props.kind;
  if (k === "paidviews") return paidViewsBody(doc, c, w, h);
  const st = paidState(doc, c, k);
  if (!st.S) return `<div class="rbc-empty">${st.loading ? `<span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>` : ""}${esc(st.msg)}</div>`;
  const { S, D, b, P } = st;
  if (k === "paidkpi") {
    const m = c.pmetric || "spend", Sp = paidPrevSum(doc, c, P), ch = paidChg(S, Sp, m);
    const fit = kpiFit(w, h, paidFmt(S, m, true));
    return `<div class="rbw-kpi fit" ${fit.box}><div class="rbw-kl">${esc(c.label || paidLabel(m))}</div><div class="rbw-kv" style="${fit.kv}color:${doc.theme.ink}">${paidFmt(S, m, true)}</div>${paidChgHTML(ch)}${Sp && Sp[m] != null ? `<div class="rbw-kp">vs ${paidFmt(Sp, m, true)} previous ${doc.compare === "year" ? "year" : "period"}</div>` : ""}</div>`;
  }
  if (k === "paidsummary") {
    const ms = (c.pmetrics || []).filter(m => PAID_K.some(x => x[0] === m)), Sp = paidPrevSum(doc, c, P);
    if (!ms.length) return `<div class="rbc-empty">Tick at least one metric</div>`;
    return `<div ${gridFit(w, h, ms.length, clamp(+c.cols || 4, 1, 6), ms.map(m => paidFmt(S, m, true)))}">${ms.map(m => { const d = PAID_K.find(x => x[0] === m); return `<div class="rbw-pcard" style="--a:#${d[2]}"><i>${esc(d[1])}</i><b>${paidFmt(S, m, true)}</b>${paidChgHTML(paidChg(S, Sp, m))}</div>`; }).join("")}</div>`;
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
    const all = paidRowsOf(D, c, k);
    const ads = c.adid ? all.filter(r => r.id === c.adid) : all.slice(Math.max(0, +c.offset || 0), Math.max(0, +c.offset || 0) + clamp(+c.count || 1, 1, 4));
    if (!ads.length) return `<div class="rbc-empty">${c.adid ? "That ad had no delivery in this period" : "No ads with delivery in this period"}</div>`;
    return `<div class="rbw-adprev" style="--n:${ads.length}">${ads.map(r => { const im = paidImg(b, r); return `<div class="rbw-adp">
      <div class="rbw-adimg">${im ? `<img src="${esc(im)}" alt="${esc(r.name || "")}" crossorigin="anonymous">` : `<span>No preview available</span>`}${r.format === "video" ? `<i class="rbw-adplay">▶</i>` : ""}</div>
      ${c.showText !== false ? `<div class="rbw-adtx"><b>${esc(r.title || r.name || "")}</b>${r.body ? `<p>${esc(r.body)}</p>` : ""}</div>` : ""}
      ${c.showStats !== false ? `<div class="rbw-ps"><span><b>${adsMoney(r.spend, r.currency, true)}</b> spent</span><span><b>${compact(r.reach || 0)}</b> reach</span><span><b>${r.ctr == null ? "–" : r.ctr.toFixed(2) + "%"}</b> CTR</span>${r.result_type && r.result_type !== "Reach" ? `<span><b>${r.results == null ? "–" : compact(r.results)}</b> ${esc(r.result_type.toLowerCase())}</span>` : ""}</div>` : ""}</div>`; }).join("")}</div>`;
  }
  if (k === "paidgeo") return paidGeoBody(doc, c, b, D, P, w, h, el);
  const allRows = paidRowsOf(D, c, k), rows = allRows.slice(0, clamp(+c.limit || 10, 1, 60));
  if (!rows.length) return `<div class="rbc-empty">No ${k === "paidtopads" ? "ads" : { campaign: "campaigns", adset: "ad sets", ad: "ads" }[D.level]} ${paidFiltered(c) ? "match this widget's filters" : "with delivery in this period"}</div>`;
  const multi = S.A.length > 1, acct = r => multi ? `<div class="rbw-sub">${esc((S.A.find(a => a.id === r.account) || {}).name || "")}</div>` : "";
  if (k === "paidtable") {
    const lvN = { campaign: "Campaign", adset: "Ad set", ad: "Ad" }[D.level];
    const cols = [["name", lvN, ""], ...PAID_TCOLS.filter(([cc]) => (c.cols || WIDGETS.paidtable.cfg.cols).includes(cc)).map(([cc, l, cl]) => [cc, l, cl])];
    const W = c.colw || {}, t = adsTotal(allRows);
    const cell = (r, cc, tot) => { const v = r[cc]; switch (cc) {
      case "name": return tot ? `<b>Total</b> · ${allRows.length} ${lvN.toLowerCase()}${allRows.length === 1 ? "" : "s"}${allRows.length > rows.length ? ` <span class="rbw-sub" style="display:inline">(${rows.length} shown)</span>` : ""}`
        : `${esc(r.name || "")}${D.level !== "campaign" && r.campaign && (c.camps || []).length !== 1 ? `<div class="rbw-sub">${esc(r.campaign)}${D.level === "ad" && r.adset ? " › " + esc(r.adset) : ""}</div>` : D.level === "ad" && r.adset ? `<div class="rbw-sub">${esc(r.adset)}</div>` : ""}${multi && !tot ? acct(r) : ""}`;
      case "objective": return tot ? "" : esc(v || "–");
      case "results": return v == null ? (tot && r.result_type ? `<span class="rbw-sub">${esc(r.result_type)}</span>` : "–") : `${fmtInt(Math.round(v))}<div class="rbw-sub">${esc(r.result_type || "")}</div>`;
      case "cost_per_result": case "spend": case "cpc": case "cpm": return adsMoney(v, r.currency);
      case "frequency": return v == null ? "–" : (+v).toFixed(2); case "ctr": return v == null ? "–" : (+v).toFixed(2) + "%";
      default: return v == null ? "–" : compact(v); } };
    const hasW = Object.keys(W).length;
    return `<table class="rbw-tbl rbw-ptbl" ${hasW ? `style="table-layout:fixed"` : ""}>${hasW ? `<colgroup>${cols.map(([cc]) => `<col style="${W[cc] ? `width:${W[cc]}px` : ""}">`).join("")}</colgroup>` : ""}
      <thead><tr>${cols.map(([cc, l]) => `<th data-pcol="${cc}">${esc(l)}${c.psort === cc ? (c.pdir === "asc" ? " ↑" : " ↓") : ""}<span class="rbw-grip" data-pgrip="${cc}"></span></th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr>${cols.map(([cc]) => `<td class="${cc === "name" ? "t" : ""}">${cell(r, cc)}</td>`).join("")}</tr>`).join("")}</tbody>
      ${c.total !== false ? `<tfoot><tr>${cols.map(([cc]) => `<td class="${cc === "name" ? "t" : ""}">${cell(t, cc, true)}</td>`).join("")}</tr></tfoot>` : ""}</table>`;
  }
  /* top ads */
  const n = rows.length, wide = w / n > 150 && n <= 4;
  return `<div class="rbw-posts ${wide ? "cols" : "rows"}" style="--n:${n}">${rows.map(r => { const im = paidImg(b, r); return `<div class="rbw-post">${im ? `<img src="${esc(im)}" alt="" crossorigin="anonymous" style="object-fit:contain;background:#F4F2FB">` : `<div class="rbw-noimg">AD</div>`}
    <div class="rbw-pb"><div class="rbw-pm"><span class="rbw-chip" style="background:${doc.theme.accent}">AD</span>${esc(r.objective || "")}</div>
    <div class="rbw-pt"><b>${esc((r.name || "").slice(0, 90))}</b>${r.campaign ? ` · ${esc(r.campaign.slice(0, 80))}` : ""}</div>
    <div class="rbw-ps"><span><b>${adsMoney(r.spend, r.currency, true)}</b> spent</span><span><b>${compact(r.reach || 0)}</b> reach</span>${r.result_type && r.result_type !== "Reach" ? `<span><b>${r.results == null ? "–" : compact(r.results)}</b> ${esc(r.result_type.toLowerCase())}</span>` : ""}</div></div></div>`; }).join("")}</div>`;
}
function paidGeoBody(doc, c, b, D, P, w, h, el) {
  const dim = c.dim || "country", lv = D.level, k = [b.id, P.from, P.to, lv, dim].join("|");
  if (ADS_GEO.err[k]) return `<div class="rbc-empty">${esc(ADS_GEO.err[k])}</div>`;
  const G = ADS_GEO.data[k];
  if (!G) { paidGeoFetch(b, P.from, P.to, lv, dim).then(paidRerender); return `<div class="rbc-empty"><span class="rb-spin" style="width:14px;height:14px;margin-right:6px"></span>Loading the ${dim} split…</div>`; }
  const rows = paidRowsOf(D, c, "paidgeo"), ag = adsGeoAgg(G, rows.map(r => r.id)), curs = [...new Set(rows.map(r => r.currency))], cur = curs.length === 1 ? curs[0] : "";
  const types = new Set(); ag.forEach(o => o.types.forEach(t => types.add(t)));
  const m = c.gmetric || "spend", resOK = types.size === 1;
  if (m === "results" && !resOK) return `<div class="rbc-empty">${types.size ? "These rows mix result types: filter the widget to one objective" : "No results for this selection"}</div>`;
  if (m === "spend" && !cur) return `<div class="rbc-empty">The selected rows use different currencies</div>`;
  const val = o => m === "results" ? o.results : o[m];
  const list = ag.filter(o => val(o) > 0).sort((x, y) => val(y) - val(x)), top = list.slice(0, clamp(+c.limit || 10, 1, 40)), tot = list.reduce((a, o) => a + val(o), 0) || 1;
  if (!list.length) return `<div class="rbc-empty">No ${dim} data for this selection</div>`;
  const name = o => dim === "country" ? countryName(o.key) : o.key, mLabel = m === "results" ? [...types][0] : (ADS_GEO_M.find(x => x[0] === m) || [m, m])[1];
  const style = c.gstyle || "both";
  const table = `<table class="rbw-tbl rbw-ptbl"><thead><tr><th>${dim === "country" ? "Country" : "Region"}</th><th>${esc(mLabel)}</th><th>Share</th>${m !== "spend" && cur ? "<th>Spent</th>" : ""}${m !== "impressions" ? "<th>Impr.</th>" : ""}${m !== "link_clicks" ? "<th>Link clicks</th>" : ""}</tr></thead>
    <tbody>${top.map(o => `<tr><td class="t">${esc(name(o))}</td><td>${m === "spend" ? adsMoney(o.spend, cur, true) : compact(Math.round(val(o)))}</td><td>${(val(o) / tot * 100).toFixed(1)}%</td>${m !== "spend" && cur ? `<td>${adsMoney(o.spend, cur, true)}</td>` : ""}${m !== "impressions" ? `<td>${compact(o.impressions)}</td>` : ""}${m !== "link_clicks" ? `<td>${compact(o.link_clicks)}</td>` : ""}</tr>`).join("")}</tbody></table>`;
  const bh = style === "both" ? Math.max(90, Math.min(h * .5, 24 * top.length + 30)) : h;
  const chart = svgBars({ w, h: bh, labels: top.map(name), series: [{ name: mLabel, values: top.map(o => Math.round(val(o) * 100) / 100), color: doc.theme.accent }], horizontal: true, values: true, legend: false });
  return style === "table" ? table : style === "bars" ? chart : chart + `<div style="margin-top:8px">${table}</div>`;
}
function paidFields(k) {
  const per = ["period"], brand = ["brand"];
  return ({
    paidkpi: [...brand, "pmetric", ...per, "label"], paidsummary: [...brand, "pmetrics", "pcols", ...per],
    paidtrend: [...brand, "pdaily", "pchart", ...per], paidplace: [...brand, "pplace", "pstyle", ...per],
    paidtable: [...brand, "plevel", "pq", "pobjs", "pcamps", "padsets", "psort", "pdir", "limit", "ptcols", "ptotal", "pcolw0", ...per], paidtopads: [...brand, "pq", "pobjs", "pcamps", "psort", "pdir", "limit", ...per], paidresults: [...brand, ...per],
    paidpreview: [...brand, "padid", "pq", "pobjs", "pcamps", "psort", "pdir", "pcount", "poffset", "ptext", "pstats", ...per],
    paidviews: [...brand, "vplat", ...per],
    paidgeo: [...brand, "pdim", "pgm", "pgstyle", "plevel", "pq", "pobjs", "pcamps", "padsets", "limit", ...per]
  })[k] || brand;
}
function paidFieldHTML(c, ck, k) {
  const st = k && isPaidW(k) ? paidState(ST.doc, c, k) : {}, D = st.D;
  const chk = (act, list, sel, empty) => `<div class="rb-chks" style="max-height:170px;overflow:auto">${list.length ? list.map(([v, l]) => `<label class="rb-chk" title="${esc(l)}"><input type="checkbox" data-act="${act}" value="${esc(v)}" ${(sel || []).includes(v) ? "checked" : ""}> ${esc(l)}</label>`).join("") : `<span class="rb-note">${empty}</span>`}</div>`;
  const camps = D ? adsCampList(D) : [], adsets = D && D.level === "ad" ? [...new Map(D.rows.filter(r => r.adset_id && (!(c.camps || []).length || c.camps.includes(r.campaign_id))).map(r => [r.adset_id, r.adset || r.adset_id]))] : [];
  const objs = D ? [...new Set(D.rows.map(r => r.objective).filter(Boolean))].sort().map(o => [o, o]) : [];
  const none = D ? "None in this period" : esc(st.msg || "Loading…");
  return {
    pq: F("Search", inTxt(ck("q"), c.q, "Name contains…"), "Only rows whose name (or campaign / ad set name) contains this."),
    pobjs: `<div class="rb-f"><span>Objectives${(c.objs || []).length ? ` (${c.objs.length})` : ""}</span>${chk("pobj", objs, c.objs, none)}</div>`,
    pcamps: `<div class="rb-f"><span>Campaigns${(c.camps || []).length ? ` (${c.camps.length})` : ""}</span>${chk("pcamp", camps, c.camps, none)}<em>Nothing ticked = all. ${k === "paidtable" ? "With Rows set to Ad sets or Ads this shows the ad sets / ads of the ticked campaigns." : ""}</em></div>`,
    padsets: (c.plevel || "campaign") === "ad" ? `<div class="rb-f"><span>Ad sets${(c.adsets || []).length ? ` (${c.adsets.length})` : ""}</span>${chk("padset", adsets, c.adsets, none)}</div>` : "",
    pdir: F("Order", inSel(ck("pdir"), [["desc", "Highest first (Z–A)"], ["asc", "Lowest first (A–Z)"]], c.pdir || "desc")),
    ptcols: `<div class="rb-f"><span>Columns</span>${chk("pcol", PAID_TCOLS.map(([v, l]) => [v, l]), c.cols || WIDGETS.paidtable.cfg.cols, "")}</div>`,
    ptotal: inChk(ck("total"), c.total !== false, "Total row (adds up the filtered rows)"),
    pcolw0: `<div class="rb-f"><span>Column widths</span><button type="button" class="btn" data-act="pcolw0" ${Object.keys(c.colw || {}).length ? "" : "disabled"}>Reset widths</button><em>Drag the right edge of a heading on the page to resize a column.</em></div>`,
    vplat: F("Platform", inSel(ck("vplat"), [["instagram", "Instagram"], ["facebook", "Facebook"]], c.vplat), "Facebook uses Meta's own organic / ads split; Instagram's \"from ads\" is the ad impressions on Instagram from the brand's ad accounts."),
    pdim: F("Split by", inSel(ck("dim"), [["country", "Country"], ["region", "Region (state / province)"]], c.dim)),
    pgm: F("Metric", inSel(ck("gmetric"), ADS_GEO_M, c.gmetric)),
    pgstyle: F("Show as", inSel(ck("gstyle"), [["both", "Bars and table"], ["bars", "Bars"], ["table", "Table"]], c.gstyle)),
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
        page("Organic vs ads views", [H("Views: organic vs ads"), w("paidviews", 48, 146, 698, 400, { title: "Instagram", showTitle: true, vplat: "instagram" }),
          w("paidviews", 48, 566, 698, 400, { title: "Facebook", showTitle: true, vplat: "facebook" })]),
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
/* drag a Campaign table heading's right edge on the page to set that column's width (saved in the widget) */
if (!window.__rbPaidGrip) {
  window.__rbPaidGrip = true;
  document.addEventListener("pointerdown", ev => {
    const g = ev.target.closest && ev.target.closest(".rbw-grip");
    if (!g || !g.closest("#rb-stage-host .m-edit") || !ST || !ST.doc) return;
    const host = g.closest("[data-id]"), e = host && curPage().elements.find(x => x.id === host.dataset.id);
    if (!e || e.locked) return;
    ev.preventDefault(); ev.stopPropagation();
    const th = g.parentElement, tbl = th.closest("table"), z = ST.zoom || 1, x0 = ev.clientX, col = g.dataset.pgrip;
    const ths = [...th.parentElement.children], cur = {};
    ths.forEach(t => cur[t.dataset.pcol] = Math.round(t.getBoundingClientRect().width / z));
    tbl.style.tableLayout = "fixed"; ths.forEach(t => t.style.width = cur[t.dataset.pcol] + "px");
    const w0 = cur[col]; let w = w0;
    const move = m => { w = Math.max(36, Math.round(w0 + (m.clientX - x0) / z)); th.style.width = w + "px"; };
    const up = () => { document.removeEventListener("pointermove", move, true); document.removeEventListener("pointerup", up, true);
      e.props.cfg.colw = Object.assign(cur, { [col]: w }); commit("columns"); renderStage(); renderRight(); };
    document.addEventListener("pointermove", move, true); document.addEventListener("pointerup", up, true);
  }, true);
}
