# Brief: DealJo investor deck, 15 slides

You are building a 15 slide investor deck for DealJo. Another session reviews your work. Build only what is described here.

## What DealJo is

DealJo is a Repeat Demand Engine for local shops. It connects to the till a shop already uses, learns how often each customer visits, and brings them back when they start to drift. Read `docs/DealJo-Business-Audit.md` from "Our Recommendation: A Repeat-Demand Engine" to the end before writing any slide. Every fact and number in the deck must come from that document. Ignore the old shared coin wallet model described in its first half, except where slide 3 needs it.

## Step 1, before building: outline for approval

Write the full slide by slide copy (headline, supporting lines, numbers, which placeholder goes where) as a plain list and show it to the user. Do not build any slide until the user approves that copy.

## Format

- Build the deck as pages inside the existing Next.js project at `web/`, under the route `/deck`.
- Each slide is a 16:9 frame (1920 by 1080 design size, scaled to fit the window), one slide per screen.
- Arrow keys and on-screen previous and next controls move between slides. A slide counter shows "3 of 15".
- Add a print stylesheet so the browser's print to PDF gives one slide per landscape page.
- `web/AGENTS.md` says this Next.js version has breaking changes. Read the relevant guide in `web/node_modules/next/dist/docs` before writing code.

## Design language: devl and coss ui

The devl library is the design language. A previous build was rejected for being hand-rolled, so this is the most important rule.

1. Read the devl skill at `.claude/skills/devl/SKILL.md`. Catalogue: https://devl.dev/llms.txt. Any item as markdown with source: add `.md` to its page URL.
2. Build slides from installed devl items and the coss ui primitives already in `web/components/ui` (Card, Badge, Button, Table, Progress, Separator, Avatar and so on) with their default styling. No bespoke styled boxes standing in for components.
3. Useful devl items already in the project: `tally-hero`, `feature-bento`, `versus-table`, `since-you-left`, `team-grid`, `mega-footer`, `inset-shell`, and the illustrations `sync-pair`, `plant-progress`, `carrier-bird`, `growth-chart`. Others worth checking: `stats-band`, `pricing-table`, `metric-card`, `dashboard-header`.
4. Target look: the devl.dev website itself. Lots of empty space, a centred content area, hairline borders, soft grey fills, small regular-weight text, restrained headings, colour used sparingly.

## Brand

- Logo: use `web/components/logo.tsx` as is. It is the word "Deal" followed by a green circle containing the script "Jo". Use its light variant on light slides and its dark variant on dark slides. Do not redraw it.
- Font: LINE Seed JP for everything, already set up in the project. Weight 400 for body, 700 for headings, never 800. The font Cookie appears only inside the logo.
- Colours: use the tokens in `web/app/globals.css`. Black #121212, white, green #1ED760 and greys. Green is a small accent only (a chip, a dot, one key number per slide at most). Never green text on a white background.
- Buttons, if any: the coss Button, pill shaped, normal case text, not uppercase.

## Light and dark

- Exactly 4 dark slides: 1, 4, 9 and 15.
- Exactly 11 light slides: all the others.
- Dark slides use the project's dark tokens (apply the `dark` class to that slide's frame), not a custom black.

## Images: placeholders only for now

Do not take or embed real screenshots or photos yet. Real images will be dropped in later. Wherever a slide calls for an image, place a clean placeholder: a rounded panel with a hairline border and soft grey fill, at the correct final size and aspect ratio, with a short centred label saying exactly what goes there, for example "Dashboard screenshot, 16:10" or "Homepage hero, 16:9" or "Cafe photo, 4:3". Keep every placeholder in one list in the code (label, aspect ratio, slide number) so they are easy to swap.

## Wording

- Use the marketing term "Repeat Demand Engine" (three words, capitalised, no hyphen) as the name of the category. It appears on slides 1 and 4 at least.
- Lead with the outcome: more returning customers, more revenue, every month. Never lead with points or loyalty.
- Never use em dashes, en dashes or middot separators anywhere, in copy or code. Use commas or line breaks. Write ranges as "5 to 10".
- No eyebrow labels (a small caption or chip above a slide headline).
- No code comments.
- Short lines. A slide has one headline and at most about 40 words of supporting text.

