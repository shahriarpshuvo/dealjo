# DealJo Business Audit, Research Findings

Prepared 2026-11-17. Research draft for discussion, not a final recommendation.

## Read this first: open items

- **Market assumption.** Calgary, Canada was chosen because the landing page targets Kensington, Calgary. The seeded app data is Dhaka and Sylhet. If Bangladesh is the real target, most of the numbers below change.
- **No real traction data.** Every number in the app is seed data. The Stripe price IDs for both tiers are empty, so no merchant has ever paid.
- **Merchant portal not reviewed.** Only the landing page and the admin portal were seen. Logging in as a merchant needs the client or you to sign in.
- **Consumer ICP is thin.** Merchant ICP is well covered. Consumer research found survey data only, with no Calgary-level cut.
- **Several facts are unverified.** They are marked [U] and listed in section 12. Do not quote them to the client as fact without checking.

## 1. Summary

DealJo is a coalition reward wallet. Customers earn coins at local independent shops, spend them at any shop in the network, or cash them out to gift cards. Merchants pay $99 or $199 USD a month.

**What the research says:**

1. **The idea is sound and the timing has some tailwind.** Canadians are heavy loyalty users: Bond 2026 reports about 15 programs per person. Air Miles' 2023 bankruptcy left a gap in "earn anywhere" loyalty. No direct coalition competitor for independents was found in Calgary.
2. **The market is small per city.** Calgary has about 5,200 eligible independent merchants. Even at full adoption that is about $7.5M USD a year in subscriptions. A realistic 5% share is about 260 merchants, which is roughly break-even, not a venture outcome. The business only gets big if it repeats across many cities.
3. **Distribution is the core risk.** The network is useless to customers until 12 to 20 merchants are live in one walkable strip, and useless to merchants until there are a few hundred active customers. Merchants are the hard side and must be won first, in person, against loyalty tools built into the systems they already use (Square, Clover).
4. **The coin model has structural problems.**
   - When a coin earned at shop A is spent at shop B, shop B gives away value and gets nothing back. Merchants who notice will resist.
   - Free monthly coins that customers can cash out are a direct cost to DealJo, between about 10% and 50% of subscription revenue.
   - The cash-out feature may make DealJo a regulated payment service in Canada.
5. **The product is very complex for the stage.** The admin has 23 sections (disputes, appeals, KYC thresholds, billing sweeps, leaderboards) and no live merchants. Complexity is not the main risk, but it raises cost and slows iteration.

**Leaning:** the original thesis (a city-wide coalition wallet sold to independents for $99+) is hard to make work on distribution and economics. Some parts look valuable and reusable: the neighbourhood-density idea, BIA partnerships, merchant broadcasts and order-ahead. Section 11 frames the pivot options as questions for discussion.

## 2. What DealJo is (from the live app)

Built product: landing page with waitlist, customer app, merchant portal and admin portal. The API is hosted at `dealjo.cognistorm.ai`, and the internal product name is "Vint".

Real economic settings, read from admin Settings:

| Setting | Value | What it means |
|---|---|---|
| Tier 1 price | $99 USD/mo | Coins and promos |
| Tier 2 price | $199 USD/mo | Adds paid offers and booking |
| Coin value | $0.001 | 1,000 coins = $1 |
| Free monthly coins | Tier 1: 50,000 ($50), Tier 2: 100,000 ($100) | Merchant gives these out as rewards |
| Unused free coins | Reset on subscription anniversary | |
| Top-up | 50,000 coins for $50 + $5 fee | For merchants who run out |
| Minimum award per visit | 500 coins ($0.50) | |
| Earn limit | 1 earn per customer per merchant per day | QR within 100 m, or receipt upload |
| Redeem unlock | 10,000 coins ($10) | About 20 minimum visits |
| Cash-out unlock | 20,000 coins ($20) via Tremendous gift cards | About 40 minimum visits |
| Coin expiry | After 12 months of inactivity, with 45 days notice | |
| Referral bonus | 2,000 coins ($2) each side | Paid after first verified visit |
| Order fee | 2.5% of paid pick-up orders | Merchant is paid directly, fee swept from card |
| Cross-merchant settlement | None found | Shop B absorbs coins earned at shop A |

**Bug found:** the admin Merchants list fails every time. `GET /api/v1/merchants` returns 503, then the app retries on plain `http://` with a trailing slash, and that request never completes.

