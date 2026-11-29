# DealJo Business Audit and Strategic Recommendation

**Prepared for:** Meherul Mizu, Founder, DealJo
**Prepared by:** UpLayer, [hello@uplayer.agency](mailto:hello@uplayer.agency)
**Date:** November 17, 2026

---

## Executive Summary

DealJo was built to give every shop in a neighbourhood one shared reward wallet. Customers would earn DJ Coins at one business, spend them at another, and cash them out as gift cards. The brand is strong and a substantial product already exists. After reviewing the product, the market, the competition and the economics, our view is that DealJo should not launch in its current form.

The shared wallet only works once hundreds of merchants and thousands of active customers are in the same streets at the same time, and neither side sees value until the other is already there. The shared coin also creates costs the platform carries itself, raises payment-regulation questions in Canada/US Market, and asks merchants to fund rewards that customers then spend at other shops. In Calgary alone, the model would need roughly 190 to 250 paying merchants just to break even.

We recommend that DealJo becomes a **repeat-demand engine for local boutique businesses: more returning customers, more revenue, every month.**

Most local businesses do not have a customer acquisition problem as much as a customer return problem. A large share of first-time customers never come back, and regulars drift away without anyone noticing. DealJo connects to the till system a shop already uses, learns how often each customer normally visits, and acts automatically when that pattern breaks or a better moment appears. It converts first visits into second visits, wins back customers before they are lost, fills quiet hours, grows the basket, and turns happy customers into reviews and referrals. Loyalty rewards are one of the levers it uses, not the product. Customers experience it as part of the shop itself: a branded page with no app to install, game mechanics such as streaks and challenges, and offers personalized by AI. Every month, the owner sees how many customers DealJo brought back and how much revenue they spent. More on this later section on this document.

## Scope and Approach

We reviewed the public website at dealjo.com, the admin portal at app.dealjo.com, the public API and the seed data documentation. We then researched the market, competitors, customer profiles, unit economics and distribution using public sources, including Statistics Canada, ISED, the US Census Bureau, the UK Office for National Statistics, company pricing pages, app marketplace listings and investor reports. As we did not have access to the source code, so our technical findings cover what can be observed from outside. Figures taken from third-party summaries are treated as estimates, and every projection assumption is listed in the appendix.

---

## DealJo Today

DealJo presents itself as a neighbourhood loyalty network, launching first in Kensington, Calgary. The website promises one wallet for every local shop, coins that can be spent anywhere in the network, cash-out to gift cards and a strong privacy stance. A waitlist is live.

Behind the website sits a complete platform. Customers earn coins by scanning a merchant's QR code within 100 metres of the shop or by uploading a receipt. Merchants pay $99 a month for Tier 1 or $199 for Tier 2, receive 50,000 or 100,000 complimentary coins every month (worth $50 and $100), and can buy more. Tier 2 adds paid offers with pre-order pick-up, on which DealJo charges a 2.5% service fee. Customers can redeem once they hold 10,000 coins ($10) and cash out to a gift card from 20,000 coins ($20).

All activity in the system today is seed data. The Stripe price identifiers for both subscription tiers are empty, so no merchant has yet been able to pay. In practice, the business is pre-launch.

## Technical Audit

### What has been built

The product is a Next.js web application served through Cloudflare, backed by a Python API ("dealjo-vint-backend", version 0.1.0) that exposes 196 operations. There are three portals: customer, merchant and admin. The admin portal alone has 23 sections covering merchants, customers, offers, promos, broadcasts, orders, claims, wallets, cash-outs, redemptions, referrals, coin expiry, monthly allotments, billing sweeps, income, disputes, appeals, location requests, analytics, leaderboards, platform settings and an audit log.

This is probably because of a demo app but worth mentioning that, security headers are set correctly on every domain, including strict transport security, frame protection and a locked-down content security policy on the API. Protected API calls require a bearer token, and the only open endpoints are the ones that should be open, such as login, sign-up, the public offers list and payment webhooks. Errors carry request identifiers, which makes problems traceable.

