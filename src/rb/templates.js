/* ===== Predefined templates (built from the same elements, so they fill with each brand's data) ===== */
function T(doc) {
  const A = doc.theme.accent;
  const w = (kind, x, y, ww, hh, cfg, extra) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.props.cfg, cfg || {}); if (extra) Object.assign(e, extra); return e; };
  const t = (kind, x, y, ww, hh, html, p) => { const e = makeEl(kind, doc, [x, y]); e.w = ww; e.h = hh; e.props.html = html; Object.assign(e.props, p || {}); return e; };
  const box = (x, y, ww, hh, st) => { const e = makeEl("container", doc, [x, y]); e.w = ww; e.h = hh; Object.assign(e.style, st || {}); return e; };
  const img = (x, y, ww, hh, src, p) => { const e = makeEl("image", doc, [x, y]); e.w = ww; e.h = hh; e.props.src = src; Object.assign(e.props, p || {}); e.style.radius = 0; return e; };
  const page = (name, els, opt) => Object.assign(newPage(name), { elements: els }, opt || {});
  const b = SMA.brands.find(x => x.id === doc.brand);
  const logo = b && b.logo ? logoUrl(b) : "";
  const cover = (title, sub) => page("Cover", [
    box(0, 0, 794, 1123, { bg: "#17123A", radius: 0, borderW: 0 }),
    box(0, 0, 794, 560, { bg: A, radius: 0, borderW: 0 }),
    box(540, 380, 340, 340, { bg: "#FFFFFF", radius: 999, borderW: 0 }),
    ...(logo ? [img(578, 470, 200, 160, logo, { fit: "contain" })] : [t("heading", 566, 500, 212, 100, "{{brand_name}}", { color: "#17123A", align: "center", size: 24, valign: "middle", lh: 1.15 })]),
    t("text", 64, 150, 480, 30, "{{agency_name}} · {{client_name}}", { color: "#E9E3FF", size: 15, weight: 600 }),
    t("heading", 64, 196, 460, 170, title, { color: "#FFFFFF", size: 38, lh: 1.12 }),
    t("subheading", 64, 380, 460, 36, sub || "{{reporting_period}}", { color: "#FFFFFF", size: 22, weight: 500 }),
    t("text", 64, 1020, 500, 28, "Prepared on {{generated_date}}", { color: "#A9A3C9", size: 13 })
  ], { header: "hide", footer: "hide", bg: "#17123A" });
  const H = (txt, y) => t("heading", 48, y || 92, 698, 44, txt, { size: 26 });
  /* X page for brands that collect X (Settings › Apify integration): the brand's own posts only */
  const xOn = !!(b && ((((b.extra || {}).config || {}).apify || {}).x || ((((SMA.extra[b.id] || {}).x || {}).posts) || []).length));
  /* X in sections: total followers, posts, engagement, engagement rate, views per day, top posts */
  const xPage = title => xOn ? [page("X", [H(title || "X performance"),
    ...[["followers", "Total followers"], ["posts", "Posts"], ["engagement", "Engagement"], ["er", "Engagement rate"]].map(([k, l], i) => w("xstats", 48 + i * 178, 146, 164, 150, { xshow: k, title: l, showTitle: false })),
    w("xstats", 48, 312, 698, 260, { xshow: "views", title: "Views per day", showTitle: true }),
    w("xstats", 48, 588, 698, 330, { xshow: "top", title: "Top posts", showTitle: true, limit: 6 })])] : [];
  /* Brand pages: how each connected page looks now (two per page) */
  const pgNets = b ? PAGE_NETS.map(x => x[0]).filter(k => pageProfile(b, k) || pageNeeds(b, k)) : [];
  const pagesPage = title => { const out = []; for (let i = 0; i < pgNets.length; i += 2) out.push(page(pgNets.length > 2 ? `Brand pages ${i / 2 + 1}` : "Brand pages",
    [H(title + (pgNets.length > 2 ? ` (${i / 2 + 1}/${Math.ceil(pgNets.length / 2)})` : "")), ...pgNets.slice(i, i + 2).map((k, j) => isLand(doc) ? w("pagecard", 48 + j * 356, 150, 342, 400, { net: k }) : w("pagecard", 48, 150 + j * 400, 698, 380, { net: k }))])); return out; };
  /* Follower growth: reporting month vs previous month (months: 4 for a quarter), one element per platform the brand has, two per page */
  const fNets = b ? FOLLOW_NETS.filter(([k]) => followerSources(b, k).some(S => S.now != null) || ((((SMA.extra[b.id] || {}).follow_manual || {})[k]) && Object.keys(SMA.extra[b.id].follow_manual[k]).length)) : [];
  const followPage = (title, months) => { const out = [];
    if (isLand(doc)) return fNets.map(([k, nl]) => page("Follower growth · " + nl, [H(title + " · " + nl), w("followcmp", 48, 150, 698, 390, { net: k, months: months || 2, showTitle: false })])); for (let i = 0; i < fNets.length; i += 2) out.push(page(fNets.length > 2 ? `Follower growth ${i / 2 + 1}` : "Follower growth",
    [H(title + (fNets.length > 2 ? ` (${i / 2 + 1}/${Math.ceil(fNets.length / 2)})` : "")), ...fNets.slice(i, i + 2).map(([k, nl], j) => w("followcmp", 48, 150 + j * 420, 698, 390, { net: k, months: months || 2, showTitle: true, title: nl + " · Growth percentage" }))])); return out; };
  /* Audience: one page per platform with audience data (Facebook, Instagram followers; YouTube viewers) */
  const aNets = b ? AUD_NETS.filter(([k]) => audienceOf(b, k, "9999-12").has || (k === "facebook" && b.meta && b.meta.page_connected) || (k === "instagram" && b.meta && b.meta.ig_id)) : [];
  const audPage = title => aNets.map(([k, nl]) => page("Audience · " + nl, [H(title + " · " + nl), w("audience", 48, 150, 698, isLand(doc) ? 430 : 620, { net: k, ashow: "all" })]));
  const kpis = (y, list, cfg) => list.map((m, i) => w("kpi", 48 + i * 178, y, 164, 118, { metric: m, ...(cfg || {}) }));
  return {
    monthly: () => ({
      period: { preset: "last_month" }, pages: [
        cover("{{report_title}}"),
        ...pagesPage("Our pages"),
        page("Executive summary", [H("Executive summary"),
          t("text", 48, 142, 698, 70, "{{brand_name}}'s social media performance for {{reporting_period}}. Summarise the highlights here: reach, engagement, audience growth and how people talked about the brand."),
          ...kpis(226, ["reach", "engagements", "engagement_rate", "followers_gained"]),
          w("line", 48, 364, 430, 290, { title: "Reach trend", metric: "reach", split: true }), w("sentiment", 492, 364, 254, 290, { title: "Sentiment" }),
          w("table", 48, 670, 698, 230, { title: "Platform-wise performance" }),
          t("text", 48, 918, 698, 80, "Key takeaways: add your commentary for the client here.", { color: "#5B5675" })]),
        page("Platforms", [H("Platform performance"), w("platcompare", 48, 146, 698, 270, { title: "Engagements by platform", metric: "engagements" }),
          w("area", 48, 430, 698, 270, { title: "Impressions / views per day", metric: "impressions", split: true }),
          w("donut", 48, 716, 340, 280, { title: "Reach share", metric: "reach" }), w("growth", 402, 716, 344, 280, { title: "Audience growth" })]),
        ...followPage("Follower growth"),
        ...audPage("Audience"),
        page("Content mix", [H("Content type mix"), w("contentmix", 48, 150, 340, 330, { title: "Content type mix", showTitle: true }), w("contentcmp", 402, 150, 344, 330, { title: "Video vs photo (avg)", showTitle: true })]),
        page("Top content", [H("Top performing posts"), w("topposts", 48, 146, 698, 380, { title: "Top posts by engagement", limit: 3 }),
          w("bar", 48, 542, 698, 270, { title: "Posts published per day", metric: "posts", mode: "daily", split: true })]),
        page("All posts", [H("All posts this month"), w("postlist", 48, 146, 698, 900, { showTitle: false, limit: 9, cols: 3 })]),
        ...xPage("X performance"),
        ...(b && b.meta && b.meta.can_read_ads ? [page("Paid performance", [H("Paid performance"), w("paidsummary", 48, 146, 698, 210, { showTitle: false }),
          w("paidtrend", 48, 372, 430, 270, { title: "Amount spent per day", showTitle: true }), w("paidplace", 492, 372, 254, 270, { title: "Where the ads ran", showTitle: true, pstyle: "bars" }),
          w("paidtable", 48, 658, 698, 330, { title: "Campaigns", showTitle: true, limit: 8 })])] : []),
        page("Listening", [H("Social listening"), ...kpis(146, ["mentions", "mention_reach", "positive", "net_sentiment"]),
          w("topmentions", 48, 282, 698, 360, { title: "Top mentions", limit: 4 }), w("hashtags", 48, 658, 340, 290, { title: "Top hashtags" }), w("geo", 402, 658, 344, 290, { title: "Where mentions came from" })])
      ]
    }),
    weekly: () => ({
      period: { preset: "last_7" }, pages: [
        page("Week at a glance", [H("Weekly performance · {{reporting_period}}"), ...kpis(146, ["reach", "impressions", "engagements", "followers_gained"]),
          w("line", 48, 282, 698, 300, { title: "Engagements per day", metric: "engagements", split: true }), w("table", 48, 598, 698, 220, { title: "By platform" }),
          t("text", 48, 836, 698, 120, "This week: note wins, issues and next week's plan.", { color: "#5B5675" })]),
        page("Content mix", [H("Content type mix this week"), w("contentmix", 48, 150, 340, 330, { title: "Content type mix", showTitle: true }), w("contentcmp", 402, 150, 344, 330, { title: "Video vs photo (avg)", showTitle: true })]),
        page("Content", [H("Top posts this week"), w("topposts", 48, 146, 698, 380, { title: "Top posts", limit: 3 }), w("sentiment", 48, 542, 340, 280), w("topmentions", 402, 542, 344, 400, { limit: 3 })]),
        ...xPage("X this week"),
        ...pagesPage("Our pages")
      ]
    }),
    campaign: () => ({
      period: { preset: "last_30" }, pages: [
        cover("Campaign performance report", "Campaign #YourHashtag · {{reporting_period}}"),
        page("Campaign results", [H("Campaign results"), t("text", 48, 142, 698, 48, "Results for posts containing the campaign hashtag. Change the hashtag in each widget's Campaign setting.", { color: "#5B5675" }),
          ...kpis(204, ["posts", "reach", "engagements", "engagement_rate"], { campaign: "#YourHashtag" }),
          w("topposts", 48, 340, 698, 380, { title: "Campaign posts", campaign: "#YourHashtag", limit: 3 }),
          w("platcompare", 48, 736, 698, 250, { title: "Engagements by platform", metric: "engagements" })])
      ]
    }),
    competitor: () => ({
      period: { preset: "last_month" }, pages: [
        cover("Competitor analysis"),
        page("Followers", [H("Competitor comparison"), w("competitor", 48, 146, 698, 400, { title: "Instagram followers", net: "ig" }), w("competitor", 48, 562, 698, 400, { title: "Facebook followers", net: "fb" })]),
        page("Share of voice", [H("Share of voice"), w("sov", 48, 146, 340, 330, { title: "Instagram audience share", net: "ig" }), w("sov", 402, 146, 344, 330, { title: "Share of mentions", basis: "mentions" }),
          w("competitor", 48, 492, 698, 400, { title: "YouTube subscribers", net: "yt" })])
      ]
    }),
    sentiment: () => ({
      period: { preset: "last_month" }, pages: [
        cover("Brand sentiment report"),
        page("Sentiment", [H("Brand sentiment"), ...kpis(146, ["mentions", "positive", "negative", "net_sentiment"]),
          w("sentiment", 48, 282, 340, 300, { title: "Sentiment split" }), w("line", 402, 282, 344, 300, { title: "Mentions per day", metric: "mentions", split: false }),
          w("topmentions", 48, 598, 340, 400, { title: "Most positive", tone: "pos", limit: 3 }), w("topmentions", 402, 598, 344, 400, { title: "Most negative", tone: "neg", limit: 3 })])
      ]
    }),
    listenfull: () => {
      const L = (sec, x, y, ww, hh, cfg) => w("lrsec", x, y, ww, hh, { lsec: sec, showTitle: false, lhead: true, ...(cfg || {}) });
      const srcs = ["X", "Instagram", "Facebook", "News/Blogs"];
      return { period: { preset: "last_30" }, pages: [
        cover("Social listening report"),
        page("Mentions & sentiment", [L("mentions", 48, 70, 698, 440), L("sentiment", 48, 525, 698, 470)]),
        page("Audience", [L("gender", 48, 70, 698, 225), L("countries", 48, 310, 698, 455), L("languages", 48, 780, 698, 270)]),
        page("Reach & age", [L("reach", 48, 70, 698, 500), L("age", 48, 590, 698, 420)]),
        page("Regions & topics", [L("regions", 48, 70, 698, 470), L("cloud", 48, 560, 698, 460)]),
        page("Top mentions", [L("topmentions", 48, 70, 698, 980)]),
        page("Top influencers", [L("influencers", 48, 70, 698, 640), L("accounts", 48, 740, 698, 230)]),
        page("Sources", [L("srcmentions", 48, 70, 698, 420), L("srcreach", 48, 520, 698, 420)]),
        page("Most active", [L("active", 48, 70, 698, 640)]),
        ...srcs.map(pl => page(pl, [L("inf", 48, 70, 698, 470, { lplat: pl }), L("act", 48, 570, 698, 470, { lplat: pl })]))
      ] };
    },
    listening: () => ({
      period: { preset: "last_30" }, pages: [
        cover("Social listening report"),
        page("Overview", [H("Listening overview"), ...kpis(146, ["mentions", "mention_reach", "positive", "net_sentiment"]),
          w("area", 48, 282, 698, 280, { title: "Mentions per day", metric: "mentions" }), w("hashtags", 48, 578, 340, 300, { title: "Top hashtags" }), w("geo", 402, 578, 344, 300, { title: "Countries" })]),
        page("Conversations", [H("Top conversations"), w("topmentions", 48, 146, 698, 520, { title: "Top mentions by reach", limit: 5 }), w("sov", 48, 682, 340, 300, { title: "Share of voice", basis: "mentions" }), w("sentiment", 402, 682, 344, 300)])
      ]
    }),
    quarterly: () => ({
      period: { preset: "last_quarter" }, pages: [
        cover("Quarterly marketing report"),
        ...pagesPage("Our pages"),
        page("Quarter summary", [H("Quarter at a glance"), ...kpis(146, ["reach", "engagements", "followers_gained", "posts"]),
          w("area", 48, 282, 698, 290, { title: "Reach over the quarter", metric: "reach", split: true }), w("table", 48, 588, 698, 230, { title: "Platform-wise performance" }),
          t("text", 48, 836, 698, 120, "Quarter highlights and plans for the next quarter.", { color: "#5B5675" })]),
        ...followPage("Follower growth over the quarter", 4),
        page("Content mix", [H("Content type mix over the quarter"), w("contentmix", 48, 150, 340, 330, { title: "Content type mix", showTitle: true }), w("contentcmp", 402, 150, 344, 330, { title: "Video vs photo (avg)", showTitle: true })]),
        ...audPage("Audience"),
        page("Content & audience", [H("Content and audience"), w("topposts", 48, 146, 698, 380, { title: "Best posts of the quarter", limit: 3 }), w("growth", 48, 542, 698, 280, { title: "Audience growth" })]),
        page("Market", [H("Sentiment and competitors"), w("sentiment", 48, 146, 340, 300), w("sov", 402, 146, 344, 300, { title: "Share of voice", net: "ig" }), w("competitor", 48, 462, 698, 420, { title: "Instagram followers vs competitors", net: "ig" })]),
        ...xPage("X over the quarter")
      ]
    })
  };
}
const TEMPLATE_LIST = [["monthly", "Monthly Social Media Report", "Cover, executive summary, platforms, top content and listening."],
  ["weekly", "Weekly Performance Report", "Week at a glance and the week's top content."],
  ["campaign", "Campaign Performance Report", "Results for one campaign hashtag across platforms."],
  ["competitor", "Competitor Analysis Report", "Followers vs competitors and share of voice."],
  ["sentiment", "Brand Sentiment Report", "Sentiment split, trend, and the most positive and negative mentions."],
  ["listening", "Social Listening Report", "Mentions, reach, hashtags, countries and top conversations."],
  ["listenfull", "Listening Report (detailed)", "Every section of Reports › Listening report: mentions, sentiment, audience, reach, topics, top mentions, influencers, sources and most active."],
  ["quarterly", "Quarterly Marketing Report", "Quarter summary, content, audience, sentiment and competitors."]];
