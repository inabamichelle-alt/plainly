# Plainly SDD (Spec-Driven Development)

This is the master specification for **Plainly**, a fictitious European digital bank. It says what the app does, for whom, and how it behaves when things go wrong. The app is built from these pages: if something is not written here, it is not built, and if the app and the spec disagree, one of them gets corrected.

**Tagline:** Banking for all  
**Status:** official, version 1.28, 31 December 2026  
**Purpose:** a playable prototype for the AI Playground section of [michelleinaba.framer.website](https://michelleinaba.framer.website/)

## How to read it

- **Short on time?** Read page 1 (what Plainly is) and page 3 (the demo customer). They explain most decisions.
- **Pages 4 to 7** hold the features, one page per build stage. Every feature has the same parts: what it is for, use cases, rules and edge cases.
- **A use case** is something a customer wants to do. **An edge case** is what happens when it doesn't go to plan.
- **Every line has a code**, such as SEND-4 for a use case or SEND-E4 for an edge case. Use the code to comment or ask for a change, for example "change SEND-E4".
- **This spec exists in two places:** a Notion document and .md files. The words are identical, and every change is made in both.
- **The right-hand column is the test.** A feature is finished only when the app does exactly what that column says.

## Decisions already made

| Decision | Choice |
| --- | --- |
| Name | Plainly |
| Type of bank | European, in euros, digital only, with no human account manager |
| Who must find it easy | Anyone from 20 to 75, on their own phone, without help |
| Depth | Full product: everyday banking, international, savings, investments, credit and insurance |
| My account | Personal details, account information and settings in one place, as easy to find as in Wise or Nubank |
| Assistant | Prepared questions and answers, not a real AI. 302 answers on investing, common bank questions and Nina's own money. Unknown questions get an honest message |
| First view | A ready-made customer with months of transactions, plus an optional account opening |
| Build order | Four stages. The assistant grows with each one |
| Cost | Zero. No paid services, plans or data |
| Code and publishing | The code, its history and a copy of this spec are kept on GitHub. The app goes on Vercel only when it is finished |
| Colors | Petrol, lilac and coral, chosen from three prototypes. Values and rules are on page 2. The app must not look like Nubank, Wise or BNP Paribas |

## Design choices

These were needed to write a complete spec. Each one is easy to change now and harder to change once the app is built.

| Choice | Why | Where |
| --- | --- | --- |
| The tagline is "Banking for all" | It says who the bank is for | Everywhere |
| The demo customer is Nina Keller, 38, living in Brussels | A mid-life customer has a reason to use every product | Page 3 |
| The app always opens on the same day, Thursday 18 March 2027 | Every balance, chart and assistant answer stays correct | Page 3 |
| Shops, companies and funds are invented. WhatsApp is named only as a way to get a code or to share | Avoids using real brands without permission | Page 3 |
| One app for all ages, with an optional Simple view that is never switched on by age | Nobody should be labelled as old | Page 2 |
| A "Try a situation" panel lets visitors trigger problems, such as a fraud alert | Recruiters can see the edge cases without waiting for one | Page 2 |
| People answer only emergencies, complaints and credit reviews. They never act as advisers | A bank can be digital only and still need a safety net | Pages 4 and 7 |
| "Before you say yes" shows what a choice does to the customer's money, and explains contracts and bills | There is no adviser to ask, so the app helps before a decision, not only after it | Page 5 |
| Crypto is available but never recommended | Nubank offers it, but it doesn't fit a cautious adviser | Page 6 |
| Plainly Sans typeface, which is Atkinson Hyperlegible Next with a plain zero, and body text at 17 to 18 px | Free, and made for people with low vision | Page 2 |
| The balance on Home is written as a sentence | It follows "Say it plainly" | Page 2 |
| The full stop after "Plainly" is the brand shape | Simple, and linked to the name | Page 2 |
| Icons are simple rounded lines, illustrations use the brand shape, and there are no stock photos | Free, and easy to recognise next to a word | Page 2 |

## Change log

| Date | Change |
| --- | --- |
| 2026-12-29 | First full draft of all pages |
| 2026-12-29 | Colors chosen and added: petrol, lilac and coral (pages 1 and 2) |
| 2026-12-29 | "Profile and settings" became "My account", reached in one tap from every main tab (pages 1, 2, 3, 4, 9 and 10) |
| 2026-12-29 | The total on Home is explained stage by stage. No figure changed (page 3) |
| 2026-12-29 | The prepared answers became a database and grew from 96 to 295, with investing and common bank questions (pages 5, 8, 9 and 10) |
| 2026-12-29 | The spec was also written as .md files |
| 2026-12-29 | Seven contradictions between pages fixed: when a payment needs level 2 (page 2), the Young account in Stage 1 and changing the passcode (page 4), mobile data prices (page 5), credit card bills in recommendations (page 6), what counts as affordable for a mortgage (page 7), and the length of answers (page 8) |
| 2026-12-29 | Icons and illustrations decided, and the proposed details of the look became part of the spec (pages 1 and 2) |
| 2026-12-29 | All pages became official, version 1.0 |
| 2026-12-29 | Version 1.1, details added after building Stage 1: a rule on focus (page 2), extra invented shops, people and account numbers (page 3), and Stage 1 wording for the assistant (pages 8 and 9). No earlier figure changed |
| 2026-12-30 | Version 1.2: people with only one name get a clear question instead of a box to tick (OPEN-E8, page 4) |
| 2026-12-30 | Version 1.3: the name has three fields, for first, middle and last name, with first and last name required. This replaces the question from version 1.2 (OPEN rules and OPEN-E8, page 4) |
| 2026-12-30 | Version 1.4: the address has a country list that decides which other fields appear. New edge case OPEN-E15, and changes to OPEN-E10, PROF-1 and PROF-E6 (pages 3, 4 and 10) |
| 2026-12-30 | Version 1.5: in 12 countries the postcode fills in the town, and in some the state or province. The street is still typed, because free postcode lists don't include streets (OPEN rules and OPEN-E15 on page 4, sources on page 10) |
| 2026-12-30 | Version 1.6: zeros are never crossed, so the typeface is now Plainly Sans (page 2). OPEN-E15 says what happens to the town when the postcode changes (page 4) |
| 2026-12-30 | Version 1.7: the phone number has a country list that fills in the calling code, accepts any number that fits that country, and shares a screen with the address. New edge case OPEN-E16, and changes to the steps, OPEN-2, OPEN-3 and PROF-1 (pages 4 and 10) |
| 2026-12-30 | Version 1.8: Plainly never shows or fills in the code that confirms a phone number or email. People choose SMS or WhatsApp, and the prototype simulates the message outside Plainly. Changes to OPEN-3, OPEN-E3, PROF-1 and PROF-E10 (page 4), the rules on page 2 and the checklist on page 10 |
| 2026-12-30 | The rules from versions 1.3 to 1.8 were tested in the app and approved: name, address, postcode, plain zeros, phone number, and codes by SMS or WhatsApp |
| 2026-12-30 | Version 1.9: every form for a legal name, an address or a phone number follows the account opening rules, in all stages (page 2). This carries the approved rules over to the later stages |
| 2026-12-30 | Version 1.10: the code is kept on GitHub, and nothing goes on Vercel until the app is finished, which means all four stages. Before, each stage was going to be published on its own (pages 1 and 10) |
| 2026-12-30 | Version 1.11: working notes reworded so that anyone can read the spec, and a copy added to GitHub (pages 1, 2 and 10). No feature or figure changed |
| 2026-12-30 | Version 1.12, details added after building Stage 2: extra invented data for currencies, trips and savings (page 3), rules on large transfers, returned transfers, mobile data, the guarantee, and the shared and young accounts (page 5), the wording of QA-31 (page 9), and one more checked source (page 10). No earlier figure changed |
| 2026-12-30 | Version 1.13: the app no longer describes the project itself. Welcome has two choices, "About this prototype" became "Prototype options", and a new Licenses screen credits the free materials. Changes to PRO-E8 (page 2), My account (page 4), ASK-E15 (page 8), QA-1 and QA-4 (page 9) and the sources (page 10) |
| 2026-12-30 | Version 1.14: the assistant weighs every word in a question instead of counting shared keywords, and the measured results are stated (page 8). Two more free sources are credited (pages 4 and 10). No answer changed |
| 2026-12-30 | Version 1.15: every Share button offers email, SMS, WhatsApp or copying the text, and the prototype simulates the message (new section "Sharing" on page 2). WhatsApp is now also named as a way to share (this page and page 10) |
| 2026-12-30 | Version 1.16: bills, budgets and categories are easier to find and set up, from Home, Payments and My account. New HOME-7, BILL-8 and BILL-E9, and changes to HOME-2, HOME-5, BUDG-2, BUDG-4 and My account (page 4), Back (page 2), a sample bill (page 3), ASK-E3 and the measured results (page 8). Two new answers, QA-296 and QA-297, and a new wording for QA-256 bring the total to 297 (page 9) |
| 2026-12-31 | Version 1.17: money moves between any two of the customer's own accounts, savings and pots, with one list for From and one for To. Changes to SEND-7 (page 4), SAVE-2 and SHAR-E3 (page 5), ASK-5 and the measured results (page 8). One new answer, QA-298, brings the total to 298 (page 9) |
| 2026-12-31 | Version 1.18: a clearer layout, with a petrol top, round shortcuts, one number per card and tiles. "Create an account" and "Sign in" have their own pages, and Sign out is at the top and the end of My account. New: SIGN-6, SIGN-7 and SIGN-E8. Changes to the look and Welcome (page 2), OPEN-1, SIGN-4, HOME, CARD and PROF-13 (page 4), Grow (page 5) and QA-96 (page 9) |
| 2026-12-31 | Version 1.19: "Before you say yes" helps before a decision, with two new features, "See it before you decide" (SEE) and "Explain this letter" (LETT), both on page 5. New HOME-8 (page 4) and ASK-12 (page 8), five sample letters (page 3), and changes to Simple view (page 2), HOME-2 and My account (page 4), and the measured results (page 8). Four new answers, QA-299 to QA-302, bring the total to 302, and "can I afford this" moved from QA-35 to QA-299 (page 9) |
| 2026-12-31 | Version 1.20: the assistant understands the two newest topics better, and the measured results are new (page 8). QA-298 uses the button's new name, "Move money", and QA-35 and QA-302 have one more way to ask (page 9) |
| 2026-12-31 | Version 1.21: the button that starts reading aloud also stops it, on every screen (page 2). Changes to LETT-1 (page 5) and ASK-11 (page 8) |
| 2026-12-31 | Version 1.22: the savings account shows how the money grows and its full history. New SAVE-8, SAVE-9 and SAVE-E8 (page 5), the history behind them (page 3), and the shortcuts of the savings page (page 2). No earlier figure changed |
| 2026-12-31 | Version 1.23, details added after building Stage 3: investments are inside Grow, with a growth page and a history. New INVM-8 and INVM-9 (page 6), prices and results of every product (page 3), and more detail on the test, the suggestion, orders and costs (page 6). My account is now on Home only, and the other main tabs have Back, which leads to Home (pages 2 and 4). Changes to HELP-5 (page 4), SEE-3 (page 5), the assistant and its measured results (page 8). No earlier figure changed |
| 2026-12-31 | Version 1.24: the place of Stage 4 is decided. The credit card is in Cards. Loans, mortgage and insurance share a page called "Loans and insurance", opened from Home and My account, and no longer in Grow (pages 2, 4, 7 and 8) |
| 2026-12-31 | Version 1.25: a very small language model inside the app now helps the assistant choose among the prepared answers, and the measured results are new (page 8). Two more free sources are credited (pages 4 and 10). INVR-E3 says how income that varies is worked out (page 6). Cashback is in Cards, and the overdraft is on the main account's page (page 7 and QA-294 on page 9). The number of answers is the same |
| 2026-12-31 | Version 1.26: the investor test is easier to find, from Grow, My account, Investments and the suggested questions. "Which type of investment is best for me?" now leads to the test, or to the mix that fits the profile. Changes to My account (page 4), INVP (page 6), ASK-2, ASK-8 and the suggested questions (page 8) |
| 2026-12-31 | Version 1.27, details added after building Stage 4, the last one. New section with the loan, card, insurance and cashback details, and the prices (page 3). The credit card bill now counts in "See it before you decide", so its examples have new figures (pages 3 and 5). The example loan is worked out to the cent, and there is more detail on card limits, paying in parts and car insurance (page 7). Changes to HOME, My account and HELP-5 (page 4), and to the suggested questions, ASK-E11, ASK-E13 and the measured results (page 8) |
| 2026-12-31 | Version 1.28: the assistant's results on the public question collections were measured again with all four stages in, and one more result is listed (page 8) |

## The pages

- [1. What Plainly is](01-what-plainly-is.md)
- [2. Rules for every screen](02-rules-for-every-screen.md)
- [3. The demo customer and data](03-demo-customer-and-data.md)
- [4. Stage 1: Everyday banking](04-stage-1-everyday-banking.md)
- [5. Stage 2: International money and savings](05-stage-2-international-and-savings.md)
- [6. Stage 3: Investments](06-stage-3-investments.md)
- [7. Stage 4: Credit and insurance](07-stage-4-credit-and-insurance.md)
- [8. The assistant](08-the-assistant.md)
- [9. Prepared answers](09-prepared-answers.md)
- [10. Building, checking and sources](10-building-checking-sources.md)