Every economic rule, from coin value to cash-out thresholds, is a setting that an admin can change without a new release, and each change is written to an audit log. Background jobs such as monthly allotments are safe to run twice. Fraud controls are well considered: rotating QR codes, a geofence, a daily earning limit, manual review of a customer's first cash-out and identity checks above a yearly threshold. The admin screens explain each rule in plain language, which is uncommon at this stage.

### What needs attention

- **A core screen is broken.** The admin Merchants list failed on every load during our review. 
- **The API map is public.** The full API documentation is open on the production server and lists all 196 operations. It should be disabled or protected before launch.
- **Effort is weighted towards internal tools.** 73 of the 196 operations, more than a third, exist only for the admin portal, and most of the features has not been built out properly yet.
- **Complexity ahead of demand.** Disputes, appeals, KYC thresholds, billing sweeps and leaderboards suit a platform with thousands of users. Each adds code to maintain and slows down change.
- **Confusing labels and slow screens.** A lot of the screens has logics implemented that have not been properly mapped out or think through, results hundreds of edge cases missing the proper implementation.

A detailed technical audit of code quality, architecture, tests, database design, security and infrastructure would require access to the source code. Our assumption would be we are only ~20% there with the implementation, to call it a product that people will pay.

---

## The Market and the Competition

Calgary has about 1.56 million people and 57,897 businesses with employees. Applying national sector shares, we estimate around 5,200 local merchants in the city that suit a shared reward program. At DealJo's current blended price of about $119 a month, even full adoption would produce around $7.5 million a year, and a realistic 5% share is about 260 merchants. Growth beyond that means rebuilding density on both sides, city by city.

Canadians use loyalty programs heavily, with around 15 memberships each according to Bond's 2026 research. We found no shared-wallet product for local boutique businesses in Calgary. The closest presence is Calgary Co-op's app, built by Lobyco, with more than 100,000 members, which already holds much of the local loyalty habit.

History is less encouraging. Plenti, American Express's coalition program, closed in 2018 after its anchor partners left. Air Miles' parent company went through bankruptcy in 2023 after losing major grocery partners, and the Canadian program was sold to BMO. Belly signed around 500 Chicago merchants with an in-store tablet and later moved away from small businesses altogether. Ritual, a Toronto order-ahead app that raised around $70 million, wound down and moved its team to Shopify in 2025. Each of these shows how expensive a merchant network is to build and to keep.

On price, standalone loyalty tools cost between $15 and $79 a month, and Square includes loyalty from about CAD 60 a month inside the system merchants already use. DealJo's $99 entry plan sits above all of them, for a product whose main promise only becomes valuable once the network is large.

## Why the Current Model May Fail 

#### #1 The cold start problem

A customer will not install an app with no shops nearby, and a shop will not pay $99 a month for a program with no customers. Our research suggests a single walkable strip needs 12 to 20 merchants and 300 to 500 active customers before either side sees real value, which could take six to nine months and CAD 60,000 to 120,000 per neighbourhood.

This is the classic cold start problem of two-sided networks, and it is the main reason the current model would fail. Networks like this rarely grow slowly into success. They win through a blitz launch: signing up a large number of merchants in a city at once, subsidising rewards for both sides, and spending heavily on marketing until the network becomes the default before a competitor does. That requires substantial outside capital for every city, before revenue can cover it. A gradual, self-funded launch would leave each neighbourhood stuck below the point where either side sees value, with merchants cancelling before customers arrive.

#### #2 A customer app is unavoidable

A wallet shared across every shop needs one place to live, so the current model cannot work without its own customer app. That app has to be built and maintained on iOS and Android, kept in step with every merchant change, and approved through each app store. Above all, customers have to be persuaded to download it. Most people will not install an app for a coffee shop they visit once a week, and every install has to be bought through marketing or earned at the till by staff who are busy serving. The install step arrives at exactly the moment a customer is least committed, which slows the cold start further and adds a permanent cost that grows with every city.

#### #3 Merchants have to be sold in person

Every merchant needs a visit, staff training, a QR stand at the till and a change of habit. There is no self-serve route, and every new neighbourhood starts from zero.

#### #4 The shared coin works against the merchant

