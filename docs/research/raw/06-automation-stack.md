# 06 Automation stack and cost to deliver

Research date: 2026-11-17
Scope: AI video and content APIs, publishing and ads APIs, retention channels (SMS, email, wallet passes), CASL, AI disclosure rules, and monthly cost to serve one client at the $299 and $1,499 tiers.

Verification key: claims without a tag were read on the cited primary page. [U] means unverified or secondary-source only, and must be checked before it is used in pricing or contracts. Several vendor pricing pages are JavaScript-rendered and did not expose their numbers to this pass, so vendor prices below come mostly from search snippets that cite third-party blogs. Treat every vendor price as a planning estimate until confirmed on the vendor's own page.

All money is USD unless stated. Tax is excluded.

---

## 1. AI video and content tools (API)

### Summary

| Tool | Use in pipeline | Price signal | Status |
|---|---|---|---|
| Google Veo 3.1 (Gemini API) | Hero AI clips, product and ambience b-roll | Standard about $0.40/s at 720p and 1080p, $0.60/s at 4K; Fast about $0.10/s 720p, $0.12/s 1080p; Lite about $0.05/s 720p, $0.08/s 1080p | [U] rates from third-party pages (benchlm, unifically, skila) that cite Google's pricing. One outlier site says $0.75/s. Check https://ai.google.dev/gemini-api/docs/pricing. Possible preview shutdown and model replacement reported by one source [U] |
| Runway API | Image-to-video, motion for still food photos | $0.01 per credit on the developer portal (official). gen4.5 = 12 credits/s (about $0.12/s); gen4_turbo = 5 credits/s (about $0.05/s) | Official pricing page confirms $0.01/credit. Per-model credit rates from search results citing Runway docs [U] |
| Kling API | Image-to-video, alt model | Roughly $0.056 to $0.42/s depending on model and tier; top tier reportedly rose from $0.17 to $0.42/s in May 2026 | [U] conflicting third-party figures. Official developer page not readable in this pass |
| Luma Ray2 API | Alt video model | About $0.10 to $0.20/s (720p to 1080p, via resellers); Ray2 Flash about $0.06/s | [U] reseller figures only. Official Luma pricing not found |
| HeyGen API | Talking-head presenter videos (optional for $299 tier) | Pay-as-you-go wallet (2026). Per-minute figures conflict: about $1/min (Avatar III), $3 to $6/min (Avatar IV), about $2/min (Video Agent) | [U] conflicting. Verify at HeyGen API billing page |
| Synthesia | Presenter video alternative | Plans: Starter $14/mo, Pro $59/mo (billed yearly); enterprise custom. Free 10 min/mo | Plan prices read from https://www.synthesia.io/pricing. API per-minute rate not verified |
| ElevenLabs API | Voiceover, multilingual | Flash/Turbo TTS $0.04 per 1K characters. Dubbing $0.33 to $0.50/min (tier-dependent, v1) | Read from https://elevenlabs.io/pricing/api |
| Creatify | UGC-style ad generation | Public plans: Starter $39/mo, Pro $99/mo, Enterprise custom. API access reported as Enterprise-only | [U] secondary sources disagree on API access |
| Arcads | UGC actor videos | Reported tiers $110, $220, $550/mo; about $11 per finished video in one reviewer's screenshot. 800 credits per billed minute per actor | [U] no official public pricing page found (one source reports a 404 on arcads.ai/pricing) |
| OpusClip, Submagic, CapCut, Captions/Mirage, Higgsfield, Pika | Auto-clipping, captions, auto-edit | Not verified in this pass | Not verified. Check API availability before use |

### Notes for food and retail quality

- Veo and Runway produce usable ambience and motion shots (steam, pour, cutaway, pan over a counter). They are weaker on hands, text in frame, and exact product fidelity. Keep AI shots to backgrounds, transitions, and atmosphere, and use the shop's own footage for the dish itself (see section 4).
- UGC from shop phones is the highest-trust asset. Automated edit (trim, captions, music, vertical crop) is the cheap path, and auto-clipping tools only need to do light work.
- Avatar tools (HeyGen, Synthesia) suit "owner or chef introduces the special" videos. Use sparingly, since they read as synthetic.
- Limits to plan for: per-account rate limits and concurrency caps on every video API [U, not verified per vendor], and output expiry on some generated URLs [U]. Download and store outputs immediately.

---

## 2. Publishing and ads APIs

