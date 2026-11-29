> Superseded on 2026-11-17 by pivot 2, the loyalty and growth SaaS for repeat-customer shops. See pivot-decisions.md and dealjo-audit-report.md. Kept for history.

# DealJo Pivot Concept

Updated 2026-11-17. Source of truth for the pivot section of the audit report. Decisions log: `pivot-decisions.md`.

## The idea in one line
DealJo becomes an AI-run demand generation platform for local restaurants, cafes and boutique shops. It keeps their customers engaged between visits, brings them back more often and turns them into word of mouth. The loyalty software is free; shops pay for the growth engine.

## The problem it solves
- Local businesses are good at their product, not at marketing. Time spent learning ads and content is time away from the business.
- Loyalty programs alone are slow and silent. Earning a free coffee takes 20 visits and 3 to 4 months, and nothing happens between those visits.
- The original DealJo needed hundreds of shops and thousands of customers before it was useful to anyone. The real need is demand generation for each individual shop, which works from shop number one.

## How it works
**For the shop's customers (no app install)**
- Each shop gets its own branded, mobile-first customer website, for example `loyalty.shop.com` or `shop.com/loyalty`, set up by DealJo at onboarding or self-served by the shop.
- Loyalty, offers, check-ins and referrals live on that page, with SMS, email and Wallet-pass reminders.
- `dealjo.com/offers` lists every offer from every DealJo shop, giving each shop extra local reach.

**For the shop owner**
- A dashboard showing visits, repeat customers, offer redemptions and campaign results.
- A request system for new campaigns and content, within a monthly quota.
- Strategy sessions on the higher tier.

**The engine behind it**
- The owner records short clips on their phone. AI turns them into a month of reels, posts and ad creative. AI edits and enhances real footage, and never generates or alters the food or product itself.
- Content is published automatically through a social media scheduling API (Outstand and Upload-Post).
- Retention campaigns (SMS, email, offers) run automatically, triggered by visit behaviour.
- Every campaign links to an offer or check-in, so results are measured in real visits, not likes.

## Pricing (ad spend always billed separately)
| Tier | Price | Delivery | Best fit |
|---|---|---|---|
| Free | $0 | Loyalty platform, customer site, offers, dashboard | Any local shop, the entry point |
| Growth | $299/mo | Fully AI automated | Cafes, bakeries, boutiques |
| Custom | $999 to $1,999/mo | About 70% automation, 30% human handling | Full-service restaurants, small multi-location groups |

## How it is different
| | Owner.com, Popmenu | Restaurant agencies | DealJo |
|---|---|---|---|
| Focus | Websites, online ordering, AI text marketing | Content and ads by hand | Repeat visits and demand |
| Content | AI-written posts | Manual shoots and editing | AI video from the shop's real footage |
| Price | $249 to $599/mo | $1,500 to $3,500+/mo | Free, $299, $999 to $1,999 |
| Proof of results | Website and order metrics | Reach and engagement | Visits, redemptions, repeat rate, visit lift vs a holdout group |
| Who | Restaurants | Mostly restaurants | Restaurants, cafes, boutiques, salons, studios |

## Why it can work
- Single-sided: valuable to one shop with no network needed. Starts with 2 or 3 shops.
- Three shops on Custom is $3,000+ a month from the first quarter, against about 190 shops needed to break even on the original model.
- Healthy margins if delivery stays automated: about 67% on $299, and 58% to 78% on the custom tier depending on human cost.
- Most of the existing build is reused: QR check-ins, offers, promos, broadcasts, referrals and customer profiles.
- Sequoia's "Services: The New Software" (2026) describes this shift: software that sells the outcome, not the tool.

## Go-to-market
1. Start with 2 or 3 Calgary shops as hands-on case studies with measured results.
2. The free tier plus a free audit or grader tool as lead generation, the tactic Owner.com uses.
3. Outbound sales into one vertical first (cafes and restaurants), since vertical-focused providers keep clients longer.
4. Partnerships with POS resellers and local creators.
5. Expand across Canada, then the US and UK.

## What changes from today's product
- **Kept:** loyalty, QR and receipt check-ins, offers, promos, broadcasts, referrals, merchant dashboard, admin.
- **Dropped:** coins spendable across shops, gift-card cash-out, the consumer app, the coalition network.
- **New:** branded customer websites, the content pipeline, scheduling API integration, campaign request system, results reporting.