When a customer earns coins at one shop and spends them at another, the second shop gives away value and receives nothing in return. There is no settlement between merchants. The feature that makes the wallet attractive to customers is the one most likely to make merchants hesitate.

#### #5 Free coins become the platform's cost

Each Tier 1 merchant receives $50 of coins a month against a $99 subscription. When customers cash those coins out, DealJo pays for the gift card. Depending on how many are cashed out, this consumes roughly 10% to 50% of subscription revenue.

#### #6 Rewards arrive too slowly

At the minimum award of $0.50 per visit, a customer needs around 20 visits to redeem anything and around 40 to cash out $20. For a weekly coffee, that is months of silence before the program feels worthwhile, and nothing happens in between to keep the customer engaged.

#### #7 Regulation is unresolved

Coins that can be spent across many merchants and cashed out may fall under Canada's Retail Payment Activities Act and possibly FINTRAC rules for money services. Alberta's gift card rules prohibit expiry, which may conflict with coins expiring after twelve months of inactivity. These points would need a Canadian legal opinion before launch.

#### #8 The economics need a scale that is hard to reach

After replacing merchants who leave, each paying merchant contributes roughly $50 to $70 a month. Even with a lean team, break-even requires around 190 to 250 paying merchants in Calgary, about 4% to 5% of every eligible business in the city. Our three-year scenarios lose between $740,000 and $870,000, because merchants arrive slowly while costs do not.

### Directions We Considered

Before settling on our recommendation, we worked through an alternative in detail: an AI-driven content and advertising service for restaurants and shops. The platform would have produced short videos from each shop's own footage, run its social media and ads, and managed retention campaigns, priced from $299 to $1,999 a month.

It solved the two-sided problem, since a single shop would get value, and the margins looked healthy. We set it aside for three reasons. The higher plans depended on human strategy and editing time, so the business would grow like an agency rather than a software company. The space is led by well-funded companies such as Owner.com, reportedly valued at around $2.3 billion in 2026, and Popmenu, both already bundling AI marketing for restaurants. And AI-produced food and product content carries reputational and advertising-law risk when it misrepresents what a shop actually sells.

The exercise clarified the real opportunity. The problem small businesses face is not a missing coin or a missing social post. It is keeping customers coming back between visits. Our recommendation is built around that problem.

---

## Our Recommendation: A Repeat-Demand Engine

> **DealJo is a repeat-demand engine: more returning customers, more revenue, every month.**

Built for local boutique businesses that grow on returning customers: salons and barbers, boutiques and gift shops, cafés and bakeries, laundries, pet stores, florists, studios and similar.

This direction removes the cold start problem. DealJo works for the very first business that installs it, using that shop's own customers and sales from day one. It does not need other merchants nearby, a critical mass of customers or a single customer app, so there is no network to build before anyone sees value. DealJo can start from zero after the pivot, with a handful of design partners, and grow one business at a time through app marketplaces, without the large capital that a blitz launch would demand.

### The problem it solves

For a local boutique business, a returning customer is the cheapest revenue there is. Yet most of them leak away quietly. Many first-time customers never make a second visit. Regulars who used to come every week slip to every month, then stop, and the owner only notices when the room is emptier. Loyalty cards do not fix this, because they wait for the customer to come back on their own and stay silent for months in between.

Owners know this, but they do not have the time or the data to act on it. They are busy running the business, and their till system records every sale without telling them who is about to drift away.

### How the engine works

DealJo plugs into the point-of-sale system the business already uses and works in four steps.

1. **It reads.** Every visit and purchase flows in from the till, so DealJo knows who the customers are, how often they come and what they buy.
2. **It learns.** AI models each customer's normal rhythm. A coffee regular might visit every nine days and a haircut client every six weeks. It also learns the shop's busy and quiet hours and its most valuable customers.
3. **It acts.** When a rhythm breaks or a better moment appears, an automation reaches the customer at the right time, through SMS, email, a Wallet pass notification or the shop's own customer page.
4. **It proves.** Every return is tracked back to the till, so the owner sees exactly how many customers came back and how much they spent.

