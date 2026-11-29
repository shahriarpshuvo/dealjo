# DealJo: ICP and business model economics (raw research)

Date of research: 2026-11-17
Scope: merchant ICP, SMB SaaS benchmarks, consumer loyalty behaviour, coin economics, Canadian regulation, one-merchant unit economics model.

Verification legend: **[P]** primary or official page, **[S]** secondary (vendor or aggregator blog), **[U]** unverified (figure seen only in a search summary, the page did not load or the number was not confirmed on the page).

Several primary pages returned 403, 404, 429 or unreadable markup during fetch. Those are listed in the Gaps section, not silently replaced.

---

## 1. Merchant ICP

### What the research supports

Loyalty economics are strongest where visit frequency is high and the average ticket is modest. Coffee, quick service, bakery, salons and fitness studios fit that pattern. Visit frequency and repeat rate drive the value of a stamp or coin program more than margin alone.

- Loyalty members spend more than non-members, but the size of the gap is contested and mostly from vendor sources.
  - Merkle (2025, as reported by Blippr): members spent 18% more annually than non-members on average. The same source flags that this does not separate program effect from selection. [S] https://blippr.com/about/customer-loyalty-stats
  - Accenture (as cited by a search roundup): loyalty joiners generate 12 to 18% more incremental revenue. Original report not retrieved. [S, U] https://www.sellerscommerce.com/blog/customer-loyalty-statistics/
  - Paytronix (vendor blog): enrolled customers spend 38% more per visit than walk-ins. Underlying study not traced. [S, U] https://www.paytronix.com/blog/effectiveness-of-loyalty-programs
  - Small-business data point: a Rapid Garden POS analysis of 148 US garden centers found loyalty customers had a median basket of $106.75, 5.24% above non-loyalty shoppers. [S] https://www.sellerscommerce.com/blog/customer-loyalty-statistics/ (aggregator summary of the POS analysis; original not retrieved)
- Redeeming members look far stronger than enrolled members, which mostly reflects selection. One roundup claims redeemers spend 3.1x more than non-redeemers. [S, U] https://blippr.com/about/customer-loyalty-stats

### Retention versus acquisition cost

- The "5x to 25x" cost-of-acquisition claim and the "5% retention increase gives 25 to 95% profit increase" claim are widely repeated. The primary citation (Reichheld, Bain or HBR) could not be confirmed from search results. [S, U] https://mailmodo.com/guides/customer-retention-statistics
- Treat these as directional. Do not quote them as hard numbers in investor material until the primary source is checked.

### Merchant marketing and loyalty spend

- Gartner 2025 CMO Spend Survey: marketing averaged 7.7% of company revenue. Sample is mostly companies above $1 billion revenue, so it is not an SMB benchmark. Gartner 2026 reports 7.8%. [S] https://stealthagents.com/research/smb-marketing-budget-statistics-2026/ (secondary summary of Gartner; Gartner page not fetched)
- The CMO Survey (Duke, spring 2025): marketing at 9.4% of revenue, US-centric, large-firm weighted. [S] same source family as above
- SBA rule of thumb cited by several blogs: 7 to 8% of gross revenue for businesses under $5 million. Not confirmed on an official SBA page. [S, U] https://www.truefuturemedia.com/articles/marketing-budget-small-business
- Intuit SMB MediaLabs 2025: average small business advertising budget about $78,000 (US, 1,006 respondents). Dollar figure, not a percent. [S] https://quickbooks.intuit.com/r/small-business-data/advertising-trends-2025/
- UK SMEs (2025 consultancy survey, per search summary): 58% spend under GBP 250 per month. Sample size not disclosed. Source page not identified. [U]

**Implication for ICP:** a merchant that spends 7 to 8% of revenue on marketing is a plausible buyer. A $75/month tool is about 0.5 to 1% of revenue for a shop doing roughly $10,000 to $15,000 per month, which is a low-friction purchase if the tool produces repeat visits.

### What small merchants pay today

