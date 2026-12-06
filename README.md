# Sentimeter

Sentiment analysis and social listening for social media and digital platforms: keyword alerts, a sentiment dashboard, individual mention pages, and mention-statistics reports. It runs entirely in the browser; imported data stays on the viewer's device.

Live: https://sentimeter.starkpeople.in

## How the tool is organised

Pick a **brand** at the top of the sidebar; every page works for that brand:

- **Dashboard** (home): reach, engagements, mentions and positive sentiment with change vs the previous period, performance chart, sentiment donut, upcoming posts, competitor table and recent mentions.
- **Publish & Schedule**: write a post once for Facebook, Instagram, YouTube, X and LinkedIn, add images, preview it per platform (desktop or mobile), see the brand's best time to publish (from its past posts), then save as a draft, schedule or queue it. Posts and images are saved on the server. **LinkedIn posting is live** (Community Management API, scope `w_organization_social`): scheduled posts go out automatically within a minute of their time and "Publish now" posts at once, as the brand's company page, with up to 9 images; each post shows per-platform results with a link to the live post. **Facebook and Instagram posting is live** too (scopes `pages_manage_posts` and `instagram_content_publish`, added to the Meta connection): Facebook text, single-photo and multi-photo posts as the Page; Instagram single images and carousels (an image is required). Meta downloads post images from signed, unguessable links (`/api/public/media/...`); nothing else is public. In Meta development mode this works for people with a role on the app (admin, developer or tester) on Pages they manage; others need Meta App Review (Advanced Access). **YouTube posting is live** (scope `youtube.upload`, added to the Google connection; channels connected earlier need "Add another channel" once more): upload an MP4, MOV or WebM video (up to 1 GB) in the composer, give it a title and visibility (Public, Unlisted, Private); hashtags become tags. Videos are streamed to the server through `/api/upload/` (the only path nginx accepts large bodies on) and deleted a few days after posting. Until the Google Cloud project passes YouTube's API audit, YouTube keeps API uploads private, and each upload uses about 1,600 of the 10,000 daily quota units (about 6 uploads a day). **X posting is live** through each brand's own X developer app (OAuth 2.0 with PKCE, scopes `tweet.read tweet.write users.read media.write offline.access`; Brand settings > X posting): text up to 280 characters with up to 4 images or one video. X's Free plan allows only a small number of posts per month; Basic or higher allows more. **Video** goes to YouTube, Facebook (Page video), Instagram (Reel), X (chunked upload, waits for X's processing) and LinkedIn (Videos API: parts uploaded as LinkedIn instructs, finalized, then posted once processed; MP4 up to 500 MB); Meta downloads the file from a signed, unguessable link (byte ranges supported). A post carries either images or a video on Facebook, Instagram, X and LinkedIn. A post is marked as publishing before it is sent, so it is never posted twice.
- **Content Calendar**: scheduled posts and what went live, by month.
- **Analytics** (+ Platform reports): the brand's own accounts (official APIs, or Apify public data).
- **Sentiment Analysis**, **Listening & Mentions**: the brand's listening alerts (the alert list shows on these pages).
- **Competitor Analysis**: domestic and international competitors, monthly followers, growth and charts.
- **Reports**: the weekly, monthly or quarterly deck (PDF or PowerPoint) and the sentiment report.
- **Workspace**: all brands, brand settings, sources & keys, analyze text.

## Project layout

| Path | What it is |
| --- | --- |
| `src/app.template.html` | The app (UI, charts, alerts, reports). `/*ENGINE*/` marks where the scorer goes. |
| `src/engine.js` | Lexicon-based sentiment scorer (VADER-style: emoji, slang, negation, boosters, "but" shifts). |
| `build.py` | Builds `public/index.html` from `src/`. |
| `public/index.html` | The built, self-contained site that the server serves. Commit it after building. |
| `deploy/` | nginx config and one-time VPS setup script. |

## Make a change

```bash
python3 build.py
git add -A && git commit -m "Describe the change" && git push
```

The VPS pulls `main` every 5 minutes, so the change is live within 5 minutes of the push.

## Server setup (once)

On the VPS (Hostinger KVM 2, nginx), as root:

```bash
curl -fsSLO https://raw.githubusercontent.com/OWNER/REPO/main/deploy/setup-vps.sh
sudo bash setup-vps.sh https://github.com/OWNER/REPO.git main you@example.com
```

It clones the repo to `/var/www/sentimeter`, adds the nginx site, gets a Let's Encrypt certificate and installs the 5-minute auto-update cron job. For a private repository, add the server's SSH key as a read-only deploy key and pass the SSH clone URL instead.

DNS: `sentimeter.starkpeople.in` is an A record pointing to the VPS (76.13.241.150).

## Live data (real mentions)

`fetcher/fetch.py` collects public mentions for the keywords in `fetcher/config.json` and writes `public/data/mentions.json`, which the site loads on start. On the server it runs every hour from cron.

| Source | Needs | Notes |
| --- | --- | --- |
| Google News | nothing | English, Malayalam and Hindi editions for India |
| Bing News | nothing | India market, one search per keyword |
| Reddit | nothing | may be rate limited from some servers |
| Bluesky | nothing | public post search |
| YouTube | `YOUTUBE_API_KEY` | free key; runs every 3 hours to stay inside the daily quota |
| X and Instagram | `APIFY_TOKEN` | via Apify actors, paid per use; runs every 6 hours |
| Facebook | not supported | Meta does not offer public post search |

Set it up once on the VPS, after `setup-vps.sh`:

```bash
sudo bash /var/www/sentimeter/deploy/setup-fetcher.sh
```

Keys go in `/etc/sentimeter.env` on the server (never in this repository). To change what is collected, edit `fetcher/config.json` and push; the next hourly run picks it up. Run it by hand with `sudo sentimeter-fetch --force`; the log is `/var/log/sentimeter/fetch.log`.

The collected data is served publicly at `/data/mentions.json`, like the site itself. Add HTTP basic auth in nginx if the dashboard should be private.

## Tracked social accounts (Sources page)