The owner does not design campaigns. They approve suggestions, set limits such as a maximum discount, and read the results.

### The automations

The engine runs fourteen automations, grouped by what they do for the business.

#### Bring customers back

- **Rhythm nudges.** A reminder timed to each customer's own cycle, such as a rebooking prompt at week five for a six-week haircut client, rather than a generic message to everyone.
- **Second-visit converter.** A welcome sequence that gives every first-time customer a reason to return within fourteen days, aimed at the visit that most often never happens.
- **Win-back ladder.** Messages at 30, 60 and 90 days of absence, each with a slightly stronger reason to return. The sequence stops the moment the customer comes back.

#### Fill demand when the business needs it

- **Slow-hour filler.** DealJo finds quiet periods in the sales data, such as Tuesday afternoons, and invites lapsed regulars who live nearby, not the entire list.
- **Smart offers with guardrails.** The owner sets the maximum discount. DealJo offers it only to customers who are at risk of lapsing, never to regulars who would come anyway, so margin is not given away.
- **Moment triggers.** Birthdays, the anniversary of a first visit, a rainy morning for a café, new stock that matches past purchases, or a local event.

#### Grow the basket

- **Refill reminders.** A prompt when a product a customer bought is likely to be running out.
- **Upsell after purchase.** Suggestions based on what similar customers buy next.
- **Pre-order prompts.** For example, a Thursday message offering weekend cakes to bakery regulars.

#### Grow word of mouth

- **Review routing.** After a customer's second or third good visit, DealJo asks for a Google review. Unhappy feedback is routed privately to the owner first.
- **Referral moments.** A referral request sent right after a great visit, with a reward for both people.
- **VIP recognition.** The top tenth of customers receive status, early access and surprise perks. Recognition, not points.

#### Prove the results

- **Revenue brought back.** A monthly figure such as "DealJo brought back 64 customers who spent $3,120", measured against a small holdout group of customers who received no messages, so the lift is real and not assumed.
- **Weekly owner brief.** A short plain-language summary of the week and one suggested action the owner can approve with a single tap.

### Loyalty rewards, as one lever

Loyalty rewards remain part of DealJo. Points, stamps or visit milestones can be switched on, and the automations use them as a reason to return: "two more visits to your free coffee" is a stronger nudge than a generic reminder. Rewards are funded and redeemed by the same business, so there is no leakage to other shops, no cash-out cost and no payment regulation to manage. The difference from a loyalty app is that rewards serve the engine rather than being the product.

### The customer experience

Automations decide when to reach a customer. The experience decides whether the customer wants to come back. Three qualities make DealJo feel like part of the shop rather than another marketing tool: a branded experience, gamification and AI personalization.

#### Branded experience

Customers should feel they are dealing with the shop they love, not with DealJo. Every customer-facing touchpoint carries the shop's logo, colours, photos and voice: the customer page, the Wallet pass, emails and SMS sent under the shop's name.

The original model needed a DealJo app because every shop shared one wallet. That requirement no longer applies, and the app becomes optional. Each business gets its own mobile page, on a DealJo address or its own domain such as `loyalty.shopname.com`. Customers join in seconds by scanning a QR code at the counter, without downloading anything, then see their rewards, progress and current offers, and add a pass to Apple Wallet or Google Wallet. The page also links to the shop's booking, ordering or online store, so it becomes the shop's own small customer hub. On the Pro plan, the DealJo mark is removed entirely.

Offers from every DealJo business can also appear on a shared directory at `dealjo.com/offers`, which gives participating shops an extra source of discovery without asking customers to join a network.

#### Gamification

Points on their own are forgettable. Progress, streaks and small surprises give customers a reason to care about the next visit. DealJo uses game mechanics with restraint, so that they fit a salon or a florist as well as a café.