## 3. Market size

Sources: `raw/02-market-size.md`.

**Top-down (paid-report estimates, treat as directional):**
- Global loyalty software 2025: $12.9B to $15.2B USD, growing at about 10% to 17% a year.
- North America: about $3.3B to $4.6B USD. Canada is not broken out.

**Canada facts (government sources):**
- 1,099,521 employer businesses, 98.2% of them small (ISED, Dec 2024).
- Accommodation and food 77,170, retail 98,812, other services including personal care 104,240.
- Food services and drinking places sales: CAD 101.4B in 2025 (StatCan).
- Loyalty behaviour: about 15 programs per person, 28% redeem once a year or less, CAD 13B to 15B sitting unredeemed (Bond 2026).

**Calgary:**
- Population about 1.56M.
- 57,897 employer businesses.
- 15 BIAs. Kensington has 16,600 residents within 600 m and about 270 member businesses [U].

**Bottom-up, at DealJo's real blended price** (80% Tier 1, 20% Tier 2, so about $119 USD per merchant per month):

| Layer | Merchants | Annual subscription revenue (USD) |
|---|---|---|
| TAM Canada (all eligible independents) | ~99,200 | ~$142M |
| TAM Calgary | ~5,224 | ~$7.5M |
| SOM Calgary, year 3 at 5% adoption | ~261 | ~$373K |

The eligible-merchant counts assume 50% of businesses are independent, a share the research did not source; it moves the TAM most. Paid pick-up fees add little. At a 5% pick-up share the research estimates about CAD 26 per merchant a month, and only Tier 2 merchants can sell paid offers.

## 4. Competitors

Sources: `raw/01-competitors.md`.

| Group | Players | Threat to DealJo |
|---|---|---|
| Local app with an anchor | Lobyco with Calgary Co-op (100,000+ members) | High. Already owns the local loyalty app habit in Calgary. |
| Loyalty built into the payment system | Square Loyalty, Clover, Toast, Lightspeed | High. One click for merchants. Square Canada is reported at CAD 60 to 140/mo [U]. |
| Cheap standalone loyalty | Stamp Me ($49 to $79), Smile.io ($15 to $79), Loyalzoo ($27) | Medium. All cheaper than $99. |
| Receipt cashback apps | Caddle, Checkout 51, Fetch, Drop | Medium. They train the receipt-upload habit and compete for attention. |
| Big Canadian coalitions | PC Optimum, Scene+, Triangle, Aeroplan, Air Miles (bankrupt 2023, sold to BMO) | Set customer expectations of big, easy rewards. |
| Deals and order-ahead | Too Good To Go (commission only), Groupon (declining), Ritual (wound down, team to Shopify 2025) | Ritual is the closest Canadian warning sign. |

**Lessons from earlier attempts:**
1. Coalitions die when big partners leave (Plenti in 2018, Air Miles after losing Sobeys).
2. Complex earn and redeem rules lose members.
3. Merchants do not want a third party controlling their customer relationship.
4. Products that start with independents often pivot to chains. Belly became Hatch and moved to convenience stores and fuel [U].
5. Expiring points cause public backlash.

## 5. ICP (ideal customer profile)

**Merchant ICP (best fit):**
- High visit frequency, low ticket price, repeat-driven: cafes, bakeries, quick-service food, salons and barbers, gyms and studios.
- Independent, 1 to 3 locations, inside a walkable BIA strip.
- Already does some marketing but has no loyalty program, or a paper punch card.
- Owner-operated, so the decision maker is in the store and can be sold in person.

**Poor fit:** low-frequency retail (furniture, electronics), businesses deeply tied into Square or Clover loyalty, and chains.

**Consumer ICP (thin evidence):**
- Deal-seeking, local-minded residents within walking distance of the strip: students, young professionals, neighbourhood regulars.
- Survey data: people enrol in about 8 programs and use about 5 (Deloitte 2025, US). App fatigue is real.
- The value DealJo offers a customer is small at first. At $0.50 minimum per visit, a customer needs about 20 visits to redeem anything and 40 to cash out. Customers who join early will see very little reward.

## 6. Business model and unit economics

Sources: `raw/03-icp-economics.md` and DealJo settings.

**Revenue per merchant:** about $119 a month in subscriptions, plus about $4 a month average in order fees.

