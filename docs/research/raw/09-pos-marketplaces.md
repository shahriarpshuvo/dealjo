# POS and Operations Marketplaces for a DealJo Loyalty and Engagement Add-On

Research date: 2026-11-17. Sources are cited inline. Claims marked [U] are unverified, drawn from secondary or vendor-marketing sources, or not found in a primary source. Platforms not covered are listed at the end.

## Summary

| Platform | Merchant scale (latest found) | Public API for loyalty data | Marketplace economics (verified) | Native loyalty strength | Fit for DealJo ICP |
|---|---|---|---|---|---|
| Shopify POS | POS GMV up 30% YoY in Q3 2026; POS lifetime GMV above $300B [U, sources conflict] | Strong, documented webhooks [U, not fetched] | Keeps 100% of first $1M lifetime app revenue, 85% above | Not verified | High for boutiques and gift shops |
| Lightspeed Retail (X-Series) | About 146,000 customer locations total, Q2 FY2026 | Retail API exists (docs.vendhq.com) [U, not fetched] | Not verified | Not verified | High for boutiques, Canadian |
| Square | Not found for 2026 | Loyalty API and webhooks documented | App marketplace fees not verified | Strong (points per visit, spend, item, or category, including cash sales) | Medium, strong competition and native loyalty |
| Clover | Not found for 2026 | Documented billing for apps | Developer receives 70% of amount collected from merchant | Not verified | Medium, Canada billing supported |
| Toast | About 189,000 locations, Q3 2026 | Partner program is gated (certification, alpha and beta phases) | Not verified (marketplace page blocked) | Restaurant-focused | Low (restaurants) |
| TouchBistro | Not found | Not verified | Not verified | Strong, native loyalty in Canada excluding Quebec | Low (restaurants) |
| Moneris | Not found | Developer portal exists, no marketplace found | Not found | Not verified | Low to medium |
| Helcim | Not found | Payment extension launched Jan 2026 | Not found | No loyalty product found | Low |
| Fresha | 140,000+ businesses (self-reported) | Not verified | Fee on marketplace-acquired new clients [U] | Strong, Client Loyalty add-on | Medium for salons, weak wedge |
| Mindbody | 60,000+ businesses [U] | Not verified | 20% commission on new client bookings through the app [U] | Loyalty tools built in | Medium for salons |
| Vagaro, Boulevard | Not found | Not verified | Not verified | Vagaro CRM supports loyalty [U] | Not verified |

## Ranked recommendation (top 3 to enter first)