The **Sources** page lists accounts to follow on Facebook, Instagram, X, LinkedIn, YouTube, TikTok and Snapchat, the Apify actor used for each, optional keyword search on X, Instagram, Facebook, LinkedIn, TikTok and Snapchat (using one shared list of up to 10 search terms), and a monthly post limit (default 5,000 across all actors).

- The settings service starts the social collection every day at 09:00 India time (changeable on the Sources page). Each run collects posts published since the previous run (24 hours for the first run, at most 48), so every hour is covered once and nothing is billed twice. The hourly fetch is a backup if the 09:00 start is missed.
- Each day's allowance is what is left of the monthly limit divided by the days left in the month. Every Apify run is started with `maxItems` set to that allowance, so Apify itself stops there. Results that turn out to be older than today still count, because Apify bills for them.
- YouTube channels use the free YouTube Data API when the actor is `youtube-data-api` (default), so they do not use the Apify limit.
- Posts from tracked accounts appear in every alert unless the alert's "Tracked accounts" box is unticked.

| Platform | Default actor |
| --- | --- |
| Facebook | `apify~facebook-posts-scraper` |
| Instagram | `apify~instagram-post-scraper` |
| X | `apidojo~tweet-scraper` |
| LinkedIn | `harvestapi~linkedin-profile-posts` |
| YouTube | `youtube-data-api` (free) or `streamers~youtube-scraper` |
| TikTok | `clockworks~tiktok-scraper` |
| Snapchat | `parseforge~snapchat-scraper` |
| X keyword search | `apidojo~tweet-scraper` |
| Instagram hashtags | `apify~instagram-hashtag-scraper` |
| Facebook post search | `apify~facebook-search-scraper` |
| LinkedIn post search | `harvestapi~linkedin-post-search` |
| TikTok search (public videos, past 24 hours) | `clockworks~tiktok-scraper` |
| Snapchat hashtags (experimental) | `w3crawler~snapchat-hashtag-scraper` |

Set up once on the VPS (after `setup-fetcher.sh`):

```bash
bash /var/www/sentimeter/deploy/setup-sources.sh
```

It installs `fetcher/admin.py` as the `sentimeter-admin` service on 127.0.0.1:8787 and forwards `/api/` to it from nginx. Settings are stored in `/etc/sentimeter/settings.json`, usage in `/var/lib/sentimeter/usage.json`, keys in `/etc/sentimeter.env`.

When `deploy/nginx-sentimeter-api.conf` changes in a later update, the settings service copies it to `/etc/nginx/snippets/sentimeter-api.conf` on its next start, runs `nginx -t`, and reloads nginx; if the test fails it puts the previous file back.

## Profile posts and public posts

Sentimeter collects two kinds of social posts:

- **Profile posts**: everything the brand profiles on the Sources page publish. They appear in every alert and are marked "Profile post".
- **Public posts**: anyone's posts that match the search terms (X, Instagram, Facebook, LinkedIn, TikTok, Snapchat searches). With "Brand mentions" on, X search also looks for `@handle` of each tracked X profile, and Instagram and TikTok searches include the tracked usernames. Public posts appear in alerts whose keywords they match.

The Mentions page filters them with "Profile posts" and "Public posts".

## Apify tokens per platform

Three Apify tokens split the work, shared by every brand on the site:

| Token (`/etc/sentimeter.env`) | Runs |
| --- | --- |
| `APIFY_TOKEN_META` | Facebook and Instagram accounts, Facebook post search, Instagram hashtags |
| `APIFY_TOKEN_X_LINKEDIN` | X and LinkedIn accounts, X keyword search, LinkedIn post search |
| `APIFY_TOKEN_OTHER` | YouTube (when an Apify actor is used), TikTok and Snapchat |
| `APIFY_TOKEN` | Default for any group without its own token |

Set them on the Sources page under API keys. The monthly post limit is one total across all tokens.

**Several keys per group, rotated**: each field takes up to 20 keys (one per line or comma-separated; stored comma-separated in the env file). Every fetch (daily collection job, brand posts sync, competitor lookup) starts with the next key in its group, so usage is spread across Apify accounts. If Apify refuses a key (401 invalid, 402 out of credit, 403 not allowed, 429 rate-limited) the fetch moves to the next key at once: the group's other keys, then the default keys, then any other key; nothing is charged for a refused start. A refused key waits at the back of the queue for 12 hours unless it works again. Sources & keys lists every key (masked, never the full key) with last use, status, uses and refusals, and a Remove button; "Add to the existing keys" appends new keys instead of replacing a group's list. Rotation state and key status are kept in `/var/lib/sentimeter/apify_keys.json` (fingerprints and masked keys only).