### Meta (Facebook Pages, Instagram, Marketing API)

- Page feed: the Graph API Page feed endpoint supports reading and publishing posts to a Page. Source: https://developers.facebook.com/docs/graph-api/reference/page/feed/. Required Page permissions and token type are on that page; exact permission names [U].
- Instagram Content Publishing: supports single images, video, Reels, and carousels. Limit is 100 API-published posts per 24-hour moving period, with carousels counted as one post. Usage is checkable via `GET /<IG_ID>/content_publishing_limit`. Source: https://developers.facebook.com/docs/instagram-platform/content-publishing. Requires a professional (business or creator) Instagram account linked to the Page [U, from prior knowledge, confirm on the page].
- Marketing API access: business apps get standard access automatically for features available to the Business app type, with unlimited ad accounts, but some calls may be unavailable under standard access. Advanced access must be approved through App Review per permission and feature. Source: https://developers.facebook.com/docs/marketing-api/overview/authorization (page updated May 5, 2026).
- Campaign creation limits: Meta has removed API support for creating, duplicating and updating Advantage+ shopping and app campaigns (sources cite v24.0 and v25.0, with conflicting dates) [U]. Plan on standard campaign structures via the API, and confirm with Meta's changelog before building.
- Costs: the Marketing API and Graph API carry no per-call fee. Client pays ad spend directly. [U] no fee found in this pass.
- App Review timing and requirements: the App Review page did not load. Treat review timing as unknown [U].

### TikTok

- Content Posting API, Direct Post: a client can post video to a TikTok account through the API. Source: https://developers.tiktok.com/doc/content-posting-api-reference-direct-post (updated Oct 27, 2026).
- Unaudited clients: all content posted by unaudited API clients is restricted to private viewing. Public posting requires a client audit against TikTok's Terms of Service. Source: same page. This is the single biggest launch risk for public posts. Budget audit time before promising automated organic posting.
- Creator Info query must be called before each post to render the required UI and privacy options. Source: https://developers.tiktok.com/doc/content-posting-api-get-started.
- TikTok Ads API: the marketing API docs did not render. Access requires a TikTok for Business app and approval [U]. Costs: no fee found [U].

### Google Business Profile (GBP)

- Eligibility: access is not open to all. Requires a valid Google Account, a legitimate business reason, a Google Cloud project, and a business website. Source: https://developers.google.com/my-business/content/overview.
- Quota: developer reports say new projects can start at 0 requests per minute and need a quota-increase request through the GBP API contact form. One third-party guide cites 300 QPM after approval, but the official limits page cached date is 2025-08-29 [U].
- Review replies are moderated: Google's release notes expose `ReviewReplyState` (PENDING, APPROVED, REJECTED). A reply is public only after approval. A later update exposes `PolicyViolation` on rejected replies. Source: https://developers.google.com/my-business/content/review-data (review-data page) and Google's latest-updates page [partly verified via search snippet, U for exact dates].
- Posts (Local Posts) and review reads are in the Business Profile APIs. Exact endpoint names [U].
- Costs: no per-call fee found [U].

### Google Ads API and Performance Max

- The Google Ads API is available with a developer token. Access level (Test, Basic, Standard) controls volume. Basic access requires an application [U]. Source: https://developers.google.com/google-ads/api/docs/start.
- Performance Max campaigns can be created and managed through the API [U]. Local campaigns need a Google Business Profile link and location assets [U].
- Costs: the API itself has no fee found [U]. Client pays ad spend.

### Unified posting APIs (Ayrshare)

- Ayrshare pricing per the official pricing page (cited via search, verified against secondary summaries): Premium $149/mo, Launch $299/mo, Business from $599/mo, Enterprise custom. Business requires a minimum profile count [U]. Source: https://ayrshare.com/pricing/.
- Conclusion: a single-client agency does not justify these tiers. Direct APIs (Meta, TikTok, GBP) cost nothing per post but require each app's approval. Use Ayrshare only if the approval queue becomes the bottleneck.

### Posting limits summary

| Platform | Key limit | Source status |
|---|---|---|
| Instagram | 100 API posts per 24h | Official (fetched) |
| TikTok | Unaudited = private posts only | Official (fetched) |
| GBP | Quota approval gate, moderated replies | Official docs plus release notes [U for numbers] |
| Meta Marketing API | Advanced access per permission via App Review | Official (fetched) |

---

