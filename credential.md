# Dealjo / Vint — Seed Data Reference

All accounts below were created by `scripts/seed_data.py`.
Passwords use the Dealjo dev convention — change everything before production.

## Admin

| Field | Value |
|-------|-------|
| Name | `Platform Admin` |
| Email | `admin@dealjo.dev` |
| Password | `Admin@1234` |
| User ID | `129eacfd-d2de-4d6f-8985-e32962676b61` |
| Role | admin |

## Merchant Accounts

All merchant accounts share the password `Merchant@1234`.

| Business Name | Owner Name | Email | Status | Category | Coords | Pending Days |
|---|---|---|---|---|---|---|
| The Brew House | James Holt | `brew@dealjo.dev` | **approved** | food_and_beverage | 24.9075, 91.8920 | global (7 days) |
| FitZone Gym | Priya Sharma | `fitzone@dealjo.dev` | **approved** | health_and_fitness | 24.9090, 91.8935 | 3 days (custom) |
| The Bookshelf | Oliver Green | `bookshelf@dealjo.dev` | **approved** | retail | 24.9060, 91.8905 | global (7 days) |
| Sunrise Bakery | Fatima Rahman | `bakery@dealjo.dev` | **pending** | food_and_beverage | 24.9100, 91.8950 | — |
| Shady Deals Co. | Ray Kwon | `shadyco@dealjo.dev` | **rejected** | retail | 24.9055, 91.8915 | — |
| Bad Actor Cafe | Vic Stone | `cafebad@dealjo.dev` | **suspended** | food_and_beverage | 24.9080, 91.8940 | — |
| Gone For Good Ltd | Ben Cross | `gonegood@dealjo.dev` | **banned** | misc | 24.9045, 91.8900 | — |

### Merchant Profile UUIDs

| Business | User ID | Profile ID |
|---|---|---|
| The Brew House | `2e6cbde9-a6e0-4e71-8d2a-f29a87730898` | `f8e3f3fc-7da1-444b-9368-9e54173293c3` |
| FitZone Gym | `400e9dfc-030b-4169-b6a3-64165dc376dc` | `33b56c97-466c-4420-8724-65a9d7e02cf6` |
| The Bookshelf | `eee50a3b-2f12-448f-980b-0545a7028d7b` | `2535d2fa-4fed-4a75-a434-d539f5059c50` |
| Sunrise Bakery | `57924580-b6fa-4bb4-9c0e-aa970d38a6aa` | `fe66088b-ffb9-40a9-bcec-f256cb0b628b` |
| Shady Deals Co. | `9af84308-e936-48de-bcdd-a93ac8515e0c` | `d974102d-123f-4f3d-bdc5-cf85e3b0fa7f` |
| Bad Actor Cafe | `db939237-91f7-4b1b-aea9-ca6c68cdc915` | `ce36c621-905e-49d6-be19-d5436a9355a7` |
| Gone For Good Ltd | `cdd80daa-7b22-4305-9362-a954bfc0d9a2` | `97874352-395f-4594-b1db-3d9a8f8477a6` |

## Customer Accounts

All customer accounts share the password `Customer@1234`.

| Full Name | Email | Phone | User ID | Notes |
|---|---|---|---|---|
| Alice Nguyen | `alice@dealjo.dev` | `+1 555 0101` | `ecda7cbb-1edb-49a3-9dc0-20cc3bb93951` | Active, subscribed to Brew + FitZone; 2 approved claims + 1 pending; 1 open dispute |
| Bob Martinez | `bob@dealjo.dev` | `+1 555 0102` | `dca78e4f-48a6-4ed1-b79b-a8f53af81e4b` | Active, subscribed to Brew + Bookshelf; 3 approved claims including 80pt spend |
| Carol Chen | `carol@dealjo.dev` | `+1 555 0103` | `f9283324-46e9-4e94-b015-52c7a49e5f6f` | Active, subscribed to all 3 merchants; admin-credited 500pts; platform-level dispute |
| Dave Okafor | `dave@dealjo.dev` | `+1 555 0104` | `731e0883-cc50-4f0b-9fac-9d6f4cac2bde` | Notifications globally paused; Brew sub paused; FitZone sub inactive |
| Eve Patel | `eve@dealjo.dev` | `+1 555 0105` | `d5968920-8e4b-4c99-88dc-a2796f6312c0` | FitZone sub only; broadcasts disabled; 20pts pending |