**Cost per merchant:**
- Payment processing on the subscription: about 3% ($3.60).
- Infrastructure and support: about $5 [assumption].
- **Cash-out of free coins.** The average merchant gets $60 of free coins a month. If 20% of those end up cashed out, DealJo pays about $12. If 50% do, it pays about $30. Each dollar a customer cashes out is real money paid to Tremendous, about 3% on card funding.
- **Customer acquisition**, including referral bonuses at $2 each side.

**Contribution per merchant per month:**

| Case | Contribution | After replacing churned merchants (5%/mo churn, $700 to win each) |
|---|---|---|
| 20% of free coins cashed out | ~$102 | ~$67 |
| 50% of free coins cashed out | ~$84 | ~$49 |

**LTV:CAC check (research benchmarks):**
- SMB monthly churn is typically 3% to 5%, with 2026 sources at 6%.
- Field-sales cost to win a small business is unknown. Estimates range from $200 to $8,400.
- At 5% churn and $600 to $700 per merchant, LTV:CAC is about 2x, below the healthy 3x.
- At $1,200 per merchant it goes below 1x and loses money.

**Structural issues:**
- **Coin leakage.** Shop B honours coins it never sold and receives nothing. The more coalition-like the network, the more good merchants subsidise others.
- **Free coins as a liability.** DealJo gives away up to $50 to $100 of cashable value per merchant a month against a $99 to $199 price.
- **Top-up revenue.** At $55 for $50 of coins, top-ups earn little and add liability.

## 7. Projections (Calgary only, 3 years, USD)

**All inputs are assumptions** except the prices. The model: merchants added per month, monthly churn, free trial months, the share of free coins cashed out, merchant and customer acquisition cost, and operating cost (team and tools).

| Scenario | New merchants/mo (Y1, Y2, Y3) | Churn | Free months | Cash-out share | Merchant CAC | Opex/yr (Y1, Y2, Y3) |
|---|---|---|---|---|---|---|
| Bear | 2, 4, 6 | 7% | 6 | 30% | $1,200 | 180K, 220K, 260K |
| Base | 4, 8, 12 | 5% | 3 | 20% | $700 | 180K, 260K, 340K |
| Bull | 6, 14, 22 | 3% | 2 | 15% | $400 | 200K, 300K, 420K |

| Scenario | Merchants end Y1 / Y2 / Y3 | Revenue Y3 | Monthly recurring revenue at end of Y3 | Cumulative 3-year net |
|---|---|---|---|---|
| Bear | 17 / 40 / 67 | ~$37K | ~$7K | ~-$842K |
| Base | 37 / 93 / 161 | ~$143K | ~$19K | ~-$872K |
| Bull | 61 / 185 / 353 | ~$369K | ~$46K | ~-$741K |

Revenue counts subscriptions only. Order fees add about 3%.

**Break-even merchant count** (after replacing churned merchants):

| Annual opex | 20% cash-out | 50% cash-out |
|---|---|---|
| $150K (founder plus 1 salesperson, lean) | ~186 | ~254 |
| $250K | ~310 | ~423 |
| $400K | ~496 | ~677 |

**What this means:**
- Even a lean team needs about 190 to 250 paying Calgary merchants to break even. That is about 4% to 5% of all eligible independents in the city, and roughly 7 to 10 fully built neighbourhood strips of 25 merchants each.
- Losses in every scenario come mostly from opex, which is an assumption. The firm conclusion is narrower: **Calgary alone is roughly a break-even market at best.** The business only gets large through many cities, and each new city restarts the cold-start problem.

## 8. Why distribution is the hard part

Sources: `raw/04-distribution.md`.

1. **Two-sided cold start.** Customers will not install until there are shops near them to earn and spend at. Shops will not pay until customers walk in with the app. Both sides have to be built in the same few streets at the same time.
2. **Merchants are the hard side.** Every merchant needs an in-person sale, staff training, a QR stand and a habit change. There is no self-serve shortcut.
3. **The coalition feature scares merchants.** "Your customers' coins can be spent at the cafe down the street" is a selling point to customers but a worry for merchants.
4. **The incumbents are already in the till.** Square, Clover and Toast loyalty are one click inside a system the merchant already uses. DealJo is another app, another login and another bill at $99 or more.
5. **App fatigue on the customer side.** People already carry 8 to 15 programs, and Calgary Co-op's app already has 100,000+ local members.
6. **Density does not travel.** Winning Kensington does not help in Inglewood or 17th Ave, so every neighbourhood is a new launch.
7. **Estimated cost of one neighbourhood** [U, agent estimate]: 12 to 20 merchants and 300 to 500 active customers, about 6 to 9 months and CAD 60K to 120K before merchant subsidies.

