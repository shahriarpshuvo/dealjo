---page: cover
# DealJo Business Audit and Strategic Recommendation

Prepared for Meherul Mizu, DealJo

Prepared by UpLayer

November 2026

---page: letterhead
# Executive Summary

DealJo set out to give every shop in a neighbourhood one shared reward wallet. Customers would earn DJ Coins at one business, spend them at any other, and cash them out as gift cards. The idea is attractive, the brand is strong, and a substantial product has already been built. After reviewing the product, the market, the competition and the economics, our view is that the business should not continue in its current form.

The model depends on hundreds of merchants and thousands of active customers arriving in the same streets at the same time. Neither side gets value until the other is already there. On top of that, the shared coin creates real costs that the platform carries itself, raises regulatory questions in Canada, and asks merchants to fund rewards that customers then spend at other shops. Calgary alone would need roughly 190 to 250 paying merchants just to break even, which is close to the entire realistic market for the city.

We recommend that DealJo pivots to a single-sided product: **a loyalty and growth platform for independent shops that live on repeat customers.** It plugs into the point-of-sale system a shop already uses and adds loyalty rewards, automated email and SMS, push notifications through Wallet passes, review generation and upsell campaigns. It is valuable to the very first shop that installs it, it is sold through point-of-sale app marketplaces rather than door to door, and most of the existing build carries over.

The recommended pricing is Free, Grow at $89 a month, Pro at $249 a month and Custom for larger groups. All prices in this report are in US dollars unless stated otherwise.

The rest of this report explains how we reached this view, what we found in the product itself, every risk we see in the new direction together with how we would address it, and a practical plan for the first year.

# Scope and Approach

We reviewed the public website at dealjo.com, the admin portal at app.dealjo.com, the public API, and the seed data documentation shared with us. We then researched the market, competitors, customer profiles, unit economics and distribution through public sources, including Statistics Canada, ISED, the US Census, the UK Office for National Statistics, company pricing pages, investor reports and industry studies. The merchant and customer portals were not reviewed, and we did not have access to the source code, so the technical findings are limited to what can be observed from the outside. Figures from third-party summaries are treated as estimates, and the assumptions behind every projection are listed in the appendix.

---
# DealJo Today

DealJo is positioned as a neighbourhood loyalty network, launching first in Kensington, Calgary. The website promises one wallet for every local shop, coins that can be spent anywhere in the network, cash-out to gift cards, and a strong privacy stance. A waitlist is live.

Behind the website sits a complete platform. Customers earn coins by scanning a merchant's QR code within 100 metres of the shop or by uploading a receipt. Merchants pay $99 a month for Tier 1 or $199 for Tier 2, receive 50,000 or 100,000 complimentary coins every month (worth $50 and $100), and can buy more. Tier 2 adds paid offers with pre-order pick-up, on which DealJo charges a 2.5% service fee. Customers can redeem once they hold 10,000 coins ($10) and cash out to a gift card from 20,000 coins ($20).

All of the activity in the system today is seed data. The Stripe price identifiers for both subscription tiers are empty, which means no merchant has yet been able to pay. The business is, in practice, pre-launch.

# Technical Audit

### What has been built

The product is a Next.js web application served through Cloudflare, backed by a Python API (named "dealjo-vint-backend", version 0.1.0) exposing 196 operations. There are three portals: customer, merchant and admin. The admin portal alone has 23 sections, covering merchants, customers, offers, promos, broadcasts, orders, claims, wallets, cash-outs, redemptions, referrals, coin expiry, monthly allotments, billing sweeps, income, disputes, appeals, location requests, analytics, leaderboards, platform settings and an audit log.

### What looks good

The engineering is careful in several places. Security headers are configured properly on every domain, including strict transport security, frame protection and a locked-down content security policy on the API. Every protected API call requires a bearer token. The only open endpoints are the ones that should be open, such as login, sign-up, the public offers list and payment webhooks. Errors carry request identifiers for tracing. Every economic rule, from coin value to cash-out thresholds, is a setting an admin can change without a release, and each change is written to the audit log. Background jobs such as monthly allotments are idempotent, so running them twice does no harm. Fraud controls are well thought through: rotating QR codes, a geofence, a daily earn limit, manual review of a customer's first cash-out and identity checks above a yearly threshold. The admin screens explain each rule in plain language, which is rare at this stage.

