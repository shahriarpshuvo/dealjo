# DealJo: Distribution and Go-to-Market Research

Research date: 2026-11-17. Scope: two-sided cold start, comparable local merchant networks, coalition loyalty distribution difficulty, Calgary channels, and a first-neighbourhood estimate.

Source quality note: most primary books and founder essays (Chen, Rachitsky, NFX) were only reached through summaries and mirrors in this pass. Claims that rest on secondary sources are marked "(secondary)". Items not researched in this pass are marked "not researched". Numbers marked "estimate" are my own planning assumptions, not sourced facts.

---

## 1. Two-sided cold start: frameworks

**Andrew Chen, *The Cold Start Problem* (2021).** Chen argues that network products should start from a small, dense core before growing. The central ideas:

- **Atomic network.** The smallest group of users, in one place, for which the product is useful enough that people stay. Chen's framing is that you build the atomic network first and then expand from it. Source: [Penguin Random House AU listing](https://www.penguin.com.au/books/the-cold-start-problem-9781529190083) (book), [Lenny's Newsletter, "The Atomic Network"](https://www.lennysnewsletter.com/p/atomic-network) (secondary summary of the concept).
- **Hard side vs easy side.** The hard side is the one that is scarce or costly to win, usually supply in marketplaces. Chen's examples include eBay starting with collectible sellers and Uber's early driver focus. Source: [Chen, "Solve a Hard Problem" excerpt](https://andrewchen.com/solve-a-hard-problem-cold-start-problem/), [book summary](https://www.indiehackers.com/post/how-to-kickstart-a-marketplace-lessons-learned-from-andrew-chens-book-the-cold-start-problem-b0fdf81f6b) (secondary).
- **Empty-network churn.** A thin network feels empty, so early users leave before the value arrives. Source: [book summary, Echai Ventures](https://echai.ventures/startingup/r/the-cold-start-problem-how-to-start-and-scale-network-effects--bc-r131) (secondary).

**Lenny Rachitsky, marketplace kickstart research.** Rachitsky's series covers how marketplaces got first supply and demand. Points reported in secondary summaries:

- Most marketplaces in his sample went supply first. One summary reports 14 of 17 surveyed marketplaces prioritised supply. Source: [Echai Ventures summary of the series](https://echai.ventures/startingup/r/how-to-kickstart-and-scale-a-marketplace-business-part-1--r-how-to-kickstart-and-scale-a-marketplace) (secondary). Original essays not opened in this pass; check the 14-of-17 figure against Rachitsky's newsletter before using it externally.
- Most founders constrain geography or category first. Thumbtack is cited as the exception, tied to low-frequency, high-value transactions. Source: [Rework, supply-first vs demand-first](https://resources.rework.com/libraries/marketplace-growth/supply-first-vs-demand-first) (secondary).
- Rover, TaskRabbit and Zillow are cited as demand-first exceptions, where supply was easy to get or was effectively public data. Source: same series summary (secondary).

**NFX network effects.** Relevant points:

- Density (links to nodes) strengthens network effects, and networks cluster locally. Source: [NFX, Network Effects Bible](https://nfx.com/post/network-effects-bible).
- Local marketplaces are geographically constrained by definition, and many have both local and global effects. Source: [NFX, Network Effects Manual](https://www.nfx.com/post/network-effects-manual/) (secondary summaries of the same text).
- Where extra supply stops adding buyer value (on-demand local services), the moat is supplier lock-in rather than supply density. Source: NFX manual via secondary summary (secondary).

**Why local density matters for DealJo.** A coalition wallet is only useful if a customer can spend coins at several merchants they pass in a normal day. The unit of density is therefore walking distance, not city population. The atomic network for DealJo is a walkable strip where a customer can reasonably reach several participating merchants. Kensington is a plausible shape because it is a dense, walkable main street with about 270 BRZ member businesses (see section 4).

**Which side to subsidise.** For DealJo the hard side is merchants, because a merchant pays a subscription and receives customers who must already be there. Recommendation: subsidise merchants (free or deeply discounted first year, and an onboarding visit) and fund a customer first-visit coin bonus from DealJo's own budget. Customers are then offered a reason to install on day one, and merchants are not asked to pay before the wallet has any users. This is an inference from the frameworks above, not a sourced finding.

---

## 2. Case studies: how local merchant networks got started

### Belly (Chicago, 2011 onward)
- **What they did:** Belly signed about 500 Chicago-area merchants before network effects took over, and in-store exposure plus word of mouth drove customer and then merchant adoption. Source: [Wikipedia mirror, "Belly (loyalty program)"](https://www.wikiwand.com/en/articles/Belly_(loyalty_program)) (secondary), [Harvard D3 case, "Get In Ma Belly"](https://d3.harvard.edu/platform-digit/submission/get-in-ma-belly-how-a-little-blue-card-helped-out-mom-pop/index.html).
- **Scale:** About 1,400 merchants and about 200,000 active users by May 2012, across several US cities. Source: same Wikipedia mirror (secondary).
- **Expanding into merchant services:** Belly launched a customer acquisition product in 2013. Source: [TechCrunch, Jan 2013](https://techcrunch.com/2013/01/29/belly-expands-beyond-loyalty-with-debut-of-customer-acquisition-platform-belly-bites-support-for-transactions-is-next).
- **Outcome:** Sources conflict on the exit. One says Mobivity acquired the Belly assets in 2018, another says 2019. Unverified.
- **Cost:** Not established in this pass. Merchant hardware and in-store staff work were part of the model, which is an inference, not sourced.

### Fivestars (Chicago, 2011 onward)
- **Start:** Began as a loyalty card solution from Y Combinator's Winter 2011 batch. Its edge was POS integration. A 2012 TechCrunch report says that when Fivestars opened in Chicago it quickly took about 100 of Belly's customers, because stores valued the POS integration. Source: [Wikipedia mirror, Belly page](https://www.wikiwand.com/en/articles/Belly_(loyalty_program)) (secondary; the TechCrunch 2012 report itself was not opened).
- **Scale:** A vendor case study puts its merchant network above 14,000. Source: [VGS case study, Fivestars](https://verygoodsecurity.com/case-study/fivestars) (vendor-authored).
- **Monetisation:** Moved into payment processing, which gave it transaction data and a second revenue line. Source: same Wikipedia mirror (secondary).
- **Outcome:** Buyer is unverified. Sources name SumUp and Punchh.
- **Lesson for DealJo:** A POS integration reduced merchant friction and was the reason merchants switched. DealJo has no POS integration yet.

### Groupon (Chicago, 2008)
- **Start:** First deal was a pizza offer at a restaurant in the company's own office building. Sources give October to November 2008. Source: [Alexander Jarvis, "Groupon doing things that don't scale"](https://www.alexanderjarvis.com/groupon-doing-things-that-dont-scale/) (secondary), [Wikipedia, Groupon](https://en.wikipedia.org/wiki/Groupon).
- **Sales model:** Hands-on, with staff personally selling each deal to merchants and managing redemptions, then hiring local sales teams city by city. Source: same (secondary).
- **Volume:** One account says about 20 vouchers sold on the first deal; a Substack source claims a 500-person email list. Weakly sourced.
- **Cost:** Labour-heavy field sales. Not quantified in this pass.

### DoorDash (Palo Alto, 2013)
- **Start:** Stanford students ran Palo Alto Delivery, launched January 2013, after a local macaroon shop struggled to meet delivery demand. Only the co-founders drove at first. Source: [Alexander Jarvis, "DoorDash doing things that don't scale"](https://www.alexanderjarvis.com/doordash-doing-things-that-dont-scale), [Sequoia, "Mastering the Last Mile"](https://sequoiacap.com/article/tony-xu-doordash-spotlight).
- **Funding:** $120,000 from Y Combinator for 7 percent in summer 2013. Source: same (secondary).
- **Labour:** Drivers recruited through Stanford job boards. Source: same.
- **Lesson:** Founders did the work manually in one small area, then expanded. Dates vary by source.

### Too Good To Go (UK, 2016 onward)
- **Start:** Launched in Brighton and Leeds, then London, with about 100 London restaurants signed at go-live. Source: [Business Insider India, UK rollout](https://www.businessinsider.in/these-are-the-meals-you-can-buy-on-the-app-that-offers-restaurant-leftovers-for-under-4/articleshow/54681022.cms).
- **Scale:** City AM reports about 1,500 London retailers at a later point (date not shown). Source: [City AM](https://cityam.com/?p=7607).
- **Users:** Company reports an average of about 391,615 daily active UK users in 2024. Source: company release, URL not confirmed in this pass.
- **Cost per user:** Not found.
- **Lesson:** A single-purpose, high-value offer (food rescue) with a clear restaurant benefit made merchant sign-up easy. DealJo's wallet offer is less immediate than surplus food at a discount.

### Nextdoor (2010 onward)
- **Start:** Pilot in one neighbourhood (Lorelei Manor, summer 2010). Whether that is in Palo Alto is unverified. Source: [CS183C session notes, Nirav Tolia](https://medium.com/cs183c-blitzscaling-class-collection/cs183c-session-12-nirav-tolia-nextdoor-befe631037c1) (secondary).
- **Threshold:** Early neighbourhoods needed at least 9 other neighbours to sign up and verify. Staff phoned people at 5 neighbours to recruit more. Source: same (secondary).
- **Principle:** Make one neighbourhood excellent before expanding; growth was neighbourhood by neighbourhood. Source: same, and [Alexander Jarvis, Nextdoor](https://www.alexanderjarvis.com/nextdoor-doing-things-that-dont-scale) (secondary).
- **Lesson:** Nextdoor's threshold model is a direct analogue for DealJo's "enough merchants per strip" rule.

### Ritual (Toronto, order-ahead, 2014 onward)
- **Scale and funding:** Raised a large round, reported around $70M USD. Source: [The Spoon](https://thespoon.tech/ritual-raises-70-m-for-order-ahead-food-app).
- **Covid:** Laid off more than half its staff in 2020 and wound down Germany and the Netherlands, while the Toronto app kept running. Source: [BlogTO, April 2020](https://www.blogto.com/eat_drink/2020/04/toronto-meal-pick-app-ritual-slashing-its-workforce-half/).
- **Later decline:** One report says the office-worker customer base collapsed after the pandemic. Source: no URL confirmed in this pass.
- **Exit:** In January 2025, co-founders and R&D staff moved to Shopify. BetaKit describes this as a talent move. Source: [BetaKit](https://betakit.com/ritual-ceo-rd-team-members-to-join-shopify/). Decoder frames it as an acqui-hire with Ritual continuing under new leadership. Source: [Decoder](https://decoder.ca/rituals-fall-founders-exit-for-shopify-sale-in-progress). CB Insights labels it an acquisition. Source: [CB Insights](https://www.cbinsights.com/compare/ritual-technologies-vs-toppings). The sources disagree, so treat it as an acqui-hire unless verified.
- **Lesson for DealJo:** Ritual had the consumer product and Canadian base but depended on a dense office-worker crowd. Demand concentration is a risk if the coalition depends on one customer type.

### SkipTheDishes (Saskatchewan and Winnipeg, 2012 onward)
- **Start:** Founded in 2012 by brothers Josh and Chris Simair. Origins in Saskatoon, head office moved to Winnipeg. Source: [Wikipedia, SkipTheDishes](https://en.wikipedia.org/wiki/SkipTheDishes).
- **Winnipeg launch date:** Sources conflict (2013 or 2014). Treat as uncertain.
- **Growth:** One source reports 264 percent year-on-year growth and high rank on Deloitte's Fast 50. Source: [Wikipedia](https://en.wikipedia.org/wiki/SkipTheDishes) (secondary).
- **Exit:** Just Eat acquired it for about $200M in December 2016. Source: same.
- **Lesson:** Restaurant delivery in a Canadian city worked by signing restaurants first in a compact area. Cost of restaurant sales staff not established.

### Not researched in this pass
- **Yelp** (early Palo Alto or sales tactics): not researched.
- **Joe Coffee** (New York, early café network): not researched.
- **Belly iPad in store:** the in-store iPad detail was not confirmed in this pass.

---

## 3. Why coalition loyalty is especially hard to distribute

1. **Merchants fear losing customers to rivals.** Coins spendable at other shops invite merchants to ask why they should fund a rival's traffic. Sourced indirectly: the Globe and Mail reports merchant complaints about Air Miles costs and control. Source: [Globe and Mail, "Air Miles controversy a headache for partner companies"](https://www.theglobeandmail.com/amp/report-on-business/small-business/sb-marketing/air-miles-controversy-a-headache-for-partner-companies/article33205738/).
2. **Cost is the main merchant complaint.** One expert says the program is very expensive for merchants, and partner exits in 2020 and 2021 were tied to cost cutting. Source: [CTV, Air Miles may need to shift how it operates](https://www.ctvnews.ca/canada/air-miles-may-need-to-shift-how-it-operates-as-partners-look-to-cut-costs-expert-warns-1.5380005).
3. **Staff training and in-store friction.** Each extra step at the till (scan a wallet, explain coins) costs time. Not sourced in this pass; this is an inference from how POS loyalty is pitched as one click.
4. **Customer app download friction.** Coalition wallets need an install. Loyalty apps that require install show low adoption in general, but no current figure was checked in this pass.
5. **Competing with POS-native loyalty.** Square Loyalty is a paid add-on at about $45 per location per month with a 30-day trial, enrolment through the terminal by phone number, and no customer app. Source: [Loop.fans, Square vs Toast](https://loop.fans/blog/square-loyalty-vs-toast-loyalty-comparison) (vendor blog, secondary). Clover's built-in loyalty is reported as limited, and many merchants buy a separate app. Source: [GoTranscript comparison](https://gotranscript.com/public/comparing-top-loyalty-programs-5-stars-square-clover-toast-and-spark-loyalty) (secondary). Free alternatives include Loyverse and Toki's free tier. Source: [Toki blog](https://www.buildwithtoki.com/blog-post/pos-system-with-loyalty-program) (vendor, competitor). Toast loyalty is an extra fee; no current price was found.
6. **Coalition economics are proven but expensive.** Air Miles and similar coalitions share running costs across partners, which lowers per-partner cost. Source: [Hotel Dive, loyalty partnerships](https://www.hoteldive.com/news/loyalty-program-partnerships-benefits-challenges/734463/) (secondary). Air Miles was acquired by BMO in June 2023. Source: secondary claim, not confirmed in this pass.

**Air Miles as a Canadian comparable.** Air Miles sells itself to small merchants as a way to attract collectors without running a loyalty programme. Source: [Moneris and AIR MILES press release](https://newswire.ca/news-releases/moneris-and-the-air-miles-reward-program-enable-small-businesses-to-fly-higher-515716661.html). It has a Shopify app aimed at Canadian small businesses. Source: [AIR MILES Incentives Shopify app release](https://newswire.ca/news-releases/air-miles-incentives-launches-shopify-app-to-engage-canadian-small-businesses-863495335.html). Both are vendor-authored.

---

## 4. Realistic Calgary channels

### Business Improvement Areas (BRZs/BIAs)
- **Kensington BRZ:** formed in 1985, celebrated 40 years in 2025, and described as the third BRZ in Calgary. Membership is about 270 businesses. Source: [Live Wire Calgary, Aug 2025](https://livewirecalgary.com/2025/08/12/keep-kensington-cool-bia-celebrates-40-year-anniversary/).
- **Naming:** The City lists 15 BIAs and says two still use "BRZ" in their legal names. Kensington's legal name is unconfirmed. Source: [City of Calgary, BRZs in Calgary](https://www.calgary.ca/CSPS/ABS/Pages/Partnership-programs/BRZs-in-Calgary.aspx). Kensington BIA profile: [City PDF](https://www.calgary.ca/content/dam/www/csps/cns/documents/bia-profiles/Kensington-BIA-Profile.pdf).
- **Pandemic record:** Lowest business count in 20 years during the pandemic. The BRZ spent $40,000 buying $300 gift cards from each member business. Source: Live Wire (above).
- **Shop Local precedent:** The 2019 year-in-review says the Kensington BRZ proposed a city-wide Shop Local campaign. Source: [Kensington YYC 2019 placemat](https://kensingtonyyc.com/wp-content/uploads/2019/10/Year-in-Review-2019-placemat-v6.pdf).
- **Events:** Christmas in Kensington Village, Sun and Salsa Festival (July), Bizarre Bikes and Bazaar (May). Source: Live Wire and BRZ materials.
- **Why it matters:** A BIA can introduce DealJo to all members in one meeting, and the BIA's pandemic gift card move shows members will fund a merchant-support scheme. Cost to DealJo is mostly staff time and possibly a sponsorship.

### Chambers of commerce
Not researched in this pass. Calgary Chamber and Calgary Hospitality Association were not searched.

### POS reseller partnerships
Square, Clover and Toast loyalty are sold direct to merchants, with POS resellers taking commission. Not researched in detail. A Shopify app route (Air Miles has one) is a plausible wedge for merchants already on Shopify, but Kensington cafés and bakeries are more likely on Square or Clover. Verify which POS dominates Kensington before choosing.

### Local influencers
Not researched. Typical Calgary food and neighbourhood accounts are a cheap test channel, but no cost data was found.

### University campuses (U of C, SAIT, MRU)
Not researched in this pass. Campus student unions and Kensington's proximity to U of C and SAIT are worth a targeted search. Student customers fit a frequent-visit, low-spend profile, which suits coins.

### Calgary Stampede
- **Exhibitor cost:** Applications are per booth and ask for product lists and pricing. No booth fees were published in search results. Source: [Calgary Stampede exhibitors](https://www.calgarystampede.com/exhibitors) (budget guide not retrieved).
- **Why it matters:** The Stampede is a large Calgary-wide moment, and MNP estimates $872.4M in economic output in 2025. Source: [CP24, June 2026](https://www.cp24.com/news/canada/2026/06/26/as-costs-rise-calgary-businesses-count-on-stampedes-economic-boost/). A coalition wallet is a poor fit for a booth (no neighbourhood density), so Stampede is a brand moment, not an acquisition channel.
- **Cost:** Unknown for Calgary. Smaller vendor markets (for example Williams Lake) charge about $21 per 10x10 spot, but those are different events. Source: [Williams Lake Stampede vendor markets](https://williamslakestampede.com/whats-on/2022/9/17/stampede-vendor-market).

### City shop-local campaigns
A Calgary-wide campaign is not confirmed in this pass. The Kensington BRZ's own Shop Local proposal (above) is the nearest precedent.

---

## 5. Rough sizing for one neighbourhood (estimates)

These are my planning assumptions. They are not sourced and should be tested before use.

**Atomic network for merchants.** Customers need enough merchants within a 5-minute walk that a normal day or week includes several. Estimate: 12 to 20 participating merchants in one walkable strip, with at least 3 categories (coffee, food, services) so coins have somewhere to go.

**Atomic network for customers.** Each merchant needs enough regular customers that they see coins come back. Estimate: 300 to 500 active customers (at least one verified visit per month) in the strip, which at 12 to 20 merchants means about 25 monthly visitors per merchant.

**Merchant side threshold.** A merchant's coin redemptions must come from customers they can see. Estimate: 1 in 4 merchants should report at least one redemption per week before the merchant will keep paying a subscription.

**Time and money to reach it (estimate).**
- Merchant recruitment: 1 person, 4 to 6 months, door-to-door visits and BIA introductions. About 15 to 25 signed merchants is a realistic pace for one person with BIA support.
- Customer acquisition: a launch offer, in-store QR codes and campus or influencer tests. Budget a few thousand dollars for the first quarter; cost per active customer unknown.
- Total for one neighbourhood: roughly 6 to 9 months and one to two people, plus a first-year merchant subsidy (free or discounted subscription for about 15 merchants). Rough cost before merchant subsidy: $60K to $120K CAD in staff time and marketing. These numbers are placeholders to be replaced with real pilot data.

**Biggest unknown.** Whether customers will install a wallet app for a few merchants. The waitlist size and a real visit-to-install conversion rate are needed before these estimates can be trusted.

---

## 6. Verdict

### Top 5 distribution risks
1. **Merchant subsidy becomes permanent.** If merchants only join for free, they churn when fees start. Supported by the pattern that coalition partners leave when costs rise (CTV source above).
2. **Customer install friction.** Coalition value needs an app install, and POS-native loyalty needs none. Square and Clover already sit in merchants' tills (Loop.fans, GoTranscript).
3. **Coin spend leakage.** Merchants fear that coins bring customers to rivals. Without a clear per-merchant benefit, the strongest merchants will refuse.
4. **Density is too thin.** One strip may not have enough merchants for customers to care, and a small network feels empty (Chen's churn point).
5. **Concentrated customer base.** Ritual's collapse after its office-worker base disappeared shows the cost of depending on one customer type or one moment in time.

### 3 most promising wedge strategies
1. **Partner with the Kensington BRZ as the distribution channel.** A BIA can introduce DealJo to about 270 member businesses in one meeting, and the BRZ has a record of funding merchant support (gift cards in 2020) and proposing shop-local campaigns. Cost is mostly staff time. Test: ask the BRZ for an introduction and a pilot with 10 to 15 members.
2. **Start with one dense category strip and one POS.** Pick a single 4 to 6 block stretch with coffee shops and bakeries, which are high-frequency and easy to reach, and confirm which POS they use. A Shopify or Square integration removes the extra step at the till, which is what Fivestars used to win Belly's merchants.
3. **Founding-merchant offer with a customer first-visit bonus.** Subsidise merchants for year one (free subscription) and fund a first-visit coin bonus for customers, following the Nextdoor threshold model: recruit to a minimum neighbourhood threshold before launching publicly, and phone or visit each merchant to recruit their customers.

### Items that must be verified before external use
- Rachitsky's 14-of-17 supply-first figure (original newsletter).
- Fivestars and Belly acquirers (conflicting sources).
- Whether Ritual's Shopify deal was an acqui-hire or a full acquisition.
- Kensington BRZ's legal name and whether it is still a BRZ.
- Calgary Stampede booth fees and the Stampede exhibitor budget guide.
- All merchant sizing numbers in section 5 (estimates).
- Not researched: Yelp, Joe Coffee, Calgary chambers, university campus channels, and influencer costs.