| Product | Price signal | Confidence | Source |
|---|---|---|---|
| Square Loyalty (Canada, visit-based tiers) | CAD 60, 100, 140 per location per month for up to 500, 501 to 1,500, and 1,501 to 10,000 loyalty visits (as reported in search summary of the Square CA help page) | [U] | https://square.com/help/ca/en/article/6382 |
| Square Loyalty (Australia help page, same visit bands) | AUD 49, 99, 149 per location per month (per search summary) | [U] | https://square.com/help/ca/en/article/6382 (search summary) |
| Square Plans (Oct 2025 announcement) | USD 49 (Plus) and 149 (Premium) per location per month; loyalty reported as bundled in Plus | [S] | https://squareup.com/us/en/the-bottom-line/inside-square/pricing-plans |
| Square Loyalty (older third-party figures) | about USD 45 per location per month | [S, U] | https://www.softwareadvice.com/ca/customer-loyalty/square-loyalty-profile/ |
| Fivestars | Quote-based. Third-party estimates range from USD 199 to 349 per month and conflict with each other. Shopify integration app is a different product, USD 19 to 349 per month. | [S, U] | https://costbench.com/software/loyalty-program/fivestars/ ; https://apps.shopify.com/fivestars-loyalty-rewards |

Notes:
- Square's visit-based bands are the closest direct pricing anchor for DealJo. The Canadian band of CAD 60 to 140 is a good comparison for a CAD 60 to 100 DealJo Tier 1.
- Thanx pricing was not retrieved.

---

## 2. Small-merchant SaaS benchmarks

### Monthly churn (SMB)

- Commonly cited range: 3 to 5% monthly logo churn for SMB, with some sources up to 7%. [S] https://userjot.com/blog/saas-churn-rate-benchmarks
- Higher estimates: 6.4% monthly (Focus Digital) [S] https://focus-digital.co/?p=6073 ; 6.2% median for SMB in a 2026 cohort study of 38 clients, up from 4.4% in 2022 [S] https://visionary-marketing.co.uk/blog/saas-churn-benchmarks-2026
- Lower median: 4.7% monthly for SMB logo churn [S] https://www.smbs.com/statistics/saas-churn-rate
- Mid-market 1.5 to 3%, enterprise 0.7 to 2% (same family as first bullet) [S]

Planning assumption: 5% monthly for SMB SaaS, with 3% as the good case and 7% as the bad case. A loyalty tool that merchants use daily may churn less, but no source confirms that.

### CAC and payback for field or sales-assisted SMB

- No source found for door-to-door or field sales CAC specifically.
- Field-sales payback median 16 to 22 months, bottom quartile 36 months [S] https://www.digitalapplied.com/blog/saas-statistics
- Sales-assisted SMB and mid-market payback 12 to 19 months [S] https://www.saashero.net/strategy/maxio-cac-benchmarks-b2b-saas/
- Pure SMB payback 8 to 12 months (one source), 12 to 15 months median attributed to OpenView 2025 (another), under 12 to 18 to 24 months (a third) [S, U] https://stealthagents.com/research/startup-cac-payback-period-benchmarks-2026
- SMB CAC conflicts: about USD 1,100 to 1,400 median [S, U] https://stealthagents.com/research/saas-startup-metrics-statistics-2026 ; USD 200 to 700 [S, U] https://foundrycro-marketing.pages.dev/blog/saas-marketing-benchmarks-2026/ ; USD 2,000 to 8,400 for sales-assisted SMB and mid-market [S] https://www.saashero.net/strategy/maxio-cac-benchmarks-b2b-saas/
- Self-serve or product-led payback is much shorter, 6 to 11 months [S] same source as above.
- Benchmarkit 2025: median new-customer CAC ratios up 14% year over year [S] https://www.saashero.net/strategy/performance-saas-leadgen-hubspot-alternatives/

### Restaurant and small food business failure