### What does not look good

- **A broken core screen.** The admin Merchants list failed on every load during our review. In the browser the request returned a server error, and when we tested the same address directly, the API redirected it to an insecure `http://` address, which a browser will not follow. The most likely cause is a server setting that ignores the HTTPS information passed on by the proxy. It should be quick to fix, but today the most important admin screen is unusable.
- **The API map is public.** The full API documentation is open on the production server, listing all 196 operations. It should be disabled or protected before launch.
- **Effort is weighted towards internal tooling.** 73 of the 196 operations, more than a third, exist only for the admin portal. A great deal has been built for operating the platform before there is a platform to operate.
- **Complexity ahead of customers.** Disputes, appeals, KYC thresholds, billing sweeps and leaderboards are features for a platform with thousands of users. Each one adds code to maintain and slows down change, before a single merchant has signed up.
- **Confusing labels and slow screens.** The Analytics page reports 12,133 "active subscriptions" against 3,020 customers, which reads as a count of customers following merchants rather than paid subscriptions. Several admin lists take a few seconds to load.
- **Smaller issues.** Settings are labelled with raw internal names, the internal name "Vint" appears alongside "DealJo", and the seed data documentation no longer matches the live data.

A detailed technical audit, covering code quality, architecture, tests, database design and infrastructure, would require access to the source code.

---
# The Market and the Competition

Calgary has about 1.56 million people and 57,897 businesses with employees. Applying national sector shares, we estimate around 5,200 independent merchants in the city that suit a loyalty product. At DealJo's current blended price of about $119 a month, even full adoption would produce around $7.5 million a year. A realistic 5% share is about 260 merchants. The opportunity in any one city is therefore modest, and growth means repeating the hardest part of the model, building density on both sides, city after city.

Canadians are heavy loyalty users, with around 15 programs each according to Bond's 2026 research. We found no shared-wallet product for independent shops in Calgary. The closest local presence is Calgary Co-op's app, built by Lobyco, with more than 100,000 members, which already holds the local loyalty habit.

History is less encouraging. Plenti, American Express's coalition program, closed in 2018 after its anchor partners left. Air Miles' parent company went through bankruptcy in 2023 after losing major grocery partners, and the Canadian program was sold to BMO. Belly, which signed around 500 Chicago merchants with an in-store tablet, later moved away from independents altogether. Ritual, a Toronto order-ahead app that raised around $70 million, wound down and moved its team to Shopify in 2025. Each of these shows how expensive it is to build and hold a merchant network.

On price, standalone loyalty tools cost between $15 and $79 a month, and Square includes loyalty from about CAD 60 a month inside the system merchants already use. DealJo's $99 entry tier sits above all of them, for a product whose main promise only becomes valuable once the network is large.

# Key Challenges of the Current Model

### Both sides have to arrive at once

A customer will not install an app with no shops nearby, and a shop will not pay $99 a month for a program with no customers. Our research suggests one walkable strip needs 12 to 20 merchants and 300 to 500 active customers before either side sees real value, which could take six to nine months and CAD 60,000 to 120,000 per neighbourhood. The original model also required a customer app, because one wallet shared across every shop needs a single place to live, which adds an install step at exactly the moment a customer is least committed.

### Merchants are the hard side, and they are sold in person

Every merchant needs a visit, staff training, a QR stand at the till and a change of habit. There is no self-serve shortcut, and each new neighbourhood starts from zero.

### The shared coin works against merchants

When a customer earns coins at one shop and spends them at another, the second shop gives away value and receives nothing in return. The system has no settlement between merchants. The feature that makes the wallet attractive to customers is the feature most likely to make merchants hesitate.

### Free coins become the platform's cost

Each Tier 1 merchant receives $50 of coins a month against a $99 subscription. Whenever customers cash those coins out, DealJo pays for the gift card. Depending on how many coins are cashed out, this consumes between roughly 10% and 50% of subscription revenue.