### Customer Wallet Balances (per-merchant; derived from seed transactions)

| Customer | Merchant | Earn | Admin Credit | Spend | Net Active | Net Pending |
|---|---|---|---|---|---|---|
| Alice | Brew House | 50 | 100 | 0 | 150 | 0 |
| Alice | FitZone | 20 | 0 | 0 | 0 | 20 |
| Bob | Brew House | 50 | 0 | 0 | 50 | 0 |
| Bob | FitZone | 150 | 0 | 80 | 70 | 0 |
| Bob | Bookshelf | 30 | 0 | 0 | 30 | 0 |
| Carol | Brew House | 0 | 500 | 100 | 400 | 0 |
| Carol | FitZone | 200 | 0 | 0 | 200 | 0 |
| Carol | Bookshelf | 0 | 0 | 0 | 0 | 0 |
| Dave | — | 0 | 0 | 0 | 0 | 0 |
| Eve | FitZone | 20 | 0 | 0 | 0 | 20 |

> Active = `points_active_at` is in the past. Pending = `points_active_at` is in the future.

## Offers

| Title | Merchant | Type | Points | Active | Expires |
|---|---|---|---|---|---|
| Morning Coffee Discount | The Brew House | discount | 50 | ✓ active | +60 days |
| Friday Flash Deal | The Brew House | flash_deal | 100 | ✓ active | +30 days |
| First Visit Free Cookie | The Brew House | new_customer | 20 | ✗ archived | expired (-1 day) — **archived** |
| VIP Monthly Pass | FitZone Gym | vip_deal | 200 | ✓ active | +80 days |
| Daily Check-In Reward | FitZone Gym | check_in | 20 | ✓ active | +180 days |
| New Member Bonus | FitZone Gym | new_customer | 150 | ✓ active | +120 days |
| Student Discount | The Bookshelf | discount | 30 | ✓ active | +100 days |
| Summer Reading Deal | The Bookshelf | flash_deal | 80 | ✗ archived | expired (-30 days) — **archived** |

### Offer UUIDs

| Offer | UUID |
|---|---|
| Morning Coffee Discount | `147ff8ea-f13b-44de-afac-99029042406c` |
| Friday Flash Deal | `ed717f29-6cb5-4f02-986f-4ea1fd6e35c1` |
| First Visit Free Cookie | `bf4f1482-75d9-4a7a-ba2d-497b474b28aa` |
| VIP Monthly Pass | `ae5e7548-a809-494e-8b48-64e007c3defc` |
| Daily Check-In Reward | `2eb84da0-44c6-4f21-bfb4-729a5525dc9f` |
| New Member Bonus | `01721b8b-be2a-478d-9f8a-b6be52c2fb9d` |
| Student Discount | `50fd4ae3-a624-4c81-860b-7fa835946127` |
| Summer Reading Deal | `7dea9573-38a9-483f-883c-13455ae5b818` |

## Subscriptions

| Customer | Merchant | Active | Broadcasts | Paused | Channel |
|---|---|---|---|---|---|
| Alice | The Brew House | yes | yes | no | push |
| Alice | FitZone Gym | yes | yes | no | in_app |
| Bob | The Brew House | yes | yes | no | push |
| Bob | The Bookshelf | yes | yes | no | email_digest |
| Carol | The Brew House | yes | yes | no | push |
| Carol | FitZone Gym | yes | yes | no | push |
| Carol | The Bookshelf | yes | yes | no | push |
| Dave | The Brew House | yes | yes | **yes** (paused) | push |
| Dave | FitZone Gym | **no** (unsubscribed) | yes | no | push |
| Eve | FitZone Gym | yes | **no** (disabled) | no | in_app |