- **Visible progress.** A progress bar on the customer page and the Wallet pass, such as "two more visits to your free coffee". People are far more likely to finish something they can see is nearly done.
- **Streaks.** Rewards for keeping a regular rhythm, such as four weekly visits in a row, timed to each customer's own cycle rather than a fixed rule.
- **Challenges.** Short, time-bound goals set by the owner or suggested by DealJo, such as trying three seasonal drinks this month or booking a treatment the customer has not tried before. Challenges also grow the basket.
- **Tiers and status.** Levels such as Regular, Insider and VIP, with perks that grow at each level. Status is valued more than discounts, and costs the shop less.
- **Surprise rewards.** An unexpected treat after a visit, chosen by the owner's rules. Surprises are more memorable than predictable discounts.
- **Shop-wide goals.** A shared target for the whole community of customers, such as a free tasting day for everyone once regulars reach 500 visits in a month.

#### AI personalization

Two customers of the same shop should not receive the same message. DealJo uses each customer's history to shape what they see.

- **Offers that fit.** A customer who always buys oat lattes is offered a new oat drink, not a generic 10% off. A colour client receives a reminder about colour care, not about beard trims.
- **Rewards that matter to the person.** Where the owner allows choice, the AI picks the reward each customer values most, such as a free pastry for one and a priority booking for another.
- **Personal challenges.** Challenges are sized to each customer's habits, so a weekly regular and an occasional visitor both receive one they can realistically finish.
- **Messages in the customer's words.** Each message uses the customer's name, recent purchases and preferred language, written in the shop's tone.
- **A personal customer page.** When a customer opens the shop's page, it shows their own progress, their own offers and products picked for them.

Personalization stays inside the owner's rules. The owner sets the maximum discount, the rewards available and the tone, and the AI chooses only within those limits.

### AI inside the engine

Behind the scenes, AI does the work an owner has no time for. It predicts each customer's next visit and flags who is drifting away. It decides who should receive an offer and who should not, so margin is not given to customers who would return anyway. It picks the best time and channel for each customer. And it writes the weekly brief, turning the numbers into one clear next step. Nothing is sent outside the owner's guardrails, and every automation can be reviewed before it goes live.

### What owners see

A dashboard that answers three questions: how many customers came back this month, how much they spent, and who is about to drift away. The weekly brief arrives by email, suggestions can be approved in one tap, and every automation reports its own results.

### Pricing


|                                           | Free             | Grow, $89/mo           | Pro, $249/mo                            | Custom                                  |
| ----------------------------------------- | ---------------- | ---------------------- | --------------------------------------- | --------------------------------------- |
| Customer page, Wallet pass, visit capture | Yes              | Yes                    | Yes                                     | Yes                                     |
| Branding                                  | Logo and colours | Full brand             | Full brand, DealJo mark removed         | Full brand, DealJo mark removed         |
| Loyalty rewards                           | Basic            | Full                   | Full                                    | Full                                    |
| Gamification                              | Progress bar     | Streaks and milestones | Plus challenges, tiers and surprises    | Plus challenges, tiers and surprises    |
| AI personalization                        | No               | Personal messages      | Personal offers, rewards and challenges | Personal offers, rewards and challenges |
| Point-of-sale connection                  | No               | One system             | One system                              | Multiple                                |
| Bring back automations                    | No               | Yes                    | Yes                                     | Yes                                     |
| Moment triggers, review routing           | No               | Yes                    | Yes                                     | Yes                                     |
| Fill demand and grow basket automations   | No               | No                     | Yes                                     | Yes                                     |
| Referrals and VIP recognition             | No               | No                     | Yes                                     | Yes                                     |
| Revenue brought back report               | Basic            | Standard               | With holdout proof                      | Custom                                  |
| Weekly owner brief                        | No               | No                     | Yes                                     | Yes                                     |
| SMS per month                             | None             | 500                    | 2,000                                   | Custom                                  |
| Own domain                                | No               | No                     | Yes                                     | Yes                                     |
| Locations                                 | 1                | 1                      | Up to 3                                 | 4 or more                               |


SMS allowances stop at the limit by default, and extra messages are bought openly rather than billed afterwards. Unexpected overage charges are one of the most common complaints about competing products.

### Positioning

This is a crowded space for loyalty tools, and DealJo should not compete as one. Kangaroo Rewards, based in Montreal, offers plans at roughly $79,$199 and $349. Marsello, Stamp Me, SwipeSimple, Revetize, Square Loyalty, Smile.io and Lightspeed's own loyalty all sell points and messages to the same businesses, and Podium and Birdeye lead on reviews at $299 to $599 a month.