### Rewards arrive too slowly

At the minimum award of $0.50 per visit, a customer needs around 20 visits to redeem anything and around 40 to cash out $20. For a weekly coffee, that is months of silence before the program feels rewarding.

### Regulation is unresolved

Coins that can be spent across many merchants and cashed out may fall under Canada's Retail Payment Activities Act, supervised by the Bank of Canada, and possibly FINTRAC rules for money services. Alberta's gift card rules prohibit expiry, which may conflict with coins expiring after twelve months of inactivity. These points need a Canadian legal opinion before any launch.

### The economics only work at a scale that is hard to reach

After replacing merchants who leave, each paying merchant contributes roughly $50 to $70 a month. With even a lean team, break-even requires around 190 to 250 paying merchants in Calgary, about 4% to 5% of every eligible independent in the city. Our three-year scenarios lose between $740,000 and $870,000, largely because merchants arrive slowly while costs do not.

---
# Directions We Considered

Before settling on our recommendation, we worked through an alternative in detail: turning DealJo into an AI-driven demand generation service for restaurants and shops. The platform would have produced short videos from each shop's own footage, run its social media and ads, and managed retention campaigns, priced from $299 to $1,999 a month.

The direction solved the two-sided problem, since one shop alone would get value, and the margins looked healthy on paper. We set it aside for three reasons. First, the higher tiers depended on human strategy and editing time, and human time grows with every new client, so the business would scale like an agency rather than a software company. Second, the space is led by well-funded players such as Owner.com, reportedly valued at around $2.3 billion in 2026, and Popmenu, both already bundling AI marketing for restaurants. Third, AI-produced food and product content carries reputational and advertising-law risk if it misrepresents what a shop actually sells.

What this work clarified is that the real problem for small shops is not a missing coin. It is keeping customers engaged between visits and bringing them back. The recommendation that follows keeps that insight and delivers it as software.

---
# Our Recommendation

## DealJo as a loyalty and growth platform for independent shops

We recommend that DealJo becomes a focused, complete loyalty and growth product for any independent business that lives on repeat customers: salons and barbers, gift shops, fashion boutiques, cafés, bakeries, laundries, pet stores, florists and similar. It is one product. The website presents it through use cases for each type of business, so a salon owner and a bakery owner each see themselves in it.

DealJo does not replace the shop's point-of-sale system. It connects to it, reads purchases and customers, and adds the layer the point-of-sale system does poorly or not at all:

- **Loyalty rewards.** Points or stamps that customers earn automatically when they pay, with no app to download.
- **Email and SMS automation.** Welcome messages, win-back messages for customers who have not returned, birthday rewards and campaign messages, all triggered by real purchase behaviour.
- **Push notifications through Wallet passes.** The loyalty card lives in Apple Wallet or Google Wallet, and updates and reminders reach the customer's lock screen.
- **Review generation.** After a visit, happy customers are asked for a Google review at the right moment.
- **Upsell campaigns.** Follow-ups after a purchase and suggestions based on what the customer bought.

Each shop also gets a branded mobile page for its customers, on a DealJo address or on the shop's own domain, such as `loyalty.shopname.com`, where customers join, check their rewards and see current offers. Every shop's offers can also appear on a shared directory at `dealjo.com/offers`.

## Why this works

The product is valuable to the first shop that installs it. There is no network to build before anyone benefits, so the two-sided problem disappears. A customer app becomes optional rather than required: in the original model it was needed because one wallet served every shop, and now each shop's customers use a web page and a Wallet pass without installing anything. Because rewards are funded and redeemed by the same shop, there is no coin leakage, no cash-out liability and no exposure to payment regulation. And because DealJo reads real purchase data from the point-of-sale system, every campaign can be measured against actual repeat visits and spend.

## Pricing