**X tab in Analytics › Platform reports (Report)**: built from the public X data the Apify integration collects (no official X connection needed). For any period: followers (and the change in the period, from the daily counts), posts, views, engagements (likes, reposts, replies, quotes, bookmarks), engagement rate (engagements ÷ views; X doesn't publish reach), average views per post, each engagement type with the change from the previous period, views and engagements per day by post date, followers over time, and the top 10 posts. Copy daily data (CSV) and Print work as on the other tabs.

The report decks (monthly, weekly, quarterly, date range, group) use the same figures for the X slide ("Platform-wise performance - X · @handle"): the ten X-tab figures with the change from the previous period, views per day and the top 5 posts.

**X actor**: `kaitoeasyapi/twitter-x-data-tweet-scraper-pay-per-result-cheapest` by default (Sources & keys › X › Actor), used for both listening and brands' own X posts. Sentimeter writes its input as X search queries: `from:handle since:DATE` for an account's tweets, `@handle -from:handle since:DATE` for mentions and `term since:DATE` for keyword search, with `queryType: Latest` and at least 20 items per query (the actor's minimum). `apidojo/tweet-scraper` and actors with the same input (`twitterHandles`, `searchTerms`, `start`, `sort`, `maxItems`) still work if chosen instead. Output is read from `author.userName`, `text`/`fullText`, `createdAt`, `likeCount`, `retweetCount`, `replyCount`, `quoteCount`, `bookmarkCount`, `viewCount`, `isRetweet`. On upgrade, a saved setting that still named apidojo moves to kaito once (marker `.x_actor_kaito` next to the settings file), so choosing apidojo again later is kept.

**Daily X collection and past months**: every brand with an X handle and "Collect with Apify" ticked is collected automatically once a day after the daily run time (9:00 India time by default): its new posts since the last ones collected. A run that fails (for example a refused key) is retried every 3 hours until one succeeds that day. To report on a past month, use **Fetch month** on the X row of Settings › Apify integration (the last 6 months and this month): it fetches every post the account made in that month (up to 400, `POST /api/sma/brands/<id>/apify/x/sync` with `{"from":"YYYY-MM-DD","to":"YYYY-MM-DD"}`, up to 3 months at a time) and adds them to the brand's X data. Follower counts can't be fetched for the past: they are recorded from the first collection on, so earlier months show "–" for followers. The group report includes the X slide for each brand.

**Competitors' public posts** are not collected (switched off to save the Apify budget); competitors are tracked by their monthly follower counts only. The code for it remains (`sma_extra.sync_competitor_posts`, `compContent`) if it's ever wanted again.

**X performance element (Custom Report Builder › Analytics · X (public data))**: the X tab's ten figures with the change from the previous period, views per day and the top posts, or any one of these, for the brand's own X posts only. The built-in Monthly, Weekly and Quarterly templates add an X page for brands that collect X.

**A brand's X handle counts for listening automatically**: the handle in the brand's Settings (Apify integration) is added to that brand's X accounts in the daily listening run, with a search for tweets that mention it (even when X keyword search is off), so its tweets and mentions appear in the brand's alerts and sentiment. A brand with no Sources list of its own gets a run just for this. Brands are matched to listening by name (the brand name in Settings and the alert's brand). The Sources page notes the handle under X.

**When a brand's Apify run keeps no posts**, the Apify card says why under "Collected": what the actor answered (for example "no results"), how many items were reposts or other accounts' posts, or that nothing came back (wrong handle, private account). A first run that finds nothing in the last 35 days looks back a year once, for accounts that post rarely. For X the follower count comes from the profile, so it shows even without recent tweets.

**Test keys** (Sources › API keys, under the key list) checks every Apify key with Apify's read-only account endpoints (`/users/me`, `/users/me/limits`): no actor runs and no credit is used. Each key shows **Works** with the Apify account, plan and this month's usage against its limit, or **Doesn't work** with Apify's reason (token not recognised, monthly limit used up, …). A key Apify refuses is rested from rotation for 12 hours like any other refusal. (`POST /api/keys/test`, logged-in users.)

## News and duplicates

News (Google News and Bing News) is checked every hour for any alert keyword or Sources search term, keeps articles from the last 24 hours, and does not count toward the Apify limit. Both can be switched off on the Sources page.

Each post is stored once. News articles are identified by headline, so the same article from both sources, several searches or several Google News editions is one mention. Social posts are identified by their URL without tracking parameters, or by author and text when there is no URL. A post found by both account tracking and keyword search is stored once and keeps the "Tracked" mark. Apify still bills for a result returned twice in a day, so avoid tracking an account and also searching for terms it always uses.

## Social Media Analytics

The **Social Media Analytics** tab holds **brands**. Each brand has four sections:

- **Platform**: one card per platform with connection status and 30-day figures. LinkedIn, Facebook, Instagram and YouTube are live; X is next.
- **Report**: LinkedIn page analytics for today, yesterday, the last 7 or 30 days, this month, last month, the last 90 or 365 days, or a custom range: followers and new followers, impressions, unique impressions, engagement rate, clicks, reactions, comments, reposts, page views, daily charts, top posts and follower demographics, compared with the previous period. Copy as CSV or print / save as PDF.
- **Source**: the connected company page, who connected it and when, token expiry, granted permissions, API version, stored data range and sync history. Sync now, re-sync 12 months, or disconnect.
- **Settings**: brand name and logo, Connect buttons for LinkedIn, Facebook & Instagram, YouTube and X, page or channel choice, scopes and API version.

### Date presets

Every period picker offers the same presets: **Today, Yesterday, Last 7 days, Last 30 days, This month, Last month, Last 90 days, Last 365 days** and a **Custom range** (the Dashboard also keeps Last 14 days; Listening keeps Last 14 days and All time; the Custom Report Builder adds this/last quarter and this year). They are on the Dashboard, the Listening top bar (Sentiment Analysis, Listening & Mentions, Sentiment report), the platform reports, the report decks ("Date range report" next to weekly, monthly and quarterly, in the single-brand and group reports) the Custom Report Builder and **Competitor Analysis**. "This month" and "Last month" follow the calendar; platform statistics arrive a day or two late, so the most recent days can be empty.

Competitor follower counts are collected once a month, so on Competitor Analysis a period maps onto those monthly counts: the table shows the latest count collected within the period, growth is measured against the last count from before the period starts (or the earliest one inside it), and the history and charts cover the months in between. Short periods such as Today or Last 7 days therefore compare the two latest monthly counts. The specific months are still listed below the presets.

### Promoted (paid) posts

The **Content Calendar** shows everything that went live for the brand: posts published with Sentimeter and posts collected from Facebook, Instagram, LinkedIn, YouTube, X and other Apify-tracked accounts. Promoted posts carry a **Paid** tag; the filter switches between All, Organic and Promoted, and clicking a post (or "+N more") opens the day with each post's thumbnail, reach, engagements, link and a **Promoted** tick box. Clicking a thumbnail or caption opens a **preview**: the full image, the whole caption, platforms, account, date and time, reach, engagements, engagement rate and a link to the live post.

- Detected automatically where the connected APIs say so:
  - **Facebook and Instagram**: every ad or boost in the brand's Meta ad account(s) names the post or Instagram media it promotes (scope `ads_read`, added to the Meta connection: reconnect Facebook & Instagram once, as someone with access to the ad account; accounts the person can see but not read are skipped). Facebook posts with paid impressions are also flagged.
  - **YouTube**: videos from the last 60 days with views from YouTube advertising (YouTube Analytics traffic source `ADVERTISING`; no new permission).
  - **LinkedIn**: ad-only (direct sponsored) posts.
- Tick or untick to set it yourself for any post on any platform; a hand-set tag overrides the platform's signal ("use platform signal" undoes it). Tags are stored per brand in `/var/lib/sentimeter/sma/<brand>/promoted.json` (`POST /api/sma/brands/<id>/promoted`).
- **Leave out promoted posts** (monthly/weekly/quarterly report toolbar, group report toolbar, Custom Report Builder > Report settings) removes them from post lists, top posts and post-based figures. Page-level totals reported by the platforms (daily reach, impressions, followers) can't be split per post and still include paid activity.

### Paid ads (Analytics > Paid ads)

Read-only Facebook and Instagram ad results from the Meta Marketing API, the same figures as Ads Manager. It uses the brand's Meta connection: `ads_read` is part of it, so reconnect Facebook & Instagram once, signed in as someone who has access to the brand's ad account(s) in Meta Business Settings. Sentimeter never creates, edits or pauses ads.

- **Ad accounts:** the first visit lists every ad account the connected person can see; tick the ones that belong to the brand (skipped when only one is visible). Stored on the brand record as `meta.ad_account_ids`; change it with the **Ad accounts** button.
- **Period:** the usual date presets and custom range. Figures are fetched live for the chosen dates (in each ad account's time zone) and cached for 10 minutes; **Refresh** fetches again.
- **What it shows:** amount spent, reach, impressions, frequency, link clicks, CTR, CPC and CPM; spend per day; impressions and reach per day; placements (Facebook, Instagram, Audience Network, Messenger); and a table of campaigns, ad sets or ads with results and cost per result:
  - **Search** by name; **click a campaign** to see its ad sets, and an ad set to see its ads (breadcrumbs lead back).
  - **Filter**: tick any number of objectives and campaigns (nothing ticked = all); the filter carries through ad sets and ads.
  - **Sort** by any column (name, objective, results, cost per result, spend, reach, impressions, frequency, post engagements, clicks, CTR, CPC, CPM and the extra result columns) from the Sort menu or by clicking a heading; ↓/↑ reverses the order.
  - **Columns**: show or hide any column (Objective, Results, Cost per result, Amount spent, Reach, Impressions, Frequency, Post engagements, Link clicks, Clicks (all), CTR, CPC, CPM, Landing page views, 3-sec video plays, ThruPlays, Leads, Conversations, Purchases) and drag a column's right edge to resize it; your choices are remembered in this browser.
  - **Countries / Regions** card below the table: Meta's country or region breakdown for exactly the rows shown (search, filter and drill-down all apply), by amount spent, impressions, reach, link clicks, post engagements or results, with CTR and cost per result per country or region (`GET /api/sma/brands/<id>/ads/geo?since&until&level&dim=country|region`).
  - A **Total** row sums whatever is shown (after search and drill-down), with CTR, CPC, CPM and frequency worked out from the totals, and results added up when they're all the same kind. Results follow each campaign's objective (for example landing page views for traffic, leads for lead campaigns, reach for awareness). **Copy table (CSV)** adds engagements, video plays, ThruPlays, leads, purchases and conversations.
- Accounts in different currencies are shown side by side rather than added up; reach added across several ad accounts can count the same person twice.
- **In the report decks and the group report:** the weekly, monthly, quarterly and date range decks (and each brand with ad accounts in a group report) add a **Paid performance** slide (spend, reach, impressions, link clicks, CTR, CPC, CPM and frequency with the change from the previous period, spend per day, placements), **Views: organic vs ads** slides for Instagram and Facebook (followers, views, reach and content interactions with the change from the previous period, a daily chart of views / from organic / from ads, and a breakdown panel, like Meta Business Suite), **Paid campaigns** table slides, a **Paid by country** slide (top 10 countries by amount spent, with reach, impressions, link clicks and CTR), a **Top ads** slide and an **Ad previews** slide (the three highest-spend creatives shown whole, with headline, ad text and results). "Paid performance: on / No paid pages" in the toolbar of both; included in PDF and PPT.
- **In the Custom Report Builder:** an **Analytics · Paid ads** group: Paid KPI card, Paid summary, Paid per day, Ad placements, Campaign table (campaigns, ad sets or ads), Top ads, Results by objective, **Country / region split**, **Views: organic vs ads** (Instagram or Facebook) and **Ad preview** (1 to 4 ads, ranked or one chosen ad, shown whole at their own aspect ratio with headline, ad text and results). Each follows the report period (or its own) and the report's comparison setting. The built-in Monthly Social Media Report template adds a Paid performance page for brands with ads access.
- The builder's **Campaign table** has the same controls as the page, saved with the report: rows (campaigns, ad sets or ads), search, multi-select objective, campaign and ad set filters (so it can show the ad sets or ads of chosen campaigns), sort by any column in either direction, a column picker, a Total row, and column widths you set by dragging a heading's right edge on the page. Top ads, Ad preview and Country / region split take the same search and filters.
- **Paid Ads Report Builder (Reports › Paid ads report):** the same editor for paid-only reports, with its own report list, templates (Monthly Paid Media Report, Paid Campaign Report, Paid Ads Snapshot) and saved templates, and only the paid elements in the library alongside text, images, video, headers and footers. Reports are stored like other custom reports with `"type": "paid"`.
- **Organic vs ads views:** Facebook uses Meta's own split of Page views (`page_media_view` with the `is_from_ads` breakdown, collected on each sync). Instagram's API reports total views only, so "from ads" is the daily Instagram ad impressions of the brand's ad accounts and "from organic" is total views minus that (labelled as such; it can differ slightly from Meta Business Suite).
- Ad creatives are read at full size (image ads: the original image; video ads: the video's largest frame) and copied to the server once (Meta's image links expire), so they also appear in PDF, PPT and image exports. Previews and Top ads show them uncropped.
- API: `GET /api/sma/brands/<id>/ads?since=YYYY-MM-DD&until=YYYY-MM-DD&level=campaign|adset|ad[&fresh=1]`, `GET|PUT /api/sma/brands/<id>/ads/accounts` (`fetcher/sma_ads.py`).

### Custom Report Builder (Reports > Custom report)

A drag-and-drop, multi-page report designer with live analytics. Flow: **1 Select Data** (brand, client name, reporting period, comparison, and start from a blank page, one of 7 Sentimeter templates or a saved template) → **2 Build Report** (the editor) → **3 Preview & Download** (desktop or mobile preview; PDF, PPTX, PNG, JPG).

- **Shapes** (24: rectangle, rounded rectangle, circle, triangles, diamond, pentagon, hexagon, octagon, stars, heart, arrows in four directions, chevron, plus, parallelogram, trapezoid, speech bubble, ribbon, ring, half circle) and **Social media icons** (Facebook, Instagram, X, LinkedIn, YouTube, TikTok, WhatsApp, Threads, Pinterest, Snapchat, Telegram, Reddit, Google, Spotify, Discord, plus website, email, phone, location, hashtag and @) in the element library. Shapes have a fill, an outline and its width, and the shape type can be changed after adding. Icons come in brand colours, one colour or a custom colour, with no background, a circle, a rounded square or a square behind them, and an optional label such as the handle. Both are drawn as SVG, so they stay sharp in PDF, PPTX and image exports. Icons: Font Awesome Free 6.5.2, CC BY 4.0 (https://fontawesome.com/license/free); paths in `src/rb/icons.js`.
- **Header and Footer** are separate tabs in the right panel (click an empty spot on the page). Each can be **saved for the report's brand** ("Save as <brand>'s header / footer"): new reports for that brand start with it, switching a report to that brand applies it (Ctrl+Z undoes), and "Use saved" / "Remove saved" manage it. Each brand has its own; reports from saved templates keep the template's design. Stored on the server in `rb/brand_styles.json` (`GET|PUT /api/sma/rb/brandstyle/<brand id>`). Each tab has its own "Apply to pages" ticks.
- **Header logos**: upload a left logo (replaces the brand logo from Settings) and a right logo (replaces the agency logo), with an optional logo height; they are kept with a brand's saved header.
- **Brand headers & footers** (Reports › Custom report › third tab): pick a brand, edit its header and footer with a live preview of a report page, and save; "Back to default" removes the brand's own style.
- **Pasting text**: pasting into a text box keeps paragraphs, line breaks, bold, italic, underline, lists and links but drops the source's fonts, sizes and colours (from Word, Google Docs or web pages), so the box's font, size and colour settings apply. **Clear formatting** removes such inline formatting from text pasted earlier: on a selected text box's floating toolbar (whole box), in the editing toolbar while typing (just the selected words, or the whole box when nothing is selected), and in the Content panel.
- **Page orientation**: new reports are **A4 landscape** by default (choose Portrait in step 1 if you prefer). The built-in templates are drawn for portrait and re-flowed for landscape: content is widened to the page, charts may get a little shorter, and a page that still doesn't fit continues on a "(2)" page with the same heading. Existing reports keep their orientation; any page can still be switched on its own.
- **Editor layout**: element library (left), page thumbnails (drag to reorder; ⋯ menu to rename, duplicate, move, delete or switch orientation), A4 canvas (centre), properties panel with Content / Style / Layout / Advanced tabs (right; with nothing selected it shows Page, Header & footer and Report settings). Toolbar: report name, brand, period (presets or custom dates), undo/redo, zoom and fit, desktop/mobile preview, Save Draft, Save as Template, Generate Report (and direct downloads).
- **Analytics widgets** (bound to live data, separate from content elements): KPI cards with change vs the previous period or last year, line, bar, area, pie and donut charts, data table, platform comparison, sentiment, competitor comparison, share of voice (followers or mentions), top posts, top mentions, top hashtags, audience growth, geographic insights. Each widget picks its brand, platform, metric, campaign (hashtag/keyword filter), period (report period or its own) and other options, and redraws when the period or filters change. Manual values or data can override a widget in that report only; analytics data is never changed.
- **Monthly posts** widget (Analytics · Content): every post in the report period as image cards (1 to 5 per row) or a table, with platform chips, Paid tag, date, caption, reach, engagements and rate; filter by platform, all/organic/promoted and campaign; order by date, engagements or reach; optionally combine the same post shared on several platforms. When the posts don't fit, **Add pages for the rest** adds follow-on pages that continue the list (each page shows "Posts 10–18 of 34"). The Monthly Social Media Report template includes an "All posts" page.
- **Content elements**: heading, subheading, text (fonts, size, weight, colour, alignment, line height, letter spacing, lists, links), image (upload or drop, fit/fill/stretch, crop by zoom and focus, aspect-ratio lock, corners, opacity, replace), video (upload, YouTube or other link with automatic thumbnail, title, description, play overlay; clickable in the PDF), divider, spacer, container (elements inside move with it), columns, shape, and dynamic fields: {{client_name}}, {{brand_name}}, {{report_title}}, {{reporting_period}}, {{generated_date}}, {{agency_name}}, {{page_number}}, {{total_pages}}.
- **Canvas tools**: drag from the library or drop files, move, resize (8 handles, Shift keeps proportions), snap to page/element edges and centres with guides plus an optional grid, marquee and Shift-click multi-select, group/ungroup, align and distribute, layer order, lock, hide, duplicate, copy/cut/paste (also across pages and reports), move or copy to another page, contextual toolbar, keyboard shortcuts (Ctrl+Z/Y/C/X/V/D/G/A/S, Delete, arrows), undo/redo history, and a warning with one-click "Move to a new page" when content runs past the bottom.
- **Header & footer**: client logo, agency logo, report title, brand name, background, custom text and height; footer with page number, total pages, agency, website, copyright and custom text; show on all pages or chosen pages, per-page overrides, no or a different first-page header.
- **Pages**: add, duplicate, delete, rename, reorder, page break element, per-page background colour/image and orientation, report page size A4, A3, Letter or custom (mm).
- **Templates**: Monthly Social Media, Weekly Performance, Campaign Performance, Competitor Analysis, Brand Sentiment, Social Listening and Quarterly Marketing reports; save any report as a template for every brand or one client, then use, edit, duplicate or delete it.
- **Saving**: reports autosave a few seconds after each change and on leaving; positions and styles are kept exactly. Stored in `/var/lib/sentimeter/sma/reports/` with uploads in `/var/lib/sentimeter/sma/rb_assets/` (images up to 15 MB, videos up to 500 MB), written through `/api/upload/rb/...`.
- **Exports** are rendered from the same page code as the canvas: PDF (A4 or the chosen size, page per page, standard or high resolution, links and videos clickable, and **selectable, searchable text**: each page is a picture of the canvas with an invisible text layer placed exactly over every word, using an embedded Unicode font, so copy, search and screen readers work while the look matches the editor), PPTX (one slide per page, as pictures), PNG and JPG (one file per page). The text layer covers Latin, Greek and Cyrillic plus the scripts of India's scheduled languages: **Devanagari** (Hindi, Marathi, Nepali, Sanskrit, Konkani, Bodo, Dogri, Maithili), **Bengali** (Bengali, Assamese), **Gurmukhi** (Punjabi), **Gujarati**, **Odia**, **Tamil**, **Telugu**, **Kannada**, **Malayalam**, **Arabic script** (Urdu, Kashmiri, Sindhi), **Ol Chiki** (Santali) and **Meetei Mayek** (Manipuri). Each word gets the font for its script, so mixed-language lines copy correctly, and a script's font loads only when a report uses it. Other characters, such as emoji, show in the picture but are left out of the text layer.
- The builder's code (`src/rb/*.js`, `src/rb/rb.css`) is built into `public/rb.js` and `public/rb.css` and loaded only when the builder is first opened.

### Group report (several brands in one report)

**Reports > Group report** puts several brands in one deck. Create a named group once (**New group**: a name such as "Tourism clients", then tick the brands in the order they should appear); groups are saved on the server for everyone and can be edited or deleted. Pick a group and a period (weekly, monthly or quarterly, with the same post sorting options as the single-brand report) and the deck shows a group cover, then each brand one after another: its social media analytics (cover, channels, overall dashboard, platform-wise performance and post-wise performance for every connected platform) followed by its **publishing summary** (posts published, partly published, failed and scheduled through Sentimeter in the period, per-platform results, and a list of the posts with a ✓ or ✗ per platform), and a closing slide. On screen, clicking a post on an All posts slide (card or table row) opens the same preview as the Content Calendar. The single-brand monthly/weekly/quarterly report has the same **All posts** slides after its platform pages (toolbar: cards, table or none). Between each brand's analytics and its publishing summary come its **All posts** slides: every post in the period (the same post shared on several platforms combined), as image cards (8 per slide) or a table (12 per slide), with platforms, Paid tag, date, caption, reach, engagements and rate; choose cards, table or no all-posts pages in the toolbar. "Leave out promoted posts" applies to them too. **Download PDF** and **Download PPT** export the whole deck as one file. Groups are stored in `/var/lib/sentimeter/sma/groups.json` (`GET/PUT /api/sma/groups`); a deleted brand simply drops out of its groups.

### Platform apps (shared by all brands)

LinkedIn, Meta (Facebook & Instagram) and Google (YouTube) each use **one app for the whole workspace**: its Client ID / App ID and secret are saved once under **Workspace > Platform apps** and every brand, existing or new, uses it. Each brand still signs in to its own company page, Facebook Page or YouTube channel with Connect in its Brand settings. Ids are stored in `/var/lib/sentimeter/sma/apps.json`, secrets in `secrets.json` (mode 600, never sent to the browser). On the first start with shared apps, the app most brands already used is adopted automatically; a brand connected with a different app (or after the shared app is changed) shows a "connected with a different app" notice until it reconnects once. X keeps a per-brand app, since each X account usually has its own developer app.

### Facebook and Instagram setup (Meta Graph API)

1. The brand's Instagram must be a Professional (Business or Creator) account linked to its Facebook Page.
2. Create an app of type **Business** at https://developers.facebook.com/apps and add **Facebook Login for Business**.
3. Under Facebook Login > Settings, add the Valid OAuth Redirect URI `https://sentimeter.starkpeople.in/api/sma/meta/callback`.
4. Give everyone who will connect Pages an admin or developer role on the app (no app review is needed for your own Pages while the app is in development mode).
5. Paste the App ID and App Secret (App settings > Basic) once under Workspace > Platform apps; then, in each brand's Settings, click **Connect Facebook & Instagram** and choose the Page.

Permissions requested: `pages_show_list pages_read_engagement read_insights business_management instagram_basic instagram_manage_insights`. The short-lived login is exchanged for a 60-day token and then a Page token, which does not expire while the admin keeps the app's permissions. Each statistic is requested on its own with the newer Meta name first (for example `page_media_view`, then `page_impressions`), so retired metrics show as unavailable instead of failing the sync. Facebook keeps up to 12 months of daily history on first sync; Instagram provides only the last 30 days, so its history grows from the first sync. Code: `fetcher/sma_meta.py`; data in `/var/lib/sentimeter/sma/<brand>/meta.json`.

### YouTube setup (YouTube Analytics API + Data API)

1. In Google Cloud (console.cloud.google.com), enable **YouTube Data API v3** and **YouTube Analytics API** in a project.
2. Configure the OAuth consent screen (Google Auth Platform): **Internal** if the channel's Google account is in your Google Workspace, otherwise **External** with the channel's account as a test user. While the publishing status is **Testing**, Google ends connections after 7 days; publish the app for a lasting connection.
3. Create an **OAuth client ID** of type **Web application** with the redirect URI `https://sentimeter.starkpeople.in/api/sma/youtube/callback`.
4. Paste the Client ID and Client Secret once under Workspace > Platform apps; then, in each brand's Settings, click **Connect YouTube** and pick the channel's account (or Brand Account) in Google's chooser.
5. A brand can have several channels: **Add another channel** runs the Google sign-in again for the next channel. The Channels list shows each one with **Use for reports** and **Remove**; the Report and Source tabs have a channel selector, and every channel syncs daily.

Scopes: `youtube.readonly` and `yt-analytics.readonly`. Sentimeter keeps a refresh token on the server and renews the hourly access token itself. It stores up to 12 months of daily views, watch time, average view duration and percentage, subscribers gained and lost, likes, comments and shares; 90-day traffic sources, countries, age, gender, devices and format (videos, Shorts, live); top videos for 28, 90 and 365 days; and recent uploads. YouTube Analytics runs about two days behind. Code: `fetcher/sma_youtube.py`; data in `/var/lib/sentimeter/sma/<brand>/youtube_<channel>.json` (one file per channel).

### LinkedIn setup

1. Create an app at https://www.linkedin.com/developers/apps linked to the brand's company page (a page admin verifies it).
2. Request the **Community Management API** product for the app.
3. Add the redirect URL `https://sentimeter.starkpeople.in/api/sma/linkedin/callback` in the app's Auth tab.
4. Paste the Client ID and Client Secret once under Workspace > Platform apps; then, in each brand's Settings, click **Connect LinkedIn** as a page admin.

The first connection pulls up to 12 months of daily statistics; after that the brand syncs daily at the Sources run time (and on demand). Access tokens last 60 days and renew automatically when LinkedIn issues a refresh token; otherwise the Source tab shows when to reconnect.

Storage (server only): brands in `/var/lib/sentimeter/sma/brands.json`, client secrets and tokens in `/var/lib/sentimeter/sma/secrets.json` (mode 600), synced data in `/var/lib/sentimeter/sma/<brand>/linkedin.json`. Code: `fetcher/sma.py`.

### Monthly report

Each brand has a **Monthly report** tab that builds a 16:9 slide deck in the standard Stark template (the same for every brand):

1. Cover: brand logo, "Social Media Report", month, Stark logo (black background, so a white or light brand logo works best).
2. **Overall Performance dashboard**: reach, impressions, engagements, video views, link clicks (LinkedIn only), followers gained, posts published and average engagement rate for the reporting period.
3. **Platform-wise performance** table: reach, impressions, engagements, engagement rate and lifetime followers per platform.
4. One slide per platform (Facebook, Instagram, each YouTube channel, LinkedIn): headline numbers with change against the same days of the previous month, and daily charts.
5. **Post-wise performance**, two posts per slide: Facebook & Instagram together (a post shared on both, captions matched within 3 days, is shown once with each platform's reach and engagement), YouTube videos separately, LinkedIn separately.
6. Thank you slide.

Pick the month at the top (the current month shows "to date"), sort posts by date, engagement or reach, or keep only the top 10/20. **Download PDF** saves the deck as a 16:9 PDF; **Download PPT** saves an editable PowerPoint (.pptx) with native charts and tables. Both are built in the browser with libraries kept in `public/vendor/` (PptxGenJS, html2canvas-pro, jsPDF; MIT licence).

Upload the brand logo in the brand's **Settings > Brand**. Post images are saved on the server during sync because the platforms' image links expire. Syncs keep post history (up to about 400 days).

Reach is Facebook/Instagram reach and LinkedIn unique impressions; impressions are views for Facebook, Instagram and YouTube. Engagement is reactions + comments + shares (Facebook), total interactions (Instagram), clicks + reactions + comments + shares (LinkedIn) and likes + comments + shares (YouTube, daily) or likes + comments (per video).

### Brand-specific report sections (weekly report, X, listening, competitors)

In a brand's **Settings > Report** you can switch on extra parts of the report deck for that brand only:

- **Weekly report**: adds a Monday-to-Sunday report next to the monthly one (the tab becomes "Weekly & monthly report"). Changes are compared with the previous week.
- **Channel handles**: a "Management of SM Channels" slide with the brand's Facebook, Instagram, X, LinkedIn and YouTube handles.
- **X (Twitter) analytics**: the brand's public X posts (views, likes, reposts, replies, quotes, bookmarks) and follower count, collected once a day after 9:00 with the Apify actor `apidojo~tweet-scraper` (token `APIFY_TOKEN_X_LINKEDIN`, else `APIFY_TOKEN`; about 40 posts a run). Adds an X platform slide and X post-wise slides.
- **Listening & sentiment**: uses one of your listening alerts: top UGC (highest-reach posts by other accounts), sentiment split and net score, tracked keywords with mention counts, mentions and reach per day, top countries, top hashtags, and negative posts. Listening data is kept for 100 days (up to 20,000 mentions).
- **Competitor analysis**: a competitor list (national and international groups; "Fill sample list" adds the 7 Indian and 15 international tourism boards from the Karnataka Tourism report) and Facebook/Instagram follower comparison charts with the brand highlighted. Follower counts are collected once a month with `apify~facebook-pages-scraper` and `apify~instagram-profile-scraper` (token `APIFY_TOKEN_META`, else `APIFY_TOKEN`), one lookup per handle. Settings shows the name each account reports so you can check the handle, and any count can be corrected by hand.

Data is stored in `/var/lib/sentimeter/sma/<brand>/x.json` and `competitors.json`.

### Weekly, monthly and quarterly reports

Every brand's **Report deck** tab makes weekly (Monday–Sunday), monthly and quarterly (calendar quarters) decks in the Stark template, each compared with the previous period. Quarterly decks show the top 20 posts per platform by default (change it with the "Posts shown" picker). Instagram's daily statistics only go back 30 days from the first sync, so the first quarters fill in as history builds up.

### Brand sections in Mentions

In an alert's settings, set **Brand** (for example "Karnataka Tourism") and **Section**, a name you choose (for example Domestic, International, Themes); names already used are suggested so alerts group together. Alerts with the same brand are grouped under it in the sidebar, with an "all sections" view on top and a **+** button to add a section. In the brand's Settings > Report, choose "All <brand> sections" as the listening alert to get a **Mentions by section** slide (mentions, change, reach, positive/negative share and net sentiment per section). The fetcher collects every alert's keywords, so new sections are collected automatically.

### Reach

Listening reach is the sum of each mention's reach: X post views (not the author's followers), YouTube/TikTok/Snapchat views, Facebook and LinkedIn likes + comments + shares, Instagram likes + comments, Bluesky likes + reposts, Reddit subreddit subscribers, and 0 for news. X posts stored before this change had follower counts and are reset to 0 (no view count was saved).

### Keywords only

Nothing is collected or shown without a keyword. The collector searches news, YouTube and the public-post searches with your alerts' keywords and hashtags, and stores a post only if its title or text contains one of them (older stored posts without one are removed on the next run). Posts from tracked profiles on the Sources page follow the same rule, and an alert shows a mention only when it contains one of that alert's keywords.

### Sources per brand

The Sources page has a **Sources for** picker: "Shared (all alerts)" or a brand (brands come from alert settings and Social Media Analytics). Each brand can have its own tracked profiles and search terms. Posts from a brand's profiles are tagged with that brand and appear only in alerts with that brand; posts from shared profiles appear in every alert that includes brand profiles, as before. Each brand has its own **monthly limit** (posts per month, set on the Sources page with that brand selected; the shared list's limit is the default for new brands) and is collected separately in the daily run within its own allowance, so one brand cannot use up another's budget. A brand's public-post searches use its own search terms, or its alerts' keywords if it has none. Actors, news sources, Apify tokens and the run time stay shared.

### Apify integration (shared by all brands)

Each brand's Settings has an **Apify integration** card: tick Facebook, Instagram, X, LinkedIn, YouTube or TikTok to collect the brand's public posts (likes, comments, shares, views where shown) and follower count once a day after 9:00, using the brand handles from Settings > Report. It uses the Apify tokens on the Sources page (API keys), which every brand shares; the Brands page shows which tokens are set and this month's results. The official LinkedIn, Facebook/Instagram and YouTube integrations are unchanged: a report uses the official API when it is connected and Apify only otherwise (Apify slides are labelled "public data"). Each run collects up to 30 new posts per platform (60 on the first run). Actors: `apify~facebook-posts-scraper`, `apify~instagram-post-scraper` (plus the page/profile scrapers for follower counts), `apidojo~tweet-scraper`, `harvestapi~linkedin-profile-posts`, `streamers~youtube-scraper`, `clockworks~tiktok-scraper`.

### Scale

Mentions are kept for 100 days (up to 20,000). The mentions file is served gzip-compressed with an ETag, so browsers only download it again when it has changed.

## Competitor Analysis (tab)

The **Competitors** tab (main menu) tracks each brand's competitors month by month:

- Pick a brand and click **Edit competitors & handles**: the brand's own handles plus national and international competitors, each with Facebook, Instagram, X, LinkedIn and YouTube handles (handle or profile link). "Fill sample list" adds 7 Indian and 15 international tourism boards.
- Follower counts are collected once a month after 9:00 (or with **Refresh followers now**), one lookup per handle: Facebook `apify~facebook-pages-scraper`, Instagram `apify~instagram-profile-scraper` (token for Facebook & Instagram), X `apidojo~twitter-user-scraper`, LinkedIn `harvestapi~linkedin-company` (token for X & LinkedIn), YouTube through the free YouTube Data API key when set, else `streamers~youtube-scraper`.
- The **Followers** table shows each account's followers for the chosen month and growth against the previous collected month (number and %), with totals; the brand is pinned and highlighted. **Monthly history** shows the last 12 months per platform. **Correct numbers** lets you fix a count by hand; **Copy table (CSV)** exports it.
- Report decks with the Competitor analysis section get comparison charts for every platform that has data.

Data: `/var/lib/sentimeter/sma/<brand>/competitors.json` (one snapshot per month).

## Login

The homepage (`#home`) is public. Everything else (dashboard, mentions, reports, Sources, and the data) needs a login.

- Users are stored in `/var/lib/sentimeter/users.json` with scrypt password hashes (file mode 600). Sessions last 30 days (`/var/lib/sentimeter/sessions.json`, HttpOnly, Secure, SameSite=Lax cookie).
- Collected data lives in `/var/lib/sentimeter/data/` and is served only to logged-in users through `/api/data/`. It is no longer in the public web folder.
- Login attempts are limited to 8 per 15 minutes per visitor.
- **Forgotten password**: open a terminal on the VPS (for example Hostinger's browser terminal) and, as root, run `python3 /var/www/sentimeter/fetcher/admin.py list-users` to see the login emails, then `python3 /var/www/sentimeter/fetcher/admin.py reset-password EMAIL` and type the new password twice. Add `--generate` to get a random password printed instead, or `--create` to add a new admin. Resetting signs that account out on every device.
- The first admin is created once through `POST /api/auth/setup` with a one-time secret (only its SHA-256 is in `fetcher/admin.py`). Setup is refused once a user exists.
- The `SENTIMETER_ADMIN_KEY` bearer key still works for scripts.

## Shared use

Everyone who logs in shares the same settings and edits on any device:

- Alerts, label corrections, stars, tags, deleted posts and blocked authors are stored on the server (`/var/lib/sentimeter/shared.json`) and shared by everyone.
- Imported files are uploaded to the server (`public/data/imported.json`) and shown to everyone.

Safeguards that apply to everyone, set in `/etc/sentimeter.env`:

| Variable | Default | Effect |
| --- | --- | --- |
| `SENTIMETER_MAX_MONTHLY` | 5000 | Highest monthly post limit the Sources page can set |
| `SENTIMETER_MAX_USD_PER_RUN` | 1 | Apify cost cap for each actor run (`maxTotalChargeUsd`) |

Manual runs are limited to one every 30 minutes, and changes are rate limited per visitor.

## Importing data

Use **Alert settings → Data → Import CSV or JSON**. Recognised columns: text (or content, mention, message, comment, review, body), platform/source, date, author, handle, location/country, language, reach/followers, url, title, gender, age, account_type.