|                     | Loyalty tools                     | DealJo                             |
| ------------------- | --------------------------------- | ---------------------------------- |
| How it works        | Waits for the customer to return  | Reaches out at the right moment    |
| What it measures    | Points issued and redeemed        | Customers and revenue brought back |
| Role of rewards     | The product                       | One lever inside the engine        |
| Customer experience | The same points card for everyone | Branded, personal and playful      |
| Owner's job         | Design and run a program          | Approve suggestions, read results  |


Merchant reviews of existing tools return to the same complaints: surprise bills, annual contracts that renew automatically, slow support, rewards that fail at the till, and products that only work with one point-of-sale system. DealJo answers each of them with one flat price, no contracts, no surprise bills, setup in minutes, and support for several point-of-sale systems. Canada-first is also an advantage, as Kangaroo is the most established Canadian competitor we found.

### Market size

Across ten categories of local boutique business, there are roughly 370,000 businesses with employees in the United States, 39,000 in Canada and 91,000 in the United Kingdom, before counting Canadian and British cafés or Australia. Assuming paying businesses split three to one between Grow and Pro, the average revenue per paying business is about $129 a month.


| Layer              | Basis                                                    | Annual revenue     |
| ------------------ | -------------------------------------------------------- | ------------------ |
| Total market       | About 500,000 businesses in the US, Canada and the UK    | About $775 million |
| Serviceable market | Businesses on supported point-of-sale systems, about 40% | About $310 million |
| Year three target  | 2,000 paying businesses                                  | About $3.1 million |


### Unit economics

At $129 a month, the main costs per paying business are SMS (about $9 at typical usage, at around $0.017 per Canadian message), AI and hosting (about $5), payment processing (about $4) and support (about $5). That leaves a gross margin of around 80%. Shopify takes no revenue share on an app's first $1 million of lifetime revenue and 15% after that, while other marketplaces may take up to 30%. At a monthly churn of 4%, a typical paying business stays about two years and generates around $2,500 in gross profit. If the cost of winning a business stays below $400, each one returns more than six times its acquisition cost.

To compare fairly with the original model, we apply the same break-even test. After replacing businesses that leave, each paying business contributes about $86 a month at a $400 acquisition cost, or about $74 at $700.


| Annual operating cost | Paying businesses to break even ($400 to win one) | Paying businesses to break even ($700 to win one) |
| --------------------- | ------------------------------------------------- | ------------------------------------------------- |
| $150,000              | About 145                                         | About 170                                         |
| $250,000              | About 240                                         | About 280                                         |
| $400,000              | About 390                                         | About 450                                         |


These numbers are in the same range as the original model's. The difference is where they come from. The original model needed its merchants inside one city, packed into walkable strips. The repeat-demand engine can draw its first few hundred customers from any city in Canada, the United States and the United Kingdom through the same marketplace listing, and every one of them gets value on day one. Because DealJo reports the revenue it brings back, the price also becomes easy to justify: a Grow customer needs only a handful of returning visits a month to cover $89.


| Scenario     | Paying businesses, end of year 1 / 2 / 3 | Annual recurring revenue at end of year 3 |
| ------------ | ---------------------------------------- | ----------------------------------------- |
| Conservative | 60 / 250 / 700                           | About $1.1 million                        |
| Base         | 150 / 700 / 2,000                        | About $3.1 million                        |
| Strong       | 300 / 1,500 / 4,000                      | About $6.2 million                        |


---

## Risks and Challenges, and How We Would Address Them

Every direction carries risk. Below is each risk we identified in the recommended direction, grouped by theme, with the response we would build into the plan.

### Competition and positioning

#### Being seen as another loyalty app

The category is crowded, and buyers may file DealJo next to Kangaroo or Square Loyalty. **Response:** lead every page, listing and conversation with the outcome, "more returning customers, more revenue", and with the revenue-brought-back figure. Never lead with points.

#### Point-of-sale companies with their own loyalty