| | Free | Grow, $89/mo | Pro, $249/mo | Custom |
| --- | --- | --- | --- | --- |
| Loyalty, QR check-in, Wallet pass | Yes | Yes | Yes | Yes |
| Branded customer page | DealJo address | DealJo address | Own domain | Own domain |
| Members | Up to 250 | Unlimited | Unlimited | Unlimited |
| Point-of-sale connection | No | One system | One system | Multiple |
| Automated email flows | No | Yes | Yes | Yes |
| SMS per month | None | 500 | 2,000 | Custom |
| Review generation, referrals | No | Yes | Yes | Yes |
| Upsell campaigns | No | No | Yes | Yes |
| Locations | 1 | 1 | Up to 3 | 4 or more |
| Support | Help centre | Email | Priority | Dedicated onboarding |

SMS allowances stop at the limit by default, and extra messages are bought openly rather than billed after the fact. Unexpected overage charges are one of the most common complaints about competing products.

## Positioning

This is a crowded category, and we do not claim otherwise. Kangaroo Rewards, based in Montreal, offers plans at roughly $79, $199 and $349. Marsello combines loyalty, email and SMS for physical retail. Stamp Me, SwipeSimple, Revetize, Square Loyalty, Smile.io and Lightspeed's own loyalty all compete for the same merchants, and Podium and Birdeye lead on reviews at $299 to $599 a month.

DealJo wins on execution rather than on a new idea. Merchant reviews of these tools return to the same complaints: surprise bills, annual contracts that renew automatically, slow support, rewards that fail at the till, and products that only work with one point-of-sale system. DealJo's position answers each of them: everything in one product, a flat price, no contracts, no surprise bills, set up in minutes, and compatible with several point-of-sale systems. Canada-first is an advantage too, as Kangaroo is the most established Canadian competitor we found.

## Market size

Across ten repeat-customer categories, there are roughly 370,000 businesses with employees in the United States, 39,000 in Canada and 91,000 in the United Kingdom, before counting Canadian and British cafés or Australia. Assuming paying shops split three to one between Grow and Pro, the average revenue per paying shop is about $129 a month.

| Layer | Basis | Annual revenue |
| --- | --- | --- |
| Total market | About 500,000 shops in the US, Canada and the UK | About $775 million |
| Serviceable market | Independent shops on supported point-of-sale systems, about 40% | About $310 million |
| Year three target | 2,000 paying shops | About $3.1 million |

## Unit economics

At $129 a month, the main costs per paying shop are SMS (about $9 at typical usage, at around $0.017 per Canadian message), payment processing (about $4), hosting and email (about $4) and support (about $5). That leaves a gross margin of around 80%. Shopify takes no revenue share on an app's first $1 million of lifetime revenue and 15% after that, while other marketplaces may take up to 30%. At a monthly churn of 4%, a typical paying shop stays about two years and generates around $2,500 in gross profit. If the cost of winning a shop stays below $400, each shop returns more than six times its acquisition cost. We use a lower acquisition cost here than for the original model ($700) because shops arrive through marketplace listings and self-serve sign-up rather than in-person sales, but this is the assumption most worth testing early.

To compare the two models fairly, we apply the same break-even test used earlier. After replacing shops that leave, each paying shop contributes about $87 a month at a $400 acquisition cost, or about $75 at $700.

| Annual operating cost | Paying shops to break even ($400 to win a shop) | Paying shops to break even ($700 to win a shop) |
| --- | --- | --- |
| $150,000 | About 145 | About 165 |
| $250,000 | About 240 | About 280 |
| $400,000 | About 385 | About 445 |

These numbers are in the same range as the original model's. The difference is where they come from. The original model needed its break-even merchants inside one city, packed into walkable strips, and could only grow by rebuilding that density city by city. The recommended model can draw its first few hundred shops from any city in Canada, the United States and the United Kingdom through the same marketplace listing, and every one of them gets value on its first day.

| Scenario | Paying shops, end of year 1 / 2 / 3 | Annual recurring revenue at end of year 3 |
| --- | --- | --- |
| Conservative | 60 / 250 / 700 | About $1.1 million |
| Base | 150 / 700 / 2,000 | About $3.1 million |
| Strong | 300 / 1,500 / 4,000 | About $6.2 million |

---
# Risks and Challenges, and How We Would Address Them

No direction is free of risk. Below is every risk we identified in the recommended direction, grouped by theme, with the response we would build into the plan.