**Most promising entry routes:**
- Partner with the Kensington BIA as the channel. It ran a CAD 40K gift-card scheme in 2020 and proposed a Shop Local campaign.
- One dense category strip first, such as cafes and food, rather than a broad mix.
- A founding-merchant offer (free months) plus a funded first-visit bonus for customers.

## 9. Why it could work

- Real customer pain: punch cards and single-shop apps give little value, and one wallet for the whole street is easy to understand.
- Real merchant pain: independents cannot afford chain-style loyalty and retention marketing.
- Canada is a strong loyalty market, and Air Miles' collapse left space for "earn anywhere" loyalty.
- No direct coalition competitor for independents in Calgary.
- BIAs are organised, funded and already run shop-local campaigns, so a channel exists.
- The product is already built, so testing in market costs time, not development.
- Privacy-first is a credible difference from data-selling cashback apps, if it holds up legally.

## 10. Why it might not work

- Distribution needs dense, simultaneous, in-person building of both sides, one neighbourhood at a time.
- A $99 entry price is above every standalone loyalty tool found ($15 to $79) and next to Square.
- Per-city market size is small, and break-even needs 4% to 5% of a whole city's independents.
- Coin leakage between merchants has no settlement mechanism.
- Free cashable coins put DealJo's own cash at risk.
- Regulation could block the coin model (all need a legal opinion):
  - The Retail Payment Activities Act may apply, because multi-merchant coins may not count as "closed loop".
  - FINTRAC money services rules may apply to cash-out.
  - Alberta's gift card rules ban expiry, which may conflict with 12-month coin expiry.
- Customer rewards are small and slow: 40 visits to cash out $20.
- Predecessors (Belly, Plenti, Air Miles, Ritual) show how hard and costly the model is.
- The product carries a lot of complexity before any customer validation.

## 11. Pivot directions to discuss

These are options to test against the evidence, not decisions.

1. **Sell to the BIA, not the merchant.** A district-owned rewards or gift-card currency, paid for by the BIA or city, where the coalition is the point. Kensington's 2020 gift-card scheme is a precedent. Question: will BIAs pay a yearly platform fee, and how much?
2. **Single-merchant retention tool.** Drop cross-merchant coins and cash-out, keep QR loyalty and broadcasts, and price at $29 to $49 against Stamp Me and Square. Question: is there any edge against POS-native loyalty?
3. **Order-ahead and pick-up for independents.** The Order Vault part of the product, at a 2.5% fee. Question: what does Ritual's failure teach, and is there a niche it missed?
4. **Brand-funded local cashback.** Brands pay for receipt-verified rewards at local shops, so merchants pay nothing. Question: can DealJo get brand budgets at small scale?
5. **Change market.** Bangladesh: the dev team seeded Dhaka data, there are bKash and Nagad wallets, and costs are lower. Question: is that the client's real home market, and do merchants there pay for software?
6. **Keep the thesis, shrink the test.** One strip, 15 merchants free for 6 months, prove repeat-visit lift and customer retention before any more building. Question: what result would justify continuing?

## 12. Verification status

Unverified or conflicting [U]:
- Square Loyalty Canada pricing: reported CAD 60, 100, 140, and also about $45 USD. The page did not show a price table.
- Kensington BIA member count: about 270, from one news source.
- Belly rebranding to Hatch Loyalty.
- One-neighbourhood cost and size estimates: agent estimates, not sourced.
- Field-sales CAC for small merchants: no source found.
- Independent share of businesses (50%): assumption.
- Tremendous fees: from search summaries, because the help pages blocked access.
- Regulatory points (RPAA, FINTRAC, Alberta gift card law, PIPEDA and Alberta PIPA privacy): direction only, legal opinion required.

Not covered: Scene+ and Aeroplan detail, Fetch, Drop, Upside and Ibotta in Canada, Thanx pricing, Calgary gym and personal-care counts, and consumer ICP at the Calgary level.

## Sources

Full source lists with URLs are in the raw research files:
- `raw/01-competitors.md`
- `raw/02-market-size.md`
- `raw/03-icp-economics.md`
- `raw/04-distribution.md`