## 3. Retention channels

### SMS (Twilio, Canada and US)

Canada (from https://www.twilio.com/en-us/sms/pricing/ca, fetched):
- Long code outbound: $0.0083 per segment. Inbound: $0.0083.
- Toll-free outbound: $0.0083 per segment.
- Carrier fees (long code, outbound per segment): Bell and Virgin $0.0087, Freedom $0.0067, Rogers and Fido $0.0084, Telus $0.0073, Videotron $0.0067, all other carriers $0.0064.
- All-in Canadian long code: about $0.0147 to $0.0170 per segment. Plan at $0.017.
- Prices may change and carrier fees may apply (Twilio's own note).

United States (from https://www.twilio.com/en-us/sms/pricing/us and search snippets):
- Base long code outbound about $0.0083 per segment [U, third-party blogs cite this; confirm on Twilio page].
- Carrier fees vary by carrier, for example AT&T about $0.0035 and T-Mobile about $0.0045 per segment (Twilio support article, T-Mobile change January 2026) [partly verified].
- 10DLC registration: brand and campaign fees apply. One third-party guide cites $4.50 or $46 per brand, $15 per campaign vetting, and $1.50 to $10 per campaign per month [U].
- Number rental: about $1.15/mo for a long code [U].

Note: this stack targets Canadian shops first. US SMS must follow 10DLC registration and TCPA consent rules [U, from prior knowledge].

### Email

- No email vendor price was verified in this pass. Assume a shared transactional and marketing email plan at about $20 to $50/mo across all clients, which allocates to about $2 per client at 10 to 25 clients [U, assumption].

### Apple Wallet and Google Wallet passes (loyalty without an app)

- Apple Wallet: creating a Pass Type ID and signing certificate requires an Apple Developer Program membership at $99/year (per Apple's enrollment page as reported by search results, read 3 Oct 2026). Source: https://developer.apple.com/wallet/ (overview fetched; fee confirmed via search snippet) [partly verified]. The Pass Type ID is permanent, so choose the naming scheme carefully. Passes can be pushed to and updated by the issuer.
- Apple's fee waiver applies only to nonprofit, educational, or government entities.
- Google Wallet: passes are issued via a Google Wallet API issuer account. Generic passes require issuer onboarding. Source: https://developers.google.com/wallet/generic (fetched). Fees for issuer accounts [U, none found in this pass].
- Model: one issuer account for DealJo, one Pass Type ID, one generic pass template per shop (shop logo, colours, points). Costs are fixed, so amortize across clients.

### Consent and CASL (Canada)

Primary source: Canada's anti-spam legislation at https://fightspam.gc.ca/eic/site/030.nsf/eng/00293.html (fetched). Rules below are [U] unless noted, because the specific provisions were not read line by line in this pass. Confirm with CRTC guidance and counsel before launch.

- Commercial electronic messages (CEMs) require consent, sender identification, and a working unsubscribe mechanism. Unsubscribe requests must be honoured within 10 business days [U].
- Express consent: no time limit. Must be obtained by an opt-in that identifies the sender and purpose. Recommended path for a loyalty sign-up page: an unticked checkbox with clear purpose, recorded with time, IP, page and wording [U].
- Implied consent: from an existing business relationship. A purchase creates implied consent for two years from the purchase date. Renewed by each new transaction [U, secondary sources, including law-firm blogs].
- Inquiries create implied consent for six months from the inquiry [U].
- Consent belongs to the sender (the shop). DealJo must keep an auditable record of each subscriber's consent source, and the shop must be the named sender [U].
- Penalties and enforcement: administrative monetary penalties apply [U, from prior knowledge].

Design rule: capture express consent at sign-up. Use the purchase trail only as a backstop, and set a dated expiry in the consent record.

---

## 4. AI content disclosure and advertising standards

### Platform labels

- YouTube: creators must disclose realistic altered or synthetic content through the AI disclosure survey. YouTube also auto-applies AI labels when content has C2PA metadata or when internal systems detect AI generation. Creators can change most automatic labels, but not labels from YouTube's own GenAI tools, C2PA content, or manual reviews. Source: https://support.google.com/youtube/answer/14328491 (fetched).
- TikTok: creators can toggle "AI-generated content" for content that is wholly or significantly AI-made. TikTok may auto-label content through detection or Content Credentials. Secondary sources say auto labels cannot be removed by the creator [U]. Ads with realistic AI content need a disclosure before running, reportedly effective July 21, 2026 [U, secondary]. Official TikTok help page did not load.
- Meta: AI info label for AI-generated and AI-edited content. Ads: secondary sources report mandatory AI disclosure on Facebook and Instagram ads with automatic labels when C2PA metadata is detected [U]. Instagram renamed its AI creator label to "AI-generated profile" and will reduce reach for AI personas that skip the label, reportedly from August 31, 2026 [U]. Meta's official pages returned 404 in this pass. Check https://developers.facebook.com/ and the Meta newsroom.
- EU: AI Act Article 50 transparency duties reportedly apply from August 2, 2026 [U].

### Advertising standards (Canada)

- Ad Standards spokesperson (Daily Hive, October 2026): Canada has no dedicated framework for AI-generated advertising. Existing law applies regardless of AI use, including the Competition Act's misleading-advertising provisions and the Canadian Code of Advertising Standards. A disclaimer that an image is AI-generated does not necessarily fix a misleading impression, including for food. Source: https://dailyhive.com/vancouver/ai-ads-metro-vancouver-legal-standards [secondary, U].
- Ad Standards Influencer Marketing Disclosure Guidelines (updated October 2025): disclose content generated or significantly altered with AI (for example #MadeWithAI). Filters or AI must not produce misleading or exaggerated claims. These rules target influencer content [U, secondary].
- Food and Drugs Act applies to food labelling and claims. Image-based misrepresentation of a food product can also fall under Competition Act misleading-representation rules [U, from prior knowledge].
- US reference point (not Canada): FTC Section 5 covers deceptive AI-generated imagery, including enlarged or altered product photos. The FTC's "Operation AI Comply" focuses on deceptive claims [U, law-firm commentary]. New York's synthetic performer disclosure law is cited as taking effect around June 2026 [U].

### Operating rules for DealJo content (recommended)

1. AI may generate backgrounds, ambience, transitions, and text cards. AI must not generate or alter the dish, drink, or product the shop sells.
2. Every AI-generated or AI-edited asset carries the platform's disclosure toggle or label, and the caption says so when it is significant.
3. Never publish an image or video of a menu item that the shop cannot serve at that size and appearance.
4. Keep a per-asset record: source footage, generation tool, prompt, approval, and disclosure status.
5. Do not generate people who look like the shop's staff or customers without a signed likeness release.

---

## 5. Monthly variable cost to serve one client

### Assumptions (both tiers)

- Currency: USD. Canadian pricing and CAD conversion are not modelled.
- Subscribers in the retention list: 1,000 at $299 tier, 2,500 at $1,499 tier.
- AI video generation cost includes three takes per hero clip (retakes). Veo 3.1 Fast at $0.12/s for 1080p. Clip length 8 seconds.
- Voiceover: about 400 characters per video at ElevenLabs Flash $0.04 per 1K characters.
- Image generation for posts: $0.04 per image [U, assumed].
- LLM and orchestration (copy, review replies, scheduling): $5 (299) and $15 (1,499) [U, assumed].
- Compute, storage, transcoding, and hosting for the mobile page: $10 and $15 per client [U, assumed].
- Posting, ads API, and review APIs: no per-call fee assumed. Client pays ad spend.
- SMS at $0.017 per segment (Canada all-in, upper end of carrier-fee range). Number rental $1.15.
- Email: $2 per client.
- Landing page hosting: $5 per client.
- Wallet pass: fixed costs amortized to about $1 per client.
- Human time at the $299 tier: 0.5 h of exception handling at $25/h offshore (USD). At the $1,499 tier: 6 to 10 h of human time, scenario rates below.

### Tier A: $299/mo (fully automated, 12 to 20 videos)

Volume used: 16 videos (4 AI hero clips, 12 UGC-edited), 24 posts, 2 ad campaigns managed by the system, review replies (about 30), 2 retention campaigns to 1,000 subscribers.

| Line item | Math | Cost |
|---|---|---|
| AI hero video (Veo 3.1 Fast) | 4 clips x 3 takes x 8 s x $0.12/s = $11.52 | $11.52 |
| UGC auto-edit (captions, crop, music) | 12 clips x $0.50 (assumed tool share) | $6.00 |
| Voiceover | 16 x 400 chars = 6,400 chars = 6.4 x $0.04 = $0.26, rounded up for re-generations | $1.00 |
| Post images | 24 x $0.04 = $0.96, rounded up for re-generations | $1.20 |
| LLM, orchestration | Assumed | $5.00 |
| Compute, storage, hosting | Assumed | $10.00 |
| Review replies (LLM) | Included above, rounded | $1.00 |
| SMS | 2 campaigns x 1,000 = 2,000 segments, plus 500 transactional/loyalty = 2,500 x $0.017 = $42.50 | $42.50 |
| Number rental | 1 long code | $1.15 |
| Email | Assumed share | $2.00 |
| Landing page hosting | Assumed share | $5.00 |
| Wallet pass amortized | Assumed | $1.00 |
| Human exception handling | 0.5 h x $25 | $12.50 |
| Total variable cost | Sum of above | $99.87 |

Revenue: $299.00
Gross margin: ($299.00 - $99.87) / $299.00 = 66.6%
Gross margin excluding human time: ($299.00 - $87.37) / $299.00 = 70.8%

Sensitivity: if the 0.5 h of human handling rises to 2 h at $25/h, cost is $137.37 and margin falls to 54.1%. Check the human-handling assumption against the $299 tier's "fully automated" promise.

Note: ad spend is billed to the client and is not in this cost.

### Tier B: $1,499/mo (70% automated, 30% human; 6 to 10 h human time)

Volume used: 30 videos (8 AI hero clips, 22 UGC-edited, 3 avatar explainers), 40 posts, 2 ad campaigns, review replies (about 60), 3 retention campaigns to 2,500 subscribers.

| Line item | Math | Cost |
|---|---|---|
| AI hero video | 8 clips x 3 takes x 8 s x $0.12/s = $23.04 | $23.04 |
| UGC auto-edit | 22 x $0.50 | $11.00 |
| Avatar explainers (HeyGen, midpoint) | 3 videos x 2 min x $3/min [U range $1 to $6] | $18.00 |
| Voiceover | 30 x 400 chars = 12,000 chars = $0.48 at $0.04 per 1K, rounded up to cover avatar narration | $3.00 |
| Post images | 40 x $0.04 | $1.60 |
| LLM, orchestration | Assumed | $15.00 |
| Compute, storage, hosting | Assumed | $15.00 |
| Review replies (LLM) | Assumed | $2.00 |
| SMS | 3 campaigns x 2,500 = 7,500 segments x $0.017 | $127.50 |
| Number rental | 1 long code | $1.15 |
| Email | Assumed share | $5.00 |
| Landing page hosting | Assumed share | $5.00 |
| Wallet pass amortized | Assumed | $1.00 |
| Subtotal, tool and platform costs | Sum above | $228.29 |

Human time options (added to subtotal):

| Scenario | Hours | Rate | Human cost | Total variable | Gross margin |
|---|---|---|---|---|---|
| Offshore, low | 6 h | $18/h | $108 | $336.29 | 77.6% |
| Offshore, mid | 8 h | $18/h | $144 | $372.29 | 75.2% |
| Canadian, low | 6 h | $50/h | $300 | $528.29 | 64.8% |
| Canadian, mid | 8 h | $50/h | $400 | $628.29 | 58.1% |
| Canadian, high | 10 h | $50/h | $500 | $728.29 | 51.4% |

Revenue: $1,499.00 per month.
Gross margin formula: ($1,499.00 - total variable) / $1,499.00.

Headline: at the $1,499 tier, a blended offshore rate gives about 75% gross margin, and a Canadian rate with 8 hours gives about 58%. The $1,499 tier only holds above 50% margin when human time stays near 10 h or less at Canadian rates. Human time is the swing factor.

Price note: the $999 to $1,999 range has human time as the biggest cost. The 70/30 split is the lever to watch, since each additional human hour at Canadian rates costs about $50 and reduces margin by about 3.3 points on $1,499.

### Cost risks not modelled

- SMS volume is the largest variable cost. Subscriber counts above 2,500 per client scale linearly.
- Video generation prices are the least certain input. Veo, Runway, and HeyGen figures are conflicting across sources. A 2x price error changes Tier B by about $25.
- Ayrshare or another unified posting API would add $149 to $599 per month if adopted (see section 2).
- Carrier fee changes (Twilio notes possible changes) and 10DLC fees in the US.
- App review and audit costs (developer time, not API fees): TikTok audit and Meta Advanced Access.

---

## 6. Open items before pricing is final

1. Confirm the Veo 3.1 model IDs and per-second prices on https://ai.google.dev/gemini-api/docs/pricing, and whether the preview endpoints have been replaced.
2. Confirm Runway per-model credit rates on https://docs.dev.runwayml.com/guides/pricing/ (the official page was fetched; per-model rates were from search).
3. Get Kling, Luma, HeyGen, and Creatify API rates from each vendor's sales or billing page.
4. Confirm TikTok client audit timeline and cost (https://developers.tiktok.com/application/content-posting-api).
5. Confirm Meta App Review requirements for the Pages, Instagram, and Ads permissions needed.
6. Request GBP API access and quota. Verify approval timing.
7. Get Canadian counsel to confirm CASL consent rules and the sender obligations for DealJo as a platform.
8. Confirm Twilio Canadian and US all-in SMS rates on the live pricing pages, including 10DLC fees.
9. Confirm Apple Developer and Google Wallet issuer costs.
10. Confirm the AI disclosure rules on Meta's and TikTok's live Help Centers.

---

## Sources

Primary, fetched in this pass:
- https://developers.facebook.com/docs/graph-api/reference/page/feed/
- https://developers.facebook.com/docs/marketing-api/overview/authorization
- https://developers.facebook.com/docs/instagram-platform/content-publishing
- https://developers.tiktok.com/doc/content-posting-api-get-started
- https://developers.tiktok.com/doc/content-posting-api-reference-direct-post
- https://developers.google.com/my-business/content/overview
- https://developers.google.com/my-business/content/review-data
- https://developers.google.com/google-ads/api/docs/start
- https://support.google.com/youtube/answer/14328491
- https://ayrshare.com/pricing/
- https://www.twilio.com/en-us/sms/pricing/ca
- https://www.twilio.com/en-us/sms/pricing/us
- https://fightspam.gc.ca/eic/site/030.nsf/eng/00293.html
- https://developer.apple.com/wallet/
- https://developers.google.com/wallet/generic
- https://docs.dev.runwayml.com/guides/pricing/
- https://www.heygen.com/pricing
- https://elevenlabs.io/pricing/api
- https://www.synthesia.io/pricing
- https://www.opus.pro/pricing

Secondary (search snippets, cited for figures marked [U]):
- https://benchlm.ai/md/media-pricing/veo.md and https://unifically.com/pt/blogs/veo-3.1 (Veo rates)
- https://magichour.ai/blog/runway-gen-45-pricing (Runway gen4.5 and turbo credits)
- https://costbench.com/changelog/kling-api-plan-added-2026-05/ (Kling pricing change)
- https://www.ayrshare.com/pricing.md and https://www.upload-post.com/ayrshare-pricing/ (Ayrshare tiers)
- https://developer.apple.com/support/fee-waiver (Apple fee waiver)
- https://developer.apple.com/forums/thread/735609 (Apple Wallet membership)
- https://www.twilio.com/en-us/sms/pricing/us (US carrier fees, see fetched page)
- https://support.twilio.com/hc/en-us/articles/44609260499995-T-Mobile-Messaging-Carrier-Fee-Changes-January-2026 (T-Mobile fee change)
- https://getkanal.com/blog/twilio-sms-pricing (10DLC fee estimates)
- https://creatify.ai/blog/arcads-pricing-(2026)-plans-credits-and-what-you-ll-actually-pay (Arcads)
- https://www.layer3labs.io/guides/arcads-pricing (Arcads)
- https://developers.google.com/my-business/content/latest-updates (ReviewReplyState release notes, via search)
- https://www.cinerads.com/blog/ai-ugc-facebook-ad-policy (Meta AI ad policy, secondary)
- https://magichour.ai/blog/instagram-ai-generated-content-labels (Instagram AI labels, secondary)
- https://magichour.ai/blog/tiktok-ai-generated-content-labels (TikTok labels, secondary)
- https://dailyhive.com/vancouver/ai-ads-metro-vancouver-legal-standards (Ad Standards spokesperson on AI ads, secondary)
- https://www.bennettjones.com/Insights/Blogs/2025/12/Canadian-Code-of-Advertising-Standards-for-Influencer-Marketing (Ad Standards influencer guidelines, secondary)
- https://www.mondaq.com/canada/advertising-marketing-branding/738840/canadas-anti-spam-law (CASL, secondary)
- https://help.kimoby.com/casl-compliant-text-messaging-explained (CASL SMS, secondary)