## Competition and positioning

### A crowded market

Kangaroo, Marsello, Square, Stamp Me and others already sell loyalty with messaging. *Response:* compete on how the product feels to use rather than on feature count. A flat price, no contracts, hard limits on SMS spend, setup in under fifteen minutes and dependable redemption at the till are things competitors are criticised for getting wrong.

### Point-of-sale companies with their own loyalty

Square and Lightspeed sell native loyalty to the same merchants DealJo would reach through their marketplaces. *Response:* lead with Shopify POS and Clover, where native loyalty is weaker or absent, and position DealJo as the complete growth layer (messaging, reviews, upsell and reporting), not loyalty alone.

### Restaurant-focused rivals

Owner.com and Popmenu are large and well funded. *Response:* DealJo does not sell websites or online ordering, so it does not compete with them head on. Food businesses are one use case among many, not the core market.

### Salons already have loyalty in their booking software

Most salons and barbers run on booking platforms such as Fresha, Vagaro or Booksy, several of which include loyalty, and these platforms are harder to integrate with than retail point-of-sale systems. *Response:* salons start on DealJo's QR check-in, which works without any integration, and a booking-platform integration follows once retail integrations are proven.

### A broad audience can dilute the message

Selling to every kind of shop risks speaking to none of them. *Response:* keep one product but market it by use case, with dedicated pages, templates and default campaigns for salons, cafés, boutiques and other categories, so each owner sees a product built for them.

## Distribution and growth

### Dependence on app marketplaces

Marketplace rules, fees of up to 30% and ranking changes are outside DealJo's control. *Response:* integrate with several point-of-sale systems over time, sell directly from the DealJo website as well, and keep the customer relationship and billing in DealJo where marketplace terms allow.

### Free users rarely convert

Only around 3% to 5% of free users typically upgrade in self-serve software. *Response:* the free tier exists to start relationships, not to carry the business. It is capped at 250 members with no automation, every new shop gets a 14-day trial of Pro, and the dashboard prompts upgrades with the shop's own data, for example how many customers have not returned in 30 days.

### Small businesses cancel often

Monthly churn of 3% to 5% is typical, and higher among the smallest shops. *Response:* make the value visible every month with a report of repeat visits and revenue from returning customers, offer a discount for annual plans, and help each shop launch its first win-back campaign in its first week.

### Low prices need volume

At $89 a month, support time can quickly erase the margin. *Response:* self-serve onboarding, a thorough help centre and in-product guidance carry most of the load, with human time reserved for Pro and Custom customers.

## Product and delivery

### Integration upkeep

Point-of-sale APIs change, and each integration needs maintenance. *Response:* start with one or two systems, build a single integration layer that the rest of the product talks to, and join each platform's partner program for early notice of changes.

### Proving results

Merchants pay for outcomes they can see. *Response:* because DealJo reads purchase data directly from the point-of-sale system, results are measured in actual repeat visits and spend. This also removes the earlier difficulty of tracking sales that do not pass through DealJo.

### Unexpected SMS costs

Messaging is the largest variable cost and the most common source of billing complaints in this category. *Response:* fixed monthly allowances that stop at the limit, clear pricing for extra messages and a usage meter in the dashboard.

### The existing build carries complexity

*Response:* remove what the new model does not need before adding anything new, as set out in the plan below.

## Compliance and trust

### Messaging consent

Canada's anti-spam law (CASL), US rules on text messaging (TCPA and carrier registration) and UK rules (PECR) all require proper consent. *Response:* consent is captured when a customer joins, with time and source recorded, and every message carries an unsubscribe option. Compliance becomes a selling point rather than a burden.

### Privacy claims

DealJo's promise never to sell customer data must hold up under Canadian, Alberta and UK privacy law. *Response:* a privacy review before launch, with customer data owned by each shop and processed by DealJo on its behalf.

### Data we could not verify

Some competitor prices and market figures come from third-party summaries. *Response:* every figure the pricing depends on is confirmed with the vendor or primary source before launch.

---
# The Path Forward

## How to pivot from the current build