- The "90% fail in year one" figure is treated as a myth in the sources reviewed. [S] https://www.owner.com/blog/restaurant-failure-rate
- BLS-derived first-year failure for restaurants: about 17% (83.1% first-year survival, 51.4% at 5 years, 34.6% at 10 years) [S] https://www.restroworks.com/blog/restaurant-failure-statistics/ (vendor summary of BLS; not checked against BLS tables)
- Accommodation and food services first-year failure ranged from 9.7% (2016) to 21% (2008) [S, U] https://www.owner.com/blog/restaurant-failure-rate
- Academic and other: 17% first-year failure across 81,000 full-service restaurants over 20 years; Cornell Columbus, Ohio study 26%; National Restaurant Association 30% (not BLS) [S, U] https://oysterlink.com/spotlight/restaurant-success-failure-statistics

Implication: for a cohort of new merchants, plan for 15 to 25% failure in year one. Churn from closures is separate from subscription churn.

---

## 3. Consumer ICP and app fatigue

### How many loyalty programs people hold

- Deloitte (2025, 5,564 US loyalty members, Sept to Oct 2025): average consumer enrolls in 8 programs and actively uses 5. Most rigorous source found. [P] https://www.deloitte.com/us/en/insights/industry/retail-distribution/reshaping-customer-loyalty-programs.html
- EY Loyalty Market Study 2025 (1,600+ consumers): 92% enrolled in at least one program, almost 50% in more than five. [P] https://www.ey.com/content/dam/ey-unified-site/ey-com/en-us/campaigns/cmo/documents/ey-loyalty-market-study-2025.pdf
- Upside, via eMarketer: 17.4 programs enrolled, 8.4 active; enrolment up 60% in a decade, active use up 8%. [S] https://www.emarketer.com/content/why-loyalty-programs-hitting-growth-ceiling
- Bond Brand Loyalty 2025 (secondary citation): 17.4 memberships, 8.8 active. [S, U] https://blippr.com/about/customer-loyalty-stats
- LoyaltyLion (US, e-commerce programs only): 3.16 enrolled, 2.77 active. [S] https://www.fitsmallbusiness.com/smb-news/retail-loyalty-programs-2026/ (summary of the study)

**Read:** about 35 to 60% of enrolled programs are active. Enrolment is not the constraint. Daily relevance and low friction are.

### Engagement and retention of loyalty apps

- No reliable app-specific retention data was found in this pass. The best available proxy is the active-to-enrolled ratio above.
- Gap: multi-merchant cashback app retention (Fetch, Ibotta, Dosh) was not researched. This needs a separate search before the consumer ICP section can be called complete.

### Demographics

- Not researched in depth. The EY and Deloitte surveys report consumer loyalty by share and count, not by age cut for cashback apps. Needs a follow-up pass with Canadian data (Calgary or Alberta) if available.

---

## 4. Coin economics

### Who funds rewards