function applyBuiltin(doc, key) {
  ST = ST || { doc, page: 0, sel: [] };
  const prev = ST.doc; ST.doc = doc; ST.page = 0;
  const paid = key.startsWith("paid_");
  const tpl = (paid ? paidTemplates(doc) : T(doc))[key]();
  ST.doc = prev;
  if (paid) doc.type = "paid";
  if (isLand(doc)) tpl.pages = landscapeFlow(doc, tpl.pages);
  doc.pages = tpl.pages; doc.period = tpl.period; doc.name = doc.name && doc.name !== "Untitled report" ? doc.name : (paid ? PAID_TEMPLATE_LIST : TEMPLATE_LIST).find(x => x[0] === key)[1];
  return doc;
}
/* ----- landscape: templates are drawn for A4 portrait; re-flow them onto landscape pages ----- */
const isLand = doc => (doc.page && doc.page.orientation) === "landscape";
function landscapeCover(pg, W, H) {
  pg.elements.forEach(e => {
    if (e.type === "container" && e.w >= 790 && e.h >= 1100) { e.x = 0; e.y = 0; e.w = W; e.h = H; return; }      // page background
    if (e.type === "container" && e.w >= 790 && e.h >= 500) { e.x = 0; e.y = 0; e.w = Math.round(W * .62); e.h = H; return; }   // accent panel
    if (e.x >= 520 && e.y >= 360) { e.x += Math.round(W * .62) - 170 - 540; e.y += Math.round(H / 2) - 170 - 380; return; }   // circle with the logo
    if (e.y >= 900) e.y = H - (1123 - e.y);                                              // "Prepared on" line
  });
  return pg;
}
function landscapeFlow(doc, pages) {
  const [W, H] = pageDims(doc, null), L = 48, f = (W - 2 * L) / 698;
  const bottom = H - ((doc.footer && doc.footer.enabled !== false) ? (doc.footer.height || 36) : 0) - 16;
  const out = [];
  pages.forEach(pg => {
    if (pg.header === "hide" && /cover/i.test(pg.name)) { out.push(landscapeCover(pg, W, H)); return; }
    const els = pg.elements.slice().sort((a, b) => a.y - b.y || a.x - b.x);
    const head = els[0] && els[0].type === "text" && els[0].y < 140 && els[0].w >= 600 ? els.shift() : null;
    const wide = e => { e.x = Math.round(L + (e.x - L) * f); e.w = Math.round(e.w * f); };
    if (head) wide(head);
    const rows = [];
    els.forEach(e => { const r = rows[rows.length - 1]; if (r && e.y < r.bot - 4) { r.els.push(e); r.bot = Math.max(r.bot, e.y + e.h); } else rows.push({ top: e.y, bot: e.y + e.h, els: [e] }); });
    const top0 = head ? head.y + head.h + 10 : 92;
    /* charts may get shorter (to 65%) so a page still fits on one landscape page; text, KPI cards and post lists keep their size */
    const fixedK = e => e.type !== "widget" || ["kpi", "paidkpi", "paidsummary", "postlist", "table", "paidtable", "paidresults", "topposts", "paidtopads", "paidpreview", "topmentions", "paidviews", "xstats", "pagecard", "followcmp", "followtbl", "audience"].includes(e.props.kind);
    rows.forEach((r, i) => r.gap = i ? Math.max(12, Math.min(24, r.top - rows[i - 1].bot)) : 0);
    const gaps = rows.reduce((a, r) => a + r.gap, 0);
    const fixedH = rows.filter(r => r.els.some(fixedK)).reduce((a, r) => a + r.bot - r.top, 0);
    const flexH = rows.filter(r => !r.els.some(fixedK)).reduce((a, r) => a + r.bot - r.top, 0);
    const avail = bottom - (rows.length ? Math.max(top0, rows[0].top) : top0);
    const kFit = flexH && fixedH + flexH + gaps > avail ? (avail - fixedH - gaps) / flexH : 1;
    if (kFit >= .65 && kFit < 1) rows.forEach(r => { if (r.els.some(fixedK)) return; const t = r.top; r.els.forEach(e => { e.y = Math.round(t + (e.y - t) * kFit); e.h = Math.round(e.h * kFit); }); r.bot = t + (r.bot - t) * kFit; });
    let cur = Object.assign(clone(pg), { elements: head ? [head] : [] }), y = rows.length ? Math.max(top0, rows[0].top) : top0, n = 1;
    out.push(cur);
    rows.forEach((r, i) => {
      const gap = r.gap;
      let h = r.bot - r.top;
      if (y + gap + h > bottom && cur.elements.length > (head ? 1 : 0)) {     // start a continuation page with the same heading
        n++; cur = Object.assign(clone(pg), { id: uid("p"), name: pg.name + " (" + n + ")", elements: [] });
        if (head) { const hh = clone(head); hh.id = uid(); cur.elements.push(hh); }
        out.push(cur); y = top0;
      } else y += gap;
      const room = bottom - y, k = h > room ? room / h : 1;                    // a row taller than a page is shrunk to fit
      r.els.forEach(e => {
        wide(e); e.y = Math.round(y + (e.y - r.top) * k); e.h = Math.round(e.h * k);
        if (e.type === "widget" && e.props.kind === "postlist") { e.y = y; e.h = Math.round(room); e.props.cfg.cols = 5; e.props.cfg.limit = 10; }
        cur.elements.push(e);
      });
      y += Math.round(h * k);
    });
  });
  return out;
}