## Claims

| # | Customer | Merchant | Offer | Type | Status | Points | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Alice Nguyen | Brew House | Morning Coffee Discount | scan | approved | 50 | Points active (-5 days) |
| 2 | Alice Nguyen | FitZone | Daily Check-In | scan | approved | 20 | Points still pending (FitZone 3-day window) |
| 3 | Alice Nguyen | Brew House | Morning Coffee Discount | manual | pending | 50 | Awaiting merchant approval |
| 4 | Bob Martinez | Brew House | Morning Coffee Discount | scan | approved | 50 | Points active |
| 5 | Bob Martinez | The Bookshelf | Student Discount | manual | approved | 30 | Points active |
| 6 | Carol Chen | FitZone | VIP Monthly Pass | scan | approved | 200 | Points active |
| 7 | Carol Chen | Brew House | Friday Flash Deal | manual | rejected | 0 | Bad receipt |
| 8 | Dave Okafor | Brew House | Morning Coffee Discount | scan | pending | 50 | In review |
| 9 | Eve Patel | FitZone | Daily Check-In | scan | approved | 20 | Points pending (3-day window) |
| 10 | Carol Chen | The Bookshelf | Student Discount | manual | pending | 30 | Awaiting merchant approval |
| 11 | Bob Martinez | FitZone | New Member Bonus | scan | approved | 150 | Points active (-1 day) |

### Claim UUIDs

| # | UUID |
|---|---|
| 1 | `f939b3e3-6b31-426d-a26f-a55ddb981353` |
| 2 | `099c8912-cef3-4948-af6a-5aa5ddbd6dff` |
| 3 | `6815e546-49ac-4c19-abec-72efb4162e3b` |
| 4 | `139bbd5c-5246-4ebc-8f08-531b764ce878` |
| 5 | `acf23419-a580-4110-afdd-867fdabdf9c3` |
| 6 | `d1feafa6-26a4-4ea3-88c2-b62c3d2759c9` |
| 7 | `4fb61aa0-4cb6-433c-9e91-16dac476aaf7` |
| 8 | `47c5d4ff-5c19-4f01-978e-8ba994e57869` |
| 9 | `e8e8e72d-7d61-4346-98c2-3dfc1f99e8f2` |
| 10 | `183c0778-2b02-4ac9-9343-38f0627fabbf` |
| 11 | `1b44d711-7a87-4acf-94cc-11457b2e5717` |

## Broadcasts

| # | Merchant | Title | Status | Offer Attached | Delivered To | Opened By |
|---|---|---|---|---|---|---|
| 1 | Brew House | Weekend Special — Friday Flash Deal Is Back! | sent | Friday Flash Deal | alice, bob, carol | alice, bob |
| 2 | Brew House | Thanks for Being Our Loyal Customers! | sent | — | alice, bob, carol | carol |
| 3 | FitZone | New VIP Monthly Pass — Earn 200 Points! | sent | VIP Monthly Pass | alice, carol | alice |
| 4 | FitZone | Summer Schedule Update (Draft) | draft | — | — | — |
| 5 | The Bookshelf | Monthly Book Club — This Thursday! | sent | — | bob, carol | carol |

### Broadcast UUIDs

| # | UUID |
|---|---|
| 1 | `c268731e-67a1-403d-8c04-b58d0c780b63` |
| 2 | `a3d1f0aa-1c13-4941-a21e-a9b9fa18dd43` |
| 3 | `fe364f89-d90d-4286-be84-3f3afc2fa04e` |
| 4 | `2ab10e9e-53b7-4905-9bcf-51ed2411b437` |
| 5 | `8bd6607c-5190-44af-9581-3d4619c794e5` |