- Model options, from the sources reviewed (no primary source on coalition funding models was retrieved):
  - Merchant pays for coins it issues (complimentary coins are an expense for the merchant, as in DealJo's plan).
  - Platform funds coins from subscription and fee revenue, and carries liability as breakage offsets cost.
  - Cross-merchant redemptions need a settlement pool. Recommended design to test: each merchant funds a pool proportional to coins it issued, and redemptions draw from the pool, with a monthly true-up. This is a recommendation, not a sourced practice.

### Breakage

- Typical retail loyalty breakage: 20 to 30%. Bond Brand Loyalty: nearly 30% of points unredeemed per year. [S] https://www.leat.com/resources/insights/loyalty-program-breakage (Leat, vendor blog, figures in the aggregator summary of the same topic)
- Rivo (vendor blog): 26.2% of all points unspent across programs; B2B and travel 70 to 85% expire unredeemed. [S] https://www.rivo.io/blog/points-expiry-impact-statistics
- Dutch Bros annual report (2022, per search summary; annual report not fetched): about 16% of points collected in 2021 expired unredeemed. [S, U] https://www.leat.com/resources/blog/loyalty-program-breakage
- Formula: breakage = unredeemed points / points earned, or 1 minus redemption rate. [S]

**Implication for DealJo:** a coin with a fixed USD value and an expiry on inactivity will show breakage that depends heavily on expiry. Model 20 to 30% as a base and do not book breakage as revenue until the accounting treatment is confirmed with an accountant (IFRS 15 or ASPE treatment, not researched here).

### Gift card cash-out cost (Tremendous)

- Tremendous help center (fee structure, as surfaced in search summary): no platform fee, no minimums, no subscription. Merchant gift cards carry no redemption fee on the recipient side. [U, page returned 403] https://help.tremendous.com/hc/en-us/articles/21246396318739-Are-recipients-charged-fees
- Credit card funding: 3% non-refundable processing fee per the help center (one comparison says 2.9%). [U] same source
- If the sender passes monetary fees through, a 6% deduction from the reward amount applies to monetary options, and at least one no-fee product must be offered. [U] https://help.tremendous.com/en/articles/monetary-option-fees (403 on fetch, from search summary)
- Other payment methods (Venmo, PayPal, Cash App, bank transfer): 4 to 6% per one third-party comparison. [S, U] https://www.g2.com/products/tremendous/discuss

Cost model: if DealJo funds 3% card fees on every top-up and cash-out is brand-card only, the cost is roughly 3% of face value per funded load. Confirm current rates on Tremendous's pricing page before use.

### Regulation in Canada

**Retail Payment Activities Act (RPAA), Bank of Canada**
- Bank of Canada supervises retail payment service providers. Registration is required before performing retail payment activities. [S] https://www.bankofcanada.ca/2024/10/criteria-for-registering-payment-service-providers/
- Closed-loop instruments are listed as excluded from the RPAA definition, usable only with the issuing merchant or a defined merchant group. Coalition coins usable across many merchants may not be closed loop in the regulatory sense. This is the single most important open legal question. [S] https://www.goodmans.ca/insights/article/the-retail-payment-activities-act-the-countdown-to-registration-has-begun
- Safeguarding requirements apply where funds are held idle or stored for future use. Coins held as a stored balance may trigger this. [S] https://wiki.private.law/en/rpaa-canada
- One-time registration fee reported as CAD 2,500, adjustable for inflation. [S, U] https://wiki.private.law/en/rpaa-canada
- Dates in the sources conflict (regulations published 22 Nov 2023, registration from Nov 2024, full obligations Sept 2025). Confirm the current status on the Bank of Canada pages before relying on dates. [S, U]

**FINTRAC (money services business)**
- FINTRAC's view, as described in an MNP article: a business that transfers money as a service is an MSB, while one that moves funds to support its own service is not. Cash-out of coins to a third-party gift card may look like value transfer on behalf of a customer. [S] https://www.mnp.ca/en/insights/directory/payment-service-providers-and-aml-compliance-in-canada
- FATF treats limited-purpose payment services (funds used only within a few merchants, limited goods) as closed-loop-like and lower risk. This is FATF's view, not FINTRAC's. [S] same MNP source
- FINTRAC updates effective 1 Oct 2025: agent eligibility verification and record-keeping updates for MSBs. [S] https://www.mccarthy.ca/en/insights/blogs/techlex/reminder-new-fintrac-requirements-effective-october-1-2025 (page returned 429 on fetch; content from search summary)
- Gap: FINTRAC's "prepaid payment product" guidance text was not retrieved. Start there.

**Provincial gift card law (Alberta)**
- Alberta's Gift Card Regulation under the Consumer Protection Act: gift cards bought in Alberta may not carry expiry dates or fees that reduce value over time, including cards bought online. [S] https://www.alberta.ca/information-about-gift-cards
- Penalties cited: fines up to CAD 300,000, up to 2 years in prison, or both. [S, U] same source family
- Open question: whether DealJo coins are a "gift card" under the regulation. Expiry on inactivity could conflict. A legal opinion is needed before launch. Exemptions were not confirmed.
- Unclaimed property rules for forgotten balances: not confirmed for Alberta.

**Privacy (for positioning)**
- Not researched in this pass. The "privacy first, never sells your data" claim needs a check against PIPEDA and Alberta PIPA obligations before marketing uses it.

### Cross-merchant settlement

- No source found that describes a published settlement model for multi-merchant coins in Canada.
- Analogues to check in a follow-up pass: Ibotta and Fetch cashback settlement (merchant pays commission on attributed sales), and interchange-style clearing.
- Design options to decide on (not sourced):
  1. Coin issuer pays: the merchant that issued the coin funds its face value when spent elsewhere (cleanest, but penalises merchants that issue more).
  2. Pool model: every merchant pays a monthly fee into a pool sized to coins outstanding, and redemptions draw from the pool (needs liability accounting).
  3. Redeeming merchant is reimbursed by the platform at a discount (merchant gets a cash-equivalent but takes a haircut, simplest for the spender merchant).
- Recommendation to validate with the lead: option 2 or 3 with a visible rule, because option 1 makes the coalition pay the least-used merchants.

---

## 5. Unit economics model, one merchant

### Assumptions (explicit)

- Price per month (Tier 1): USD 75 base. Anchored on Square CA visit-band tiers of CAD 60, 100, 140 and US Plus at USD 49. Price is an assumption, not a DealJo decision.
- Subscription gross margin: 80% base (payment, hosting, support, gift-card fees attributable to merchant). Assumption.
- Monthly logo churn: 5% base (SMB range 3 to 7%).
- CAC: field or sales-assisted. Base USD 600. Assumption. Benchmarks in section 2 range USD 200 to 8,400, so this is a deliberately narrow planning value and must be tested.
- Excluded from this model: coin top-up margin, 2.5% service fee revenue, no-show fees, breakage income, and coin liability cost. Those change the model materially and need their own model.
- LTV = price x gross margin / churn (no discounting, no expansion).
- Payback = CAC / (price x gross margin).

### Three scenarios

| Metric | Optimistic | Base | Pessimistic |
|---|---|---|---|
| Price per month (USD) | 100 | 75 | 60 |
| Gross margin | 85% | 80% | 70% |
| Monthly gross profit per merchant | 85.00 | 60.00 | 42.00 |
| Monthly churn | 3% | 5% | 7% |
| Expected lifetime (months, 1 / churn) | 33 | 20 | 14 |
| LTV (USD) | 2,833 | 1,200 | 600 |
| CAC (USD) | 300 | 600 | 1,200 |
| LTV:CAC | 9.4x | 2.0x | 0.5x |
| CAC payback (months) | 3.5 | 10.0 | 28.6 |

Reading: the base case clears the common 3x threshold only if CAC is under about USD 400. The pessimistic case does not pay back within 2 years. Field-sales CAC is the single variable that decides viability. Churn is second.

Merchant-side check (the merchant has to earn back the fee): a USD 75 per month fee needs roughly 75 / (average visit value x margin) extra visits per month. At a USD 20 ticket and 40% contribution margin, that is about 9.4 extra visits per month. This is a derived number from assumptions, not a sourced one, and it should be tested with real pilot merchants.

---

## Gaps and what was not verified

1. Tremendous fee pages returned 403. Fee figures are from search summaries.
2. FINTRAC prepaid payment product guidance text was not retrieved. Closed-loop position under FINTRAC is unresolved.
3. Bank of Canada RPAA pages: direct fetch returned 404, and the search results carried odd dates. Current registration status and closed-loop exclusion text need a direct check.
4. Square Canada loyalty page: fetch returned markup without the price table, so Canadian band prices are from a search summary and marked [U].
5. Door-to-door or field CAC: no source found.
6. Cashback app retention and demographics: not researched.
7. Cross-merchant settlement: no published Canadian model found. Analogues not checked.
8. Privacy regulation (PIPEDA, Alberta PIPA) and the "never sells your data" claim: not checked.
9. Alberta gift card exemptions and unclaimed property rules: not confirmed.
10. Reichheld 5x and 25 to 95% claims: primary citation not found.
11. Thanx pricing: not retrieved.
12. Breakage accounting treatment (IFRS 15 or ASPE): not researched.

Recommended next steps:
- Get a Canadian legal opinion on RPAA closed-loop status and Alberta gift card rules before launch. This is the biggest risk to the coin model.
- Pilot 5 to 10 merchants to measure visit lift and real CAC.
- Run a second research pass on cashback app retention and cross-merchant settlement analogues.