1. **Shopify POS.** Strongest combination of fast-growing offline volume, low marketplace take, and developer-friendly billing. Shopify reports that 55% of merchants adding its POS in Q3 2026 were new to Shopify, and that about half of existing merchants in that group had sold only in-store (secondary: [alpha-sense Shopify Q3 2026](https://www.alpha-sense.com/earnings/shop/), [Webull transcript summary](https://www.webull.com/news/15860362194492416)). Revenue share is 0% on the first $1,000,000 USD of lifetime gross app revenue, 15% above that ([Shopify revenue share docs](https://shopify.dev/docs/apps/store/revenue-share)). New public apps use Shopify App Pricing, configured in the Partner Dashboard ([Shopify billing docs](https://shopify.dev/docs/apps/launch/billing)). Caveat: Shopify POS requires a Shopify plan, and the loyalty app count and native loyalty depth are not verified.

2. **Lightspeed Retail (X-Series).** Canadian (Montreal), focused on retail in North America. Lightspeed reported about 146,000 total customer locations and about 92,000 in its "growth engines" (North American retail and European hospitality), up 7% YoY, in Q2 FY2026 (quarter ended Sept 30, 2025). It also has a hospitality Integration Hub with more than 200 third-party apps ([Lightspeed Q2 FY2026 release](https://www.lightspeedhq.com/news/lightspeed-announces-second-quarter-2026-financial-results-and-raises-outlook-for-fiscal-2026/)). The release is about 14 months old. Newer quarters were not fetched. The X-Series API is documented at docs.vendhq.com per the [Lightspeed developer portal](https://developers.lightspeedhq.com/) [U, not fetched]. Partner approval terms and marketplace fees are not verified.

3. **Square, conditional.** Large Canadian small-business base [U, no count found]. Its loyalty product is strong and native, which narrows DealJo's wedge. Square Canada's loyalty page lets sellers reward per visit, per amount spent, per item, or by category, and points accrue on cash purchases too ([Square Canada loyalty FAQ](https://square.com/help/ca/en/article/6382)). Only one loyalty program is allowed per seller account, and it can be active at multiple locations ([Square Loyalty API overview](https://developer.squareup.com/docs/loyalty-api/overview)). Square webhooks are documented: HTTPS POST, 2xx within 10 seconds, notifications usually arrive within 60 seconds ([Square webhooks overview](https://developer.squareup.com/docs/webhooks/overview)). Square's Canadian marketplace already lists loyalty competitors including Incentivio, Craver, Birrdi, Pepper, SpeedETab, and Grubbrr ([Square Canada loyalty page](https://square.com/ca/en/loyalty)). Marketplace fees could not be verified because the developer app-marketplace page returned 404. If Square's native loyalty is judged strong enough, Clover (below) is the alternate third choice.

## Platform detail

### Square
- **Merchants:** No 2026 seller count found. Square's Canadian local economy report (March 2026) found that regulars visiting four or more times a year generate about 6x more annual revenue than one-time visitors ([Square Canada report via Barchart](https://www.barchart.com/story/news/820901/square-report-finds-group-of-loyal-regulars-generates-6x-more-revenue-for-canadas-small-businesses)). This supports DealJo's thesis, and it is also Square's own marketing.
- **API and webhooks:** Documented and open (see above).
- **Marketplace rules and fees:** Not verified. The developer app-marketplace URL returned 404, and the Canadian marketplace page loaded without listing terms.
- **Loyalty apps:** Several listed on the Canadian loyalty page. Count and ratings not gathered.

### Shopify (POS and ecommerce)
- **Merchants and volume:** Q3 2026 (quarter ended Sept 30, 2026): revenue up 32% to about $3.7B, GMV up 29.5% to about $119B, offline GMV up 30% YoY ([ppc.land summary](https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/)). Sources conflict on POS lifetime GMV: one says above $300B, another says above $200B. Treat as [U] until checked against Shopify's investor letter.
- **Revenue share:** Keep 100% of the first $1M USD in lifetime gross app revenue (counted from Jan 1, 2025), 85% above that ([Shopify revenue share docs](https://shopify.dev/docs/apps/store/revenue-share)). A secondary source says developers with $20M or more in prior-year App Store revenue pay 15% from the start [U].
- **Loyalty and app count:** Shopify App Store loyalty category not fetched (the category URL returned 404). Count and ratings not verified.

### Lightspeed
- **Merchants:** See the recommendation above. Retail North American growth engine is the focus.
- **API and approval:** Public developer portal exists ([developers.lightspeedhq.com](https://developers.lightspeedhq.com/)). Partner approval steps not fetched.
- **Marketplace:** Integration Hub with 200+ apps (hospitality). Retail app marketplace terms not verified.

### Clover (Fiserv)
- **Merchants:** No 2026 count found. Clover Q3 2026 revenue grew 1% YoY and gross payment volume grew 11% YoY ([eMarketer on Fiserv Q3 2026](https://www.emarketer.com/content/fiserv-steadies-clover-core-banking--cuts-3-000-roles)). Fiserv is launching "Clover for Enterprise" for multi-location merchants. Stock fell sharply in late 2025 after an earnings miss (secondary).
- **Marketplace economics:** Developers receive 70% of the amount Clover collects from the merchant for an installed app ([Clover monetize docs](https://docs.clover.com/docs/monetizing-your-apps)). Billing is handled by Clover, including prorated charges, trials, and metered billing. Paid apps are limited to specific regions, which include Canada. Payouts arrive by mid-following month. An older Clover community post cites a 30% transaction fee, which conflicts with the 70% figure; the current developer terms (Part 1, section 9.2) should be checked.
- **Loyalty apps:** bLoyal and others are listed. Count not gathered.

### Toast
- **Merchants:** About 189,000 locations after adding roughly 8,500 net new in Q3 2026 (reported Nov 3, 2026), up 21% YoY ([Zacks/Webull summaries](https://www.webull.com/news/15862269284293632), [earningswhispers transcript](https://www.earningswhispers.com/transcript/TOST/Q32026)). Toast operates in all 10 Canadian provinces after entering Quebec (secondary).
- **API access:** Partner integrations go through an approval process: certification call, then alpha and beta phases before production credentials ([Toast integration partnership process](https://doc.toasttab.com/doc/devguide/integrationDevProcess.html)). Standard API access is granted to a location's own staff who hold an active RMS Essentials subscription and the Manage Integrations permission, which is a merchant-by-merchant credential, not a marketplace model ([Toast standard API access requirements](https://doc.toasttab.com/doc/devguide/devApiAccessRequirements.html)).
- **Marketplace:** Toast Marketplace page returned 403. Fees not verified.
- **Fit:** Restaurant POS, so low fit for boutiques and salons.

### Heartland, SumUp, Lightspeed Restaurant, Boulevard
Not researched. No primary sources gathered.

### Moneris (Canada)
- **Ownership:** RBC and BMO agreed in August 2026 to sell Moneris to Francisco Partners for about C$2B (search summary, [U], verify before use).
- **POS products:** Moneris Go Restaurant launched in October 2025 from $30/month, with a KDS add-on at $9/month. Moneris Go Terminal and PIN Pad added February 3, 2026 (secondary, [U]).
- **Developer:** Portal updates and an AI-agent commerce platform launched June 18, 2026 (secondary). No app marketplace or loyalty partner terms were found.

### Helcim (Calgary)
- **Products:** Payment extension launched January 2026 to let merchants add payments to existing software ([Retail Insider](https://retail-insider.com/retail-insider/2026/01/helcim-launches-payment-extension-allowing-merchants-to-integrate-payments-into-existing-software/)). Harvest invoicing integration reported July 2026 [U].
- **Loyalty:** No Helcim loyalty product or integration found. A third-party guide pairs Helcim with Smile.io for loyalty, with no described link [U].
- **Merchants and marketplace:** Not found.

### TouchBistro (Canada)
- **Loyalty:** Vendor FAQ says its loyalty product is available to restaurants in Canada excluding Quebec, and in the US. It integrates with TouchBistro Online Ordering and Marketing ([TouchBistro loyalty page](https://www.touchbistro.com/?p=5275)). This makes native loyalty strong for restaurants.
- **Partnerships:** TD Bank bundle announced November 2024 ([Newswire.ca](https://www.newswire.ca/news-releases/td-integrates-with-touchbistro-to-provide-payment-solution-to-canadian-restaurant-owners-855611066.html)).
- **Adoption figure:** A 2024 vendor report says 29% of Canadian diners are in a loyalty program [U, dated, vendor-sourced].
- **Fit:** Restaurants only. Low fit.

### Fresha (salons, spas, beauty)
- **Businesses:** 140,000+ (March 2026 press release, self-reported).
- **Marketplace:** More than 3M new client connections from the marketplace in 2025, up 28%, and 63% of marketplace clients rebook within 12 months (Fresha blog, self-reported, [Fresha "What's new"](https://www.fresha.com/blog/whats-new)).
- **Loyalty:** Native Client Loyalty add-on, with points for spending, milestones, and referrals ([Fresha marketplace page](https://www.fresha.com/for-business/features/marketplace)). This is a weak wedge for DealJo.
- **Fees:** Third-party comparisons say Fresha charges on marketplace-acquired new clients [U].

### Mindbody and Vagaro
- **Mindbody:** 60,000+ businesses in 130+ countries (2025, secondary) [U]. A competitor blog cites a 20% commission on new client bookings through the Mindbody app [U]. Loyalty tools are built in.
- **Vagaro:** No business count found. Its CRM supports loyalty programs (secondary) [U].

### Boulevard
No counts or marketplace data found. A secondary guide lists it for premium salons and medspas from $143/month [U].

## Gaps and next steps before committing
- Verify Shopify POS loyalty app count and ratings, and whether POS has a native loyalty feature.
- Get Square and Lightspeed marketplace fee terms from the developer agreements.
- Fetch the Clover App Market Developer Terms to resolve the 70% vs 30% conflict.
- Pull current app counts and ratings from each marketplace (Shopify App Store, Square, Lightspeed, Clover) for loyalty and SMS categories.
- Check Shopify's investor letter for the POS lifetime GMV figure.
- Research SumUp, Heartland, Lightspeed Restaurant, and Boulevard, which were not covered.