Much of what has been built carries straight over, including the loyalty engine, QR check-ins, offers, promos, broadcasts, referrals, customer profiles, the merchant dashboard, the admin portal and the fraud controls.

Some parts should be retired because the new model does not need them: coins shared across merchants, gift card cash-out and the Tremendous integration, coin top-ups and monthly coin allotments, the required customer app, and the dispute and appeals workflows built for a coalition network. Removing them reduces maintenance and regulatory exposure at once.

New work centres on four things: point-of-sale integrations, branded customer pages with Wallet passes, automated email and SMS flows, and review and upsell campaigns.

## The first 90 days

### Weeks 1 to 4: fix and focus

Fix the Merchants screen and the HTTPS redirect, protect the API documentation, connect Stripe billing for the new tiers, and retire the coalition features. Recruit five to ten design partners in Calgary across at least three types of business, for example a salon, a café and a boutique. Most should already use Shopify POS, so they can test the first integration. Partners on other systems start on QR check-in, which works today without any integration.

### Weeks 5 to 10: one complete loop

Build the Shopify POS integration, the branded customer page with Wallet pass, one automated win-back flow and Google review requests. Every step should work end to end for the design partners before anything else is added.

### Weeks 11 to 13: launch

List DealJo on the Shopify App Store, open self-serve sign-up with the new pricing, publish use-case pages for each business type, and turn the design partners' results into case studies.

## The rest of the first year

From month four, add SMS with full consent handling, upsell campaigns and the Pro tier's own-domain customer pages, followed by integrations with Lightspeed Retail and then Clover or Square. Open the United States once US messaging registration is in place, and extend to the United Kingdom and Australia in the second year, along with multi-location support for the Custom tier.

## What success looks like

By the end of the first year, the base case is 150 paying shops, a monthly churn below 4%, at least 30% of trials converting to paid, and a measurable increase in repeat visits for every design partner. Those numbers would confirm the direction and justify investment in growth.

Reaching 150 paying shops in the first year means roughly 500 Pro trials at a 30% conversion rate, or 3,000 to 5,000 free sign-ups at the 3% to 5% rate typical of free plans, or a mix of the two.

# Next Steps

We suggest four immediate actions. First, agree on this direction and the pricing. Second, give us access to the source code so we can complete a detailed technical audit and confirm what carries over. Third, obtain a short legal review covering messaging consent and privacy, now that the payment-regulation question no longer applies. Fourth, start recruiting the first design partners in Calgary.

We would be glad to walk through this report together and help plan the transition.

---
# Appendix: Assumptions and Sources

### Assumptions behind the projections

- Paying shops split three to one between Grow ($89) and Pro ($249), giving about $129 a month on average.
- Monthly churn is 4%.
- The cost of winning a paying shop is below $400.
- About 40% of shops are independent and run a supported point-of-sale system.
- SMS usage averages 60% of each plan's allowance.

For the original model, merchant counts apply national sector shares to Calgary and assume half of businesses are independent. Operating costs of $150,000 to $420,000 a year are our estimate for a small team.

### Principal sources

- **Government statistics:** Statistics Canada business counts (January 2025), ISED Key Small Business Statistics (December 2024), US Census Bureau County Business Patterns (2023), and UK Office for National Statistics business counts (2025).
- **Calgary:** the City of Calgary Kensington Business Improvement Area profile and the Alberta Regional Dashboard business counts.
- **Consumer loyalty:** Bond Brand Loyalty (2026) and Deloitte (2025), as reported in their published summaries.
- **Companies:** pricing pages, app marketplace listings, review sites and investor reports for Owner.com, Popmenu, Kangaroo Rewards, Marsello, Stamp Me, Square, Shopify, Lightspeed, Clover and Toast.
- **Industry analysis:** Sequoia Capital, "Services: The New Software" (2026).
- **Company histories:** news coverage of Plenti, Air Miles, Belly and Ritual.

Regulatory points on payment services, gift cards and messaging consent are drawn from secondary legal summaries and should be confirmed by Canadian counsel. Some competitor prices could only be confirmed through third-party listings and are stated as approximate. All prices are in US dollars unless marked CAD.