Square and Lightspeed sell native loyalty to the same businesses DealJo would reach through their marketplaces. **Response:** start with Shopify POS and Clover, where native tools are weaker, and position DealJo as the engine around loyalty (automations, AI, proof of revenue) rather than a replacement for it.

#### Restaurant-focused platforms

Owner.com and Popmenu are large and well funded. **Response:** DealJo does not sell websites or online ordering, so it does not compete with them directly. Food businesses are one use case among many.

#### Salons with loyalty in their booking software

Most salons and barbers use booking platforms such as Fresha, Vagaro or Booksy, several of which include loyalty, and these platforms are harder to connect to than retail point-of-sale systems. **Response:** salons start on DealJo's QR check-in, which needs no integration, and booking-platform integrations follow once retail integrations are proven.

#### A broad audience can blur the message

Selling to every kind of business risks speaking to none of them. **Response:** one product, marketed by use case, with dedicated pages, default automations and message templates for salons, cafés, boutiques and other categories.

### Distribution and growth

#### Dependence on app marketplaces

Marketplace rules, fees of up to 30% and ranking changes are outside DealJo's control. **Response:** integrate with several point-of-sale systems over time, sell directly from the DealJo website as well, and keep the customer relationship and billing in DealJo wherever marketplace terms allow.

#### Free users rarely convert

Typically only 3% to 5% of free users upgrade in self-serve software. **Response:** the free plan starts relationships rather than carrying the business. Every new business gets a 14-day Pro trial, and the dashboard prompts upgrades with the business's own numbers, for example "214 customers have not returned in 30 days".

#### Small businesses cancel often

Monthly churn of 3% to 5% is typical. **Response:** show the revenue brought back every month, launch the first win-back automation in week one so value is visible early, and offer a discount for annual plans.

#### Low prices need volume

At $89 a month, support time can quickly erase the margin. **Response:** self-serve onboarding, default automations that work out of the box, and in-product guidance, with human time reserved for Pro and Custom customers.

### Product and delivery

#### Integration upkeep

Point-of-sale APIs change, and each integration needs maintenance. **Response:** start with one or two systems, build one integration layer that the rest of the product talks to, and join each platform's partner program for early notice of changes.

#### AI getting it wrong

An AI-drafted message could sound off-brand or make an offer the owner did not intend. **Response:** messages are drafted inside templates and tone settings the owner controls, offers can never exceed the owner's limits, and new automations can be reviewed before they go live.

#### Message fatigue

Too many messages turn customers away. **Response:** a frequency cap per customer across all automations, quiet hours, and automatic suppression for customers who stop engaging.

#### Gamification that feels like a gimmick

Badges and games can feel cheap in a boutique setting, and prize games that depend on chance are regulated in Canada and elsewhere. **Response:** game mechanics are switched on by the owner and styled in the shop's brand, the defaults favour progress, streaks and status over games, and surprise rewards are decided by the owner's rules rather than by chance draws tied to a purchase. Any contest feature gets a legal check before release.

#### Personalization that feels intrusive

A message that knows too much can make a customer uneasy. **Response:** personalization uses only the purchase history a customer has agreed to share with that shop, never data from other businesses, and messages refer to what the customer bought rather than to inferences about them.

#### Unexpected SMS costs

Messaging is the largest variable cost and the most common source of billing complaints in this category. **Response:** fixed monthly allowances that stop at the limit, clear pricing for extra messages and a usage meter in the dashboard.

#### The existing build carries complexity

**Response:** remove what the new model does not need before adding anything new, as set out in the plan below.

### Compliance and trust

#### Messaging consent

Canada's anti-spam law (CASL), US rules on text messaging (TCPA and carrier registration) and UK rules (PECR) all require proper consent. **Response:** consent is captured when a customer joins, with the time and source recorded, and every message carries an unsubscribe option. Compliance becomes a selling point.

#### Customer data and privacy

DealJo will hold purchase histories for many businesses, and its promise never to sell customer data must hold up under Canadian, Alberta and UK privacy law. **Response:** a privacy review before launch, with each business owning its customer data and DealJo processing it on the business's behalf.