## Disputes

| # | Filed By | Against | Status | Notes |
|---|---|---|---|---|
| 1 | Alice Nguyen | The Brew House | open | Points not credited — linked to claim #1 |
| 2 | Bob Martinez | The Brew House | resolved | Overcharge — refund issued + 20 goodwill pts |
| 3 | Carol Chen | Platform / Admin (merchant_id=null) | open | Privacy concern — admin-targeted complaint |
| 4 | Dave Okafor | FitZone Gym | rejected | Double-charge claim — no evidence found |

### Dispute UUIDs

| # | UUID |
|---|---|
| 1 | `cb062d2f-1c4e-44d9-ac38-851994f3b68f` |
| 2 | `a2e608af-1b40-4628-b856-1fbf23fa1124` |
| 3 | `02317b8b-052e-4bbe-97c4-8ded06658b5d` |
| 4 | `07d8ce8b-45b3-4a89-a3a3-901c47d1b1b2` |

## Quick Login Cheat Sheet

| Role | Name | Email | Password |
|---|---|---|---|
| Admin | Platform Admin | `admin@dealjo.dev` | `Admin@1234` |
| Merchant (approved, Brew) | James Holt | `brew@dealjo.dev` | `Merchant@1234` |
| Merchant (approved, FitZone) | Priya Sharma | `fitzone@dealjo.dev` | `Merchant@1234` |
| Merchant (approved, Bookshelf) | Oliver Green | `bookshelf@dealjo.dev` | `Merchant@1234` |
| Merchant (pending) | Fatima Rahman | `bakery@dealjo.dev` | `Merchant@1234` |
| Merchant (rejected) | Ray Kwon | `shadyco@dealjo.dev` | `Merchant@1234` |
| Merchant (suspended) | Vic Stone | `cafebad@dealjo.dev` | `Merchant@1234` |
| Merchant (banned) | Ben Cross | `gonegood@dealjo.dev` | `Merchant@1234` |
| Customer | Alice Nguyen | `alice@dealjo.dev` | `Customer@1234` |
| Customer | Bob Martinez | `bob@dealjo.dev` | `Customer@1234` |
| Customer | Carol Chen | `carol@dealjo.dev` | `Customer@1234` |
| Customer (notifs paused) | Dave Okafor | `dave@dealjo.dev` | `Customer@1234` |
| Customer (no broadcasts) | Eve Patel | `eve@dealjo.dev` | `Customer@1234` |

## Feature Coverage Matrix

| Feature | Covered by seed data |
|---|---|
| Merchant status: all 5 states | pending, approved, rejected, suspended, banned — one merchant each |
| Per-merchant points_pending_days | FitZone uses 3-day window; others use global 7-day default |
| Offer type: all 5 types | discount, flash_deal, new_customer, vip_deal, check_in |
| Offer archived (is_active=False) | Brew 'First Visit Free Cookie', Bookshelf 'Summer Reading Deal' |
| Claim type: scan + manual | both types present across 11 claims |
| Claim status: all 3 states | pending, approved, rejected |
| Broadcast without offer | bc2 (Brew thanks), bc5 (Bookshelf club) |
| Broadcast with offer attached | bc1 (Brew flash), bc3 (FitZone VIP) |
| Broadcast in draft state | bc4 (FitZone summer schedule) |
| Subscription paused | Dave → Brew House |
| Subscription inactive | Dave → FitZone (unsubscribed) |
| Subscription broadcasts=False | Eve → FitZone |
| Global notifications paused | Dave (user-level pause) |
| Dispute against merchant | d1 (open), d2 (resolved), d4 (rejected) |
| Dispute against platform (null merchant) | d3 (carol, open) |
| Admin credit (wallet) | Alice (+100), Carol (+500) |
| Broadcast delivery + open tracking | bc1: alice+bob opened; bc5: carol opened |