## Honesty rules

- DealJo is pre-launch. No customer counts, customer logos, testimonials or "trusted by" lines.
- Market and financial figures are projections from the audit. Label them as projections or estimates on the slide.
- Product figures such as "64 customers brought back" and "$3,120" are sample data. Label them "sample data".
- Where a fact is not in the audit (the amount being raised, team members), use a clearly marked placeholder in square brackets, for example "[AMOUNT]". Do not invent it.

## The 15 slides

| # | Theme | Slide | Content |
| --- | --- | --- | --- |
| 1 | Dark | Title | Logo. Headline "Turn first visits into regulars." Line: "The Repeat Demand Engine for local shops." |
| 2 | Light | The problem | Most first-time customers never come back. Regulars drift quietly. Owners have no time or data to act. |
| 3 | Light | Why loyalty tools do not fix it | They wait for the customer to return and stay silent for months in between. |
| 4 | Dark | The solution | DealJo, the Repeat Demand Engine, in one sentence. Placeholder: homepage hero. |
| 5 | Light | How it works | Four steps: it reads, it learns, it acts, it proves. |
| 6 | Light | Product: the dashboard | Placeholder: dashboard screenshot. Three callouts: revenue brought back, customers brought back, about to drift. |
| 7 | Light | Product: 14 automations | The five groups: bring customers back, fill demand, grow the basket, grow word of mouth, prove the results. |
| 8 | Light | Product: the customer side | The shop's own branded page, no app to install. Placeholder: phone screenshot. |
| 9 | Dark | Proof built in | "Revenue brought back", measured against a holdout group and tracked to the till. |
| 10 | Light | Market | About 500,000 businesses in the US, Canada and UK. Total market about $775M a year, serviceable about $310M. |
| 11 | Light | Business model | Free, Grow $89, Pro $249, Custom. About $129 average revenue per paying business, about 80% gross margin, about $2,500 lifetime gross profit. |
| 12 | Light | Competition | Loyalty tools versus DealJo comparison from the audit's positioning table, plus the named competitors. |
| 13 | Light | Go to market | App marketplaces starting with Shopify POS, 5 to 10 Calgary design partners, the 90 day plan. |
| 14 | Light | Three year scenarios | Conservative, base and strong: 700, 2,000 and 4,000 paying businesses at the end of year three, with the matching recurring revenue. |
| 15 | Dark | The ask | "[AMOUNT]", use of funds as placeholders, contact line. |

## Working in a shared folder

Two other sessions are editing `web/` right now. Stay inside your own files.

- You own: `web/app/(deck)/**` and `web/components/deck/**`, plus one data file `web/lib/deck-data.ts`.
- Do not edit: `web/app/(site)/**`, `web/app/(app)/**`, `web/components/sections/**`, `web/components/app/**`, `web/components/ui/**`, `web/components/logo.tsx`, `web/components/site-nav.tsx`, `web/components/site-footer.tsx`, `web/app/globals.css`, `web/app/layout.tsx`, `web/lib/sample-data.ts`, `web/lib/dashboard-data.ts`, `web/next.config.ts`, or any installed devl item in `web/components/*.tsx`. Import and use them through their props. If you need a changed version of one, copy it into `web/components/deck/` and edit the copy.
- If the shadcn CLI asks to overwrite an existing file, answer no.
- A dev server is already running at http://localhost:3100. Use it. Do not start another one and do not restart it. Do not run the production build.
- Keep the project compiling between edits. Write a file that provides an export before the file that imports it.
- Do not init git, commit or deploy.

## When you are done

Look at every slide in a real browser at 1440 by 900 and at 1920 by 1080, and check the print to PDF output. Then report:

1. Anything unverified or skipped, first.
2. Each slide with the devl item or coss primitives it is built from.
3. The list of placeholders (slide, label, aspect ratio).
4. Any place you departed from this brief and why.