#### Figures we could not verify

Some competitor prices and market figures come from third-party summaries. **Response:** every figure that pricing depends on is confirmed with the vendor or primary source before launch.

---

## The Path Forward

### How to move from the current build

Much of what exists carries over: the loyalty engine, QR check-ins, offers, promos, broadcasts, referrals, customer profiles, the merchant dashboard, the admin portal and the fraud controls.

Some parts should be retired because the new model does not need them: coins shared across merchants, gift card cash-out and the Tremendous integration, coin top-ups and monthly coin allotments, the required customer app, and the dispute and appeals workflows built for a coalition network. Removing them reduces maintenance and regulatory exposure at the same time.

New work centres on five things: point-of-sale integrations, the customer rhythm and prediction model, the automation engine, messaging through SMS, email and Wallet passes, and the revenue-brought-back reporting.

### The first 90 days

#### Weeks 1 to 4: fix and focus

Fix the Merchants screen and the HTTPS redirect, protect the API documentation, connect Stripe billing for the new plans, and retire the coalition features. Recruit five to ten design partners in Calgary across at least three types of business, such as a salon, a café and a boutique. Most should already use Shopify POS so they can test the first integration; partners on other systems start with QR check-in.

#### Weeks 5 to 10: one complete loop

Build the Shopify POS integration, the branded customer page with Wallet pass and visible progress, and the first complete loop: the second-visit converter, the win-back ladder and review routing, with the revenue-brought-back report proving the result. Every step should work end to end for the design partners before anything else is added.

#### Weeks 11 to 13: launch

List DealJo on the Shopify App Store, open self-serve sign-up with the new pricing, publish use-case pages for each type of business, and turn the design partners' results into case studies built around one number: revenue brought back.

### The rest of the first year

From month four, add the rhythm nudges, slow-hour filler, smart offers, grow-the-basket automations, referrals, VIP recognition, the weekly owner brief, streaks, challenges, tiers and AI personalization, followed by integrations with Lightspeed Retail and then Clover or Square. Open the United States once US messaging registration is in place, and extend to the United Kingdom and Australia in the second year, together with multi-location support for the Custom plan.

### What success looks like

By the end of the first year, the base case is 150 paying businesses, monthly churn below 4%, at least 30% of trials converting to paid, and every design partner able to point to a measurable increase in returning customers. Reaching 150 paying businesses means roughly 500 Pro trials at a 30% conversion rate, or 3,000 to 5,000 free sign-ups at the 3% to 5% rate typical of free plans, or a mix of the two.

---

## Appendix: Assumptions and Sources

### Assumptions behind the projections

- Paying businesses split three to one between Grow ($89) and Pro ($249), about $129 a month on average.
- Monthly churn is 4%.
- The cost of winning a paying business is below $400.
- About 40% of businesses run a supported point-of-sale system.
- SMS usage averages 60% of each plan's allowance.
- For the original model, merchant counts apply national sector shares to Calgary and assume half of businesses are independently owned. Operating costs of $150,000 to $420,000 a year are our estimate for a small team.

### Principal sources

- **Government statistics:** Statistics Canada business counts (January 2025), ISED Key Small Business Statistics (December 2024), US Census Bureau County Business Patterns (2023) and UK Office for National Statistics business counts (2025).
- **Calgary:** City of Calgary Kensington Business Improvement Area profile and Alberta Regional Dashboard business counts.
- **Consumer loyalty:** Bond Brand Loyalty (2026) and Deloitte (2025), as reported in their published summaries.
- **Companies:** pricing pages, app marketplace listings, review sites and investor reports for Owner.com, Popmenu, Kangaroo Rewards, Marsello, Stamp Me, Square, Shopify, Lightspeed, Clover and Toast.
- **Industry analysis:** Sequoia Capital, "Services: The New Software" (2026).
- **Company histories:** news coverage of Plenti, Air Miles, Belly and Ritual.

Regulatory points on payment services, gift cards and messaging consent come from secondary legal summaries and should be confirmed by Canadian counsel. Some competitor prices could only be confirmed through third-party listings and are stated as approximate.