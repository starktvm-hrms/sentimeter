# Sentimeter: project rules

## X (Twitter)
- **Scrape both kinds of X data:**
  - the brand's own handle data: its tweets, followers and engagement, from Brand › Settings › Apify integration;
  - public data about the brand (listening): tweets that mention the handle, plus X keyword search when it's enabled on Sources & keys.
  - The brand's X handle from Settings is always included in listening automatically (`fetcher/fetch.py`, `brand_x_handles` / `src_social`).
- **The X analytics tab shows the brand's own handle only.** Analytics › Platform reports › X uses only tweets written by the brand's X handle.
  - Never mix in mentions, keyword-search results, other accounts' tweets or retweets.
  - The filter lives in `fetcher/sma_extra.py` (`scrape_map`: author must equal the handle, retweets dropped).
  - Changing the handle starts a fresh dataset.
  - Listening data (mentions, keyword search) belongs in the Listening & Sentiment views, not in the X analytics tab.

- One X actor setting (Sources & keys) serves listening and brand posts (`sma_extra.actor_for`). The default is kaitoeasyapi/twitter-x-data-tweet-scraper-pay-per-result-cheapest. Build its input only through `fetch.x_input` (X search syntax, at least 20 items per query); apidojo-style input is kept for compatible actors.
- X views (tab, deck slide, group report, builder element) share `xStats` in `src/app.template.html`.
- X is collected automatically every day (`sma_extra.daily_due`, failed runs retried every 3 h). Past months: `sync_scrape(..., frm, to)` / "Fetch month" (X only).

## Listening budget
- Listening has no fixed post limit per brand: each day collects as many posts as the Apify budget allows (`fetch.apify_budget`, `src_social`).
  - Daily spend = (each Apify account's monthly limit × (1 − reserve) − used) / days left in Apify's billing cycle, split evenly between the listening jobs on those keys.
  - The reserve ("Keep for brand data", `apify_reserve_pct`, default 25%) protects the brands' own data: own posts, the daily X run, follower counts.
  - Every run is capped in results and dollars. Always keep the Apify budget in mind when adding collection.
- Stored mentions are capped per brand (`max_mentions`, 20,000 newest per brand in `fetcher/config.json`; a post matching two brands counts for both, posts of no brand share one allowance).

- Reports › Listening report (`renderListenReport`): a printable A4 report of one alert, sections in the Awario "Mention Statistics" order; it uses the top bar's alert, period and sources. Listening sources give no author age or gender: when mentions have none, it shows the alert's brand audience (Instagram/Facebook followers, YouTube viewers via `audienceOf`), labelled "Audience age / gender", never presented as authors. Its sections come from `lrSections`, shared with the report builder's "Listening report section" element (`lrsec`, `fitLr` shrinks a section to its box) and the "Listening Report (detailed)" template.

- Mention locations: `geoOf` turns free-text profile locations into a country (ISO code, `m.ciso`/`m.country`) and, for India, a state (`m.siso`/`m.region`) using the map data's names plus aliases, flags and Indian cities; unrecognised text counts as no country. Countries and Indian states are drawn as maps (`geoMapHTML`, shapes in `src/maps/*.json` from @svg-maps, CC BY 4.0, copied to `public/vendor/maps`).

## Audience & follower counts
- Audience (`audienceOf` / `audienceHTML` in `src/app.template.html`): Instagram follower age & gender, cities, countries and Facebook follower cities, countries come from the Meta sync (`sma_meta._audience`, kept per month in `audience_hist`); YouTube uses its 90-day viewer breakdowns. Meta removed Facebook age & gender from the API in 2024, so those are typed in (`audience_manual.json`).
- Typed values (audience, follower counts in `follow_manual.json`) only fill gaps: automatic data always wins. Never overwrite or hide automatic data with typed values.

## Users & access
- Roles: admin (everything) and user (only the brands allocated on the Users page). Existing accounts without a role are admins.
- New accounts must use a Stark email (@stark.in); only admins create users (`admin.py`: `user_admin`, `/api/users`).
- Group reports can be allocated per user (`groups` on the user): that gives read-only access (GET) to the group's brands for the group report (`brand_view`, `/api/sma/brands` → `view_brands`); settings, syncs, connecting accounts and the brand menu stay limited to the user's own brands (`brand_ok`).
- Access is enforced on the server (`Handler.gate`, `brand_ok`): every brand route, report, group and listening response must be checked or filtered for users. Hiding in the page is not enough.

## Pinterest & Reddit
- Official APIs only, with one workspace app each (Workspace › Platform apps, `sma.APP_FIELDS`); each brand signs in on Brand settings (`fetcher/sma_pinterest.py`, `fetcher/sma_reddit.py`), synced daily.
- Their data travels in the brand's `/extra` response (`SMA.extra[bid].pinterest|reddit`), so reports, the deck, group report and builder share it (`P2K`, `p2Data`, `mrCollect`, `mrModel`).
- The Reddit app also gives listening an app-only token (`fetch.src_reddit`), with the public JSON search as fallback.
- Privacy Policy and Terms are static pages in `src/legal/`, copied to `public/` by `build.py`; keep them in line with what the app collects.

## No publishing
- Sentimeter is read-only towards the platforms: no posting, scheduling, multi-brand posts or uploads to social accounts (removed on purpose, December 2026).
- Connections ask only for read permissions (LinkedIn, Meta, YouTube, Pinterest, Reddit `SCOPES` / `DEFAULT_SCOPES`). Don't add write scopes or publish code back unless asked.
- The Content Calendar shows only what went live, from the synced platform data (`mrCollect`), plus the promoted-post tags.

## Competitors
- Competitors are tracked by monthly follower counts only. Don't collect competitors' posts: switched off on purpose to save the monthly Apify budget.

## Working on this repo
- The app is built from `src/` by `python3 build.py`, which writes `public/` (commit both).
- The live server pulls `main` about every 5 minutes. A deploy is confirmed when the live `index.html` matches the commit's `public/index.html`.
- `public/version.txt` names the commit the build started from, so it shows the previous commit.
