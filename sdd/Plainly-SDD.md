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

- [1. What Plainly is](#1-what-plainly-is)
- [2. Rules for every screen](#2-rules-for-every-screen)
- [3. The demo customer and data](#3-the-demo-customer-and-data)
- [4. Stage 1: Everyday banking](#4-stage-1-everyday-banking)
- [5. Stage 2: International money and savings](#5-stage-2-international-money-and-savings)
- [6. Stage 3: Investments](#6-stage-3-investments)
- [7. Stage 4: Credit and insurance](#7-stage-4-credit-and-insurance)
- [8. The assistant](#8-the-assistant)
- [9. Prepared answers](#9-prepared-answers)
- [10. Building, checking and sources](#10-building-checking-and-sources)

---

# 1. What Plainly is

This page covers the idea, the people it is for, what is included, and what is only simulated.

## The idea

Most banks make people work to understand their own money. Plainly does the opposite: every screen says what is happening, what it costs and what comes next, in words anyone can follow. There is no human adviser, so the app itself has to explain things well enough for people to decide with confidence.

## Who it is for

Adults from 20 to 75 who do their banking on a phone. These four people are used to test every feature. They are not separate versions of the app.

| Person | Situation | What the app must get right |
| --- | --- | --- |
| **Leo, 21** | Student with a part-time job. Pays friends back, travels cheaply, has never invested | Speed, splitting costs, no surprise fees, simple first investment |
| **Nina, 38** | Employed, shares home costs with a partner, some savings. The demo customer | One clear view of everything, planning, sensible next steps |
| **Marek, 56** | Works in two countries, sends money abroad, has a mortgage | Exchange rates, large transfers, documents |
| **Helga, 74** | Retired and independent. Pays all bills online, wary of scams | Large text, no hidden gestures, calm wording, time to check, protection from fraud |

## Principles

When two solutions compete, the one that follows these wins. They are in order of importance.

1. **Say it plainly.** Everyday words, short sentences, no jargon without an explanation next to it.
2. **Show the cost before the choice.** Fees, rates and dates appear before the customer confirms, never after.
3. **One main thing per screen.** Each screen has one clear next step and a visible way back.
4. **Make mistakes hard and undoing easy.** Check before money leaves, and offer a way back whenever one exists.
5. **Slow down only for danger.** Everyday actions are quick. Risky ones get an extra step that explains why.
6. **Never push.** No countdowns, no guilt, no pre-ticked boxes, and "no" is as easy to choose as "yes".

## What success looks like

The prototype is a portfolio piece, so success is what a visitor can see and do.

- A recruiter understands what Plainly is within 10 seconds of opening it.
- They can send money, freeze a card and ask the assistant a question within 3 minutes, without instructions.
- Someone aged 70 or over, and someone in their early 20s, can each complete six tasks without help: find their account details, find a payment, send money, freeze the card, move money into a pot, and find out what a fund is. This is the test to run with real people before publishing.
- Every button does something. There are no dead ends and no "coming soon" screens.

## How Plainly compares

This is the check that the product covers what the three reference banks offer. It combines the public pages listed on page 10, read on 29 December 2026, with general knowledge of these products, so treat it as a guide rather than an audit.

| What customers can do | BNP Paribas | Wise | Nubank | Plainly |
| --- | --- | --- | --- | --- |
| Account, history, categories, documents | Yes | Yes | Yes | Stage 1 |
| Instant transfers, and sending to a phone number | Yes (Wero) | Yes | Yes (Pix) | Stage 1 |
| Request money, split bills | Yes | Yes | Yes | Stage 1 |
| Freeze card, change limits, block by region or online | Yes | Yes | Yes | Stage 1 |
| Temporary card number that expires | Not found | Not found | Yes | Stage 1 |
| Reduced limits away from home, checking whether a call is genuine | Not found | Yes (call check) | Yes (both) | Stage 1 |
| See accounts from other banks | Yes | Not found | Not found | Stage 2 |
| Hold and convert currencies, send abroad | Partly | Yes | Partly | Stage 2 |
| Travel data plan | Not found | Yes | Not found | Stage 2 |
| Savings pots and interest | Yes | Yes | Yes | Stage 2 |
| Shared account, account for a child | Yes | Yes | Not found | Stage 2 |
| Investments | Yes | Partly | Yes | Stage 3 |
| Investor profile and recommendations without a human | No, it has advisers | No | Partly | Stage 3 |
| Credit card, pay in parts, loans | Yes | No | Yes | Stage 4 |
| Mortgage | Yes | No | Not found | Stage 4 |
| Insurance and claims | Yes | No | Yes | Stage 4 |
| Cashback and partner offers | Yes | Not found | Yes | Stage 4 |
| Assistant that answers questions | Partly | Partly | Partly | All stages |

"Not found" means it wasn't on those pages, not that the bank doesn't offer it.

**Left out on purpose:** cheques and cash deposits at a counter (no branches), business accounts, road toll tags, prepaid phone top-ups, payroll loans (specific to Brazil), and a full shopping marketplace, which is reduced to cashback offers.

## Build stages

| Stage | What gets built | The visitor can now |
| --- | --- | --- |
| **1. Everyday banking** | Opening an account, sign-in, home, accounts, sending and requesting money, bills, cards, protection, budget, messages, My account with settings, help | Use Plainly as their daily bank |
| **2. International and savings** | Currencies, sending abroad, travel, pots, savings, shared account, young account, other banks, "Before you say yes" | Save, travel and share money, and see what a choice means before making it |
| **3. Investments** | Investor profile, funds and other products, buying and selling, recommendations | Go from "I've never invested" to a plan they understand |
| **4. Credit and insurance** | Credit card, pay in parts, overdraft, loans, mortgage, insurance, claims, cashback | Borrow and protect, with the full cost visible |

A stage is finished only when it works on its own. Features from a later stage don't appear at all until they work, not even greyed out. The assistant gains the matching answers at each stage.

## What is real and what is simulated

| Works for real in the prototype | Simulated |
| --- | --- |
| All navigation, forms and checks | Money. Nothing is connected to a bank |
| Balances that change after each action | Other people. Contacts follow scripts (page 3) |
| Budget sums, interest, fees, conversions and the 12 months in "See it before you decide" | Exchange rates and investment prices, which are fixed examples |
| The investor profile test and its recommendations | Identity checks. The camera is never used |
| Assistant answers that read the demo data | The AI. Answers are prepared in advance |
| The costs of a sample letter, compared with Nina's money | Reading a letter. The five samples and their explanations are written in advance |
| Settings such as Simple view and larger text | Text messages, emails, phone calls and phone notifications |

## Zero cost and privacy

- The app is a website that behaves like a phone app. It has no server, no database, no accounts and no paid services.
- The code, its history and a copy of this spec are kept on GitHub, on the free plan.
- The app is published on Vercel's free personal plan, and embedded or linked from the portfolio, only when it is finished. That means all four stages.
- Everything a visitor does stays in their own browser. Nothing is sent anywhere, and nobody can see what they type.
- Images, icons and fonts must be free to use and stored with the app.
- Every entry point says that Plainly is fictitious and asks visitors not to enter real personal or banking details.

## How it looks

The colors are petrol, lilac and coral. The values and rules are on page 2, under "Colors and look", with the typeface, text size, brand shape, icons and illustrations.

---

# 2. Rules for every screen

These rules apply everywhere, so the feature pages don't repeat them. If a feature page says something different, the feature page wins.

## Finding your way

**Five tabs at the bottom**, always with an icon and a word: **Home**, **Payments**, **Cards**, **Grow** and **Ask**.

- Grow holds pots and savings (Stage 2) and investments (Stage 3). In Stage 1 this tab is not shown, so there are four.
- From Stage 4, the credit card is in Cards. Loans, mortgage and insurance share one page, "Loans and insurance", opened from Home and My account.
- Ask opens the assistant. It is also available from the help button at the top right of every screen, always in the same place.
- **My account** is at the top left of Home, as initials or a photo with the words "My account". It opens personal details, account information and settings in one tap (see PROF on page 4). On the other main tabs, the same place holds Back, which leads to Home.
- Messages and search sit at the top of Home.
- Every screen opened from a main tab has a title and a visible Back button at the top left. Closing a half-finished task asks "Leave without finishing?" only if something would be lost. One press of Back goes back one screen, also on a slow phone.
- Any task takes no more than one decision per screen. Long tasks show the step, for example "Step 2 of 4".
- Nothing depends on a hidden gesture. If swiping, long-pressing or dragging does something, a visible button does it too.

## Words

- Write for a reader at level B1 (everyday language). European accessibility rules set B2 as the upper limit for banking information.
- Sentences of 20 words or fewer where possible. No idioms, no abbreviations without the full word first.
- Buttons say what will happen: "Send €50.00", not "Confirm" or "OK".
- A banking term that can't be avoided, such as IBAN, has a short explanation one tap away.
- Never blame the customer. Say what happened, what it means for their money, and what to do next.

| Instead of | Plainly says |
| --- | --- |
| Beneficiary | Person or company you're paying |
| Transaction declined: insufficient funds | You're €12.40 short for this payment. Nothing was taken. |
| Authentication failed | That passcode isn't right. You have 4 tries left. |
| Standing order | Repeating payment |
| Pending authorisation | On its way. The shop hasn't taken the final amount yet. |

## Names, addresses and phone numbers

- Any form that asks for a person's legal name, an address or a phone number uses the same fields and checks as account opening, on any page and in any stage. The rules are in OPEN on page 4. Examples are the child's name in YOUN-1 and the address for a new card in TRAV-E3.
- The name of someone being paid is different. It is one field, written as on their bank account, because the bank compares it with the account. SEND and INTL have the rules.
- A preferred name (PROF-11) is also one field.
- When sharing, "To" is one field for a name, an email or a phone number. See "Sharing" below.

## Money, dates and numbers

- Amounts always show the currency and two decimals: €1,250.00. Money in has a plus sign, money out has a minus sign. Color never carries the meaning alone.
- Large sums can be read out by a screen reader as full amounts.
- Dates use words: "Today", "Yesterday", then "Tuesday 9 March", with the year added when it isn't the current one.
- Every wait has an honest time: "Usually under 10 seconds" or "Arrives by Monday 22 March".
- Amount fields accept a comma or a point as the decimal mark. "1.250" and "1,250" are ambiguous, so the app shows how it understood them, for example "€1,250.00", before continuing.
- Fees show as an amount in euros. If there is no fee, the screen says "No fee".

## Easy for everyone

The standard is WCAG 2.2 level AA, the international accessibility standard, plus the stricter points below.

| Topic | Requirement |
| --- | --- |
| Text size | Body text is at least 16 px. Text can grow to 200% without cutting anything off |
| Touch areas | At least 48 by 48 px, with at least 8 px between them |
| Contrast | At least 4.5 to 1 for text and 3 to 1 for icons and fields. Aim for 7 to 1 for amounts |
| Icons | Always with a text label, except Back and Close, which have a spoken label |
| Meaning | Never by color, sound or vibration alone |
| Screen readers | Every element has a clear name, a logical order, and changes are announced |
| Focus | When a screen opens, focus goes to its title. It never leaves a field the person is already using, so nothing they type gets lost |
| Keyboard | Everything can be used with a keyboard, with a visible focus outline, for visitors on a computer |
| Movement | Animations are short and stop if the phone asks for reduced motion |
| Time | No task expires in under 2 minutes, and a warning offers more time |
| Passcodes | Pasting and password managers work. No puzzles |
| Charts | Always with a text summary and a table view |
| Repeated information | Never asked for twice in the same task |
| Reading aloud | The same button starts and stops the voice. While it speaks, the button says "Stop reading" and stays in view when scrolling. The voice also stops at the end, when the screen closes, and when another text starts. Hidden amounts are read as "a hidden amount" |

**Simple view** is a setting anyone can switch on, offered to everyone during account opening and in settings. It increases text and buttons by about 25% and reduces Home to the balance, four main actions, "Before you say yes", the accounts, what needs attention and the last three transactions. All features remain available. The app never suggests it because of someone's age.

## Colors and look

The colors are **petrol, lilac and coral**, chosen on 29 December 2026 from three prototypes.

| Role | Color | Value | Use |
| --- | --- | --- | --- |
| Main | Petrol | #0B4A5C | Main buttons, links, selected tab. White text on it |
| Text | Dark petrol | #08303D | Titles, body text, amounts |
| Secondary text | Gray petrol | #4C636D | Dates and notes, on white or the page background only |
| Page background | Lilac white | #FAF8FE | Behind everything |
| Cards | White | #FFFFFF | Content blocks |
| Soft areas | Lilac | #DCD2F5 | Highlighted areas, with dark petrol or petrol text |
| Accent | Coral | #FF836B | Small touches of energy. Always dark petrol text on it, never white |
| Lines | Pale lilac gray | #E4DFF0 | Decorative dividers only |
| Field borders | Blue gray | #6F7F8E | Edges of fields and controls, on white or the page background only |
| Inactive chart bars | Mid lilac | #A99BD0 | Always with a visible value or label |
| Warning area | Pale red | #FFDDD6 | Background of warnings and errors |
| Warning text | Dark red | #8C1D10 | Text and icon on the warning area |
| Danger button | Red | #B02A18 | Blocking, deleting, reporting. White text on it |

**Rules**

- Coral is never a warning. Warnings use the red pair above, always with an icon and words.
- Coral is too light to stand alone on white, so it never carries meaning without text next to it.
- Gray petrol text and blue gray borders are not used on lilac, where they fall just below the contrast needed.
- Allowed text and background pairs have a contrast of at least 5.8 to 1. White on petrol reaches 9.8 to 1, and dark petrol on white 14 to 1.
- Lilac stays pale and petrol stays dominant, so that the app doesn't recall Nubank's purple.

**Details of the look**

| Detail | Why |
| --- | --- |
| Typeface: Plainly Sans. It is Atkinson Hyperlegible Next with only the zero redrawn, under the same free licence (SIL Open Font License) | Free, and made for people with low vision |
| Zeros are never crossed, in amounts, IBANs, dates and form fields. The zero is narrower than the letter O | A crossed zero can confuse people and is harder to read with low vision |
| Body text at 17 to 18 px | Comfortable without changing any setting. 16 px stays the minimum |
| The balance on Home is written as a sentence | It follows "Say it plainly" |
| The full stop after "Plainly" becomes the brand shape, such as the large coral circle on the card | Simple, recognisable and linked to the name |
| Icons: simple rounded lines in one thickness, drawn for Plainly or from a free set | Easy to recognise, and always next to a word |
| Illustrations: simple shapes built from the brand shape, in petrol, lilac and coral. No stock photos | Free, and they look like one family |
| Home and My account open with a petrol area at the top, and the rest of the page is a light sheet with rounded corners over it | The most important information comes first and stands out |
| Main actions are round shortcuts, always with their name under the picture. Home: Send, Request, Add money, Move money. Payments: Send, Request, Move money, Send abroad, Pay a bill, Set up a bill. Cards: Freeze card, See the number, PIN, Limits. Grow: Create a pot, Move money, Savings account, Fixed savings. Savings account: Add money, Take out money, Growth, History. Investments: Invest, Sell, Growth, History | Quick to find, and a picture alone doesn't say what a button does |
| Each card shows one subject and one main number | Easy to read at a glance |
| Accounts, cards and pots are tiles in two columns, or one column when the text is large | Less scrolling, and nothing is cut off |

## States every screen needs

| State | What the customer sees |
| --- | --- |
| Loading | The page outline straight away. After 3 seconds, "Still loading" |
| Empty | One sentence on what will appear here and a button to start |
| Error | What happened, whether any money moved, and a button to try again |
| No internet | A banner, the last known information with its time, and money actions switched off with the reason |
| Partly loaded | What works is shown. The missing part has its own "Try again" |
| Success | A clear confirmation with amount, person and date, plus what happens next |
| Not allowed | The reason and how to change it, never just a greyed-out button |

## Confirming actions

The effort matches the risk.

| Level | Used for | What is asked |
| --- | --- | --- |
| **0. None** | Looking around, freezing a card | Nothing beyond being signed in |
| **1. Review** | Moving money between your own accounts | One review screen |
| **2. Confirm it's you** | Paying another person or company, showing card details, raising a limit, changing a phone number, signing a contract | Review, then passcode or fingerprint/face |
| **3. Pause and check** | Payments that look like a scam | Level 2, plus specific questions and a waiting time |

- Every review screen shows who, how much, the fee, when it arrives, and where the money comes from. Each line can be edited.
- Pressing a confirm button twice never sends twice. The button locks after the first press.
- Paying a trusted contact €30.00 or less needs only a review, up to €100.00 in total or five payments in a row. Then level 2 is asked again.

## Staying safe

- The passcode has 6 digits. 111111, 123456 and the date of birth are refused.
- Five wrong tries lock the app for 15 minutes. After a second round of five, the customer has to confirm their identity again.
- The app locks after 5 minutes without activity, with a 60-second warning. A half-finished form is kept.
- Balances can be hidden with one tap, and stay hidden until shown again.
- Plainly never asks for a passcode by phone, message or in the assistant, and says so wherever it matters.
- A code that confirms a phone number or an email always arrives outside Plainly. Plainly never shows it and never fills it in.

## Limits

| Limit | Starting value | Highest value |
| --- | --- | --- |
| Transfers per day | €5,000.00 | €50,000.00 |
| To a new person in the first 24 hours | €1,000.00 | €1,000.00 |
| Card payments per day | €2,500.00 | €10,000.00 |
| Cash withdrawals per day | €500.00 | €1,000.00 |
| Contactless without PIN, per payment | €50.00 | €50.00 |

Lowering a limit works at once. Raising one needs level 2 and starts after 4 hours, because scammers often push people to raise limits. The daily limit resets at midnight, Brussels time.

## Messages and alerts

- **Always sent:** security alerts, declined payments, changes to contracts and prices.
- **On by default, can be turned off:** money in, money out, upcoming bills.
- **Off by default:** tips, offers and product news.
- Quiet hours are from 22:00 to 08:00. Only security alerts come through.
- On a locked phone, alerts hide amounts unless the customer chooses otherwise.

## Sharing

- Every Share button opens the same choice: email, SMS, WhatsApp or copying the text. The text to share is shown first.
- Email, SMS and WhatsApp open a simulated app, like the one for codes, with the message already written. The customer picks someone they know, or types a name, an email or a phone number. They can edit the message, then press Send.
- If the item is for one person, such as an invitation, their name is already filled in.
- After Send, a note says who it was shared with and that nothing was really sent. "Back to Plainly" returns to the choice without sending.
- An empty recipient, an email in the wrong format, a phone number that is too short or an empty message shows a message under the field. Focus goes to the first mistake.
- This includes account details (ACCT-6, PROF-9 and CURR-6), proof of payment (SEND-9), payment links (REQ-2 and SEND-E6), the link for account details (INTL-6), and the shared account's invitation and monthly message (SHAR-1 and SHAR-3).

## How the prototype behaves

| Topic | Rule |
| --- | --- |
| Where it runs | Any recent phone or computer browser. On a computer the app sits inside a phone frame, at 390 by 844 px |
| Smallest screen | 320 px wide, with nothing cut off |
| Label | A small "Prototype, not a real bank" note is always visible |
| Welcome | Three choices: create an account (main button), sign in, or explore as Nina. A sentence above them suggests Nina for a quick look. If an account opening was stopped, the first button continues it |
| About the project | The app never describes the project itself: the idea, how it was made, who designed it or the portfolio. That belongs outside the app. It keeps only what a visitor needs: the "Prototype, not a real bank" note, notes on invented data, and the prototype tools. If someone asks the assistant, it gives a short, honest answer (ASK-E15) |
| Passcode | Any 6 digits work, for Nina and for an account the visitor created, with a hint on screen. 000000 always shows the "wrong passcode" path |
| Saving | Changes stay in the visitor's browser until they press Reset. A new visitor starts fresh |
| Time | Always Thursday 18 March 2027, 10:30 in Brussels. "Later today" events are triggered from the panel below |
| Sending actions | Phone calls, messages, emails and downloads of real files don't happen, except sample PDF statements |
| Codes by message | Real messages cost money, so Messages, WhatsApp and Email are simulated on the phone, with a look that differs from Plainly's. A notification says a message came, without showing the code. The code can be read or copied there, then typed or pasted in Plainly |

**The "Try a situation" panel** sits beside the phone on a computer, and in My account, under Prototype options, on a phone. Each option plays a scripted event:

1. Money arrives from Amélie
2. A card payment is declined
3. A suspicious purchase needs checking
4. A caller claims to be from Plainly
5. The internet drops
6. Payday arrives
7. A bill is higher than usual
8. The phone is lost
9. Share prices fall by 12% (Stage 3)
10. A loan payment fails (Stage 4)
11. Reset everything

### Edge cases for the prototype itself

| Code | Situation | What happens |
| --- | --- | --- |
| PRO-E1 | The browser blocks saving, for example inside an embedded page or private window | Everything works until the page is closed. No error is shown |
| PRO-E2 | The visitor reloads mid-task | They return to the last completed step. No money action is repeated |
| PRO-E3 | Two tabs are open | The older tab says "Plainly is open in another tab" and offers to refresh |
| PRO-E4 | Saved data is from an older version of the app | It resets with a short note: "The prototype was updated, so it started fresh" |
| PRO-E5 | The visitor spends all of Nina's money | Normal "not enough money" messages appear, with a Reset option |
| PRO-E6 | The visitor types real-looking personal details | A reminder not to use real details appears beside every free-text form |
| PRO-E7 | The phone is turned sideways | The app stays usable, with scrolling. It never asks the visitor to turn it back |
| PRO-E8 | The browser has JavaScript switched off | A plain page says that Plainly is a prototype of a fictitious bank, not a real one, and that the app needs JavaScript. It has no links |
| PRO-E9 | A link leads to a screen that no longer exists | Home opens with "We couldn't find that page" |
| PRO-E10 | Someone opens a situation that conflicts with the current state, such as losing a phone twice | The option explains why it isn't available and offers Reset |

---

# 3. The demo customer and data

This page is the single source for every name, number and date. If a number appears elsewhere and differs, this page is right.

The demo day is **Thursday 18 March 2027, 10:30 in Brussels**. It never moves by itself.

## Nina Keller

38, lives in Brussels, employed full time as an exhibitions coordinator at a museum. Shares a flat with Tomas Riva. Plainly customer since September 2025. She saves regularly, bought her first funds a year ago without any advice, and has never taken an investor profile test. That leaves the test and the recommendations for the visitor to experience.

**Her details in My account** (all invented)

| Detail | Value |
| --- | --- |
| Legal name | Nina Keller |
| Customer number | PL-204-618 |
| Birth date | 9 June 1988 |
| Email | nina.keller@example.com |
| Phone | +32 ••• •• 62 35 |
| Address | Example Street 12, 1000 Brussels, Belgium |
| Tax country | Belgium |
| Identity document | Identity card, valid until 14 February 2031 |

## What Nina has

| Item | Amount | Stage |
| --- | --- | --- |
| Main account | €3,284.16 | 1 |
| Shared account with Tomas (full balance) | €1,146.50 | 1 to view, 2 to manage |
| Pot: Safety money (goal €9,000.00) | €6,200.00 | 2 |
| Pot: Lisbon trip (goal €1,500.00, by 1 July 2027) | €840.00 | 2 |
| Pot: New laptop (goal €1,200.00, no date) | €310.00 | 2 |
| Savings account, 2.00% a year | €12,400.00 | 2 |
| Fixed savings, 12 months at 2.60%, ends 15 September 2027 | €5,000.00 | 2 |
| British pounds, £412.25 | €485.00 | 2 |
| US dollars, $154.00 | €140.00 | 2 |
| Investments | €3,208.00 | 3 |

**The total Nina sees at the top of Home**

This is all her money added together. The app is built in four stages, and each stage adds new kinds of accounts, so the total grows as they appear.

| When this stage is built | What is added together | Total on Home |
| --- | --- | --- |
| Stage 1, everyday banking | Main account and shared account | €4,430.66 |
| Stage 2, currencies and savings | The above, plus her three pots, both savings accounts, pounds and dollars | €29,805.66 |
| Stage 3, investments | The above, plus her investments | €33,013.66 |
| Stage 4, credit and insurance | No change, because what she owes is shown separately | €33,013.66 |

The total always notes "Includes €1,146.50 you share with Tomas". What Nina owes is shown separately and never silently subtracted.

| What Nina owes (Stage 4) | Amount |
| --- | --- |
| Credit card, used since 26 February | €642.80 of a €3,000.00 limit, leaving €2,357.20 |
| Personal loan, 8 of 36 payments made | €4,749.24 left, at €180.90 a month |

## Money in and out

| What | Amount | When |
| --- | --- | --- |
| Salary, Musée du Canal | +€2,940.00 | 27th. Paid early if that is a weekend or bank holiday |
| To the shared account | −€950.00 | 1st |
| Loan payment | −€180.90 | 5th |
| Investment plan | −€100.00 | 5th |
| Credit card bill | Varies. Already counted in personal spending below | 10th |
| To savings | −€200.00 | 28th |
| Personal spending, six-month average | −€1,390.00 | All month |
| **Left over in an average month** | **€119.10** |  |

- The last salary arrived on Friday 26 February, because the 27th was a Saturday. The next arrives on **Thursday 25 March**: the 27th is a Saturday and Friday 26 March is Good Friday, a bank holiday.
- The shared account receives €950.00 from each partner and pays rent (€1,350.00 on the 1st), energy (€128.00 on the 8th), internet (€45.00 on the 12th) and home groceries.

**Bills due before payday**

| Bill | Amount | Date |
| --- | --- | --- |
| Phone insurance | €6.90 | Monday 22 March |
| Atelier Gym | €34.90 | Monday 22 March |
| Lumo Mobile | €19.00 | Monday 22 March |
| Tonal Music | €10.99 | Tuesday 23 March |
| **Total** | **€71.79** |  |

That leaves **€3,212.37** in the main account after bills.

Sample of a new company that can take money, for BILL-E9: Water, €32.00, first on Thursday 15 April. It appears only when the visitor sets it up.

**Personal spending from 1 to 18 March**

| Category | Amount | Monthly budget |
| --- | --- | --- |
| Groceries | €214.35 | €350.00 |
| Shopping | €189.95 | €200.00 |
| Eating out | €126.80 | €180.00 |
| Transport | €62.40 | €90.00 |
| Leisure | €48.50 | €120.00 |
| Health | €35.00 | none set |
| **Total** | **€677.00** |  |

Spending excludes transfers between Nina's own accounts, savings, investments, loan payments and the shared account. February's total was €1,418.20.

Personal spending counts purchases on the day they are made, by debit or credit card. The €642.80 on the credit card is €512.80 of flights and train tickets bought from 26 to 28 February, plus one €130.00 purchase in March, which is inside Shopping. Until Stage 4 adds the credit card, these appear as debit card purchases.

## Transactions to generate

- Seven months of history, from 1 September 2026 to 18 March 2027, with 40 to 60 transactions a month across the main and shared accounts.
- History is worked out backwards from today's balances. Each statement must add up: opening balance, plus money in, minus money out, equals closing balance.
- It includes ordinary surprises: a refund (€39.95 from Maison Fil), a payment still on its way (€23.40, Café Merle, today), a declined payment, a foreign purchase, a cash withdrawal, a subscription that rose in price (Tonal Music, from €9.99 to €10.99 in January) and a card purchase shown under a confusing company name ("NVL RETAIL 0042", which is the bookshop Novella).
- Invented shops: Marché Vert (groceries), Café Merle, Osteria Nove, Maison Fil (clothes), Novella (books), Volta Electronics, CityMove (transport), Pharmacie Lys, Atelier Gym, Lumo Mobile, Tonal Music, Kino Palace, Nordrail (trains), Vela Air (flights), Hotel Alba (Ghent), Rail Buffet (on trains), Harbour Gallery (London), Priory Books (Bath) and Kyoto Paper (online, Japan).

## People and their scripts

Each contact leads to a different path, so visitors can meet the edge cases naturally. IBANs are published sample numbers that belong to nobody.

| Contact | Details | What happens |
| --- | --- | --- |
| Tomas Riva | On Plainly, trusted | Arrives at once. Requests to him are paid after 5 seconds |
| Amélie Laurent | FR14 2004 1010 0505 0001 3M02 606 | Name matches. Arrives in under 10 seconds |
| Jonas Weber | DE89 3704 0044 0532 0130 00 | Typing "Jon Weber" gives a close match and shows the full name |
| Marta Silva | PT50 0002 0123 1234 5678 9015 4 | Her bank can't check the name right now |
| Riverside Rentals | ES91 2100 0418 4502 0005 1332 | Name does not match. Triggers the scam check |
| Lucas Peeters | Phone number only | Not registered for phone payments. Offers a link instead |
| Priya Nair | United Kingdom, sort code 60-16-13, account number 31926819 | Payment in pounds (Stage 2) |
| Dirk Maes | NL91 ABNA 0417 1643 00 | The transfer is returned after sending: account closed |
| Ines Gruber | AT61 1904 3002 3457 3201 | Not saved, offered as an example. Her bank can't receive instant payments |
| Sean Byrne | IE29 AIBK 9311 5212 3456 78 | Not saved, offered as an example. His bank refuses the transfer |
| K. Novak | No account details | A stranger who asks for €45.00 as a "Parcel delivery fee" |

Nina's own IBAN is BE71 0961 2345 6769, with the invented BIC PLNYBEB1. The shared account is BE68 5390 0754 7034. Alex Martin, the customer for account opening, gets BE62 5100 0754 7061. Nina, Amélie and Jonas share costs in the group "Weekend in Ghent": Hotel Alba €128.00 paid by Nina, dinner €74.50 by Amélie and train snacks €18.60 by Jonas. Phone numbers are shown partly hidden, such as +32 ••• •• 14 08.

## Cards

| Card | Details |
| --- | --- |
| Debit card | Ends in 4821, expires 09/29, active |
| Online debit card | Ends in 7730, expires 02/28, active, used for subscriptions |
| Credit card (Stage 4) | Ends in 1956, expires 11/30, active |

## Prices and rates

All invented and all fixed. The app calls them "example rates".

| Item | Price |
| --- | --- |
| Account, debit card, transfers in euros, instant transfers | No fee |
| Cash withdrawals | 5 free a month, then €1.00 each |
| Paying by card in another currency | No fee, at the Plainly rate |
| Converting or sending another currency | 0.5% of the amount, at least €0.50 |
| Replacement card | No fee by post, €8.00 express |
| Savings account | 2.00% a year, paid monthly |
| Fixed savings | 6 months 2.30%, 12 months 2.60%, 24 months 2.70% |
| Funds (Stage 3) | No order fee. 0.25% a year for Plainly, plus the yearly cost of the fund (page 6) |
| Shares and bonds (Stage 3) | €1.00 per order |
| Crypto (Stage 3) | 1% per order |
| Moving investments from another bank (Stage 3) | No fee |
| Credit card (Stage 4) | No fee. No interest if the bill is paid in full, otherwise 16.9% a year |
| Paying in parts (Stage 4) | 3 parts: no fee and no interest. 6 or 12 parts: 12.9% a year |
| Overdraft (Stage 4) | 9.9% a year, only for the days it is used |
| Personal loan (Stage 4) | 6.4% a year, 6.6% with everything included. Repaying early has no fee |
| Insurance (Stage 4) | Phone from €4.80 a month, home from €9.10 a month, travel from €4.90 a trip, life from €8.40 a month, car €42.00 a month as an example |

| €1.00 equals | Rate |
| --- | --- |
| British pound | 0.85 |
| US dollar | 1.10 |
| Swiss franc | 0.95 |
| Polish zloty | 4.25 |
| Swedish krona | 11.00 |
| Japanese yen | 160 |
| Brazilian real | 5.80 |

## Extra details for Stage 2

These were needed to build currencies, travel and savings. No earlier figure changed.

| Detail | Value |
| --- | --- |
| Where the pounds come from | £412.25 from Priya Nair on 16 March 2027, "Your part of the cottage, returned" |
| Where the dollars come from | $154.00 from Hudson Craft Museum on 9 February 2027, "Online talk in January" |
| Past trips to the United Kingdom | London on 12 March 2027 (€25.00), and Bath from 16 to 18 October 2026 (€110.00: Nordrail €86.00 and Priory Books €24.00) |
| History of the savings account | Opened on 10 September 2025 with €5,835.20 from Banque Horizon. €200.00 from the main account on the 28th of each month, €3,600.00 more on 19 June 2026, and €900.00 taken out on 10 July 2026. Interest is paid on the last day of each month: €264.80 since the start, of which €192.36 since 1 April 2026 |
| Interest earned in 2026 | €187.40 on the savings account, and €0.00 on fixed savings, which are paid at the end |
| Tomas's salary, for splitting by income | €2,460.00 a month. Nina's part is 54% and his is 46% |
| Example child for the Young account | Mila Keller, 12, born 4 May 2014 |
| Accounts at Banque Horizon | Current account ending in 8810 (€1,830.40) and savings book ending in 4027 (€2,400.00) |
| Company that no payment can reach | Meridian Export House, an invented name, for INTL-E6 |

**Lowest and highest rate of the year,** for the charts in CURR-7. Each chart ends at today's rate.

| €1.00 equals | Lowest | Highest |
| --- | --- | --- |
| British pound | 0.83 | 0.87 |
| US dollar | 1.04 | 1.14 |
| Swiss franc | 0.93 | 0.98 |
| Polish zloty | 4.17 | 4.36 |
| Swedish krona | 10.80 | 11.45 |
| Japanese yen | 153 | 167 |
| Brazilian real | 5.55 | 6.15 |

## Before you say yes (Stage 2)

**What "See it before you decide" starts from,** for Nina on the demo day:

| What | Amount |
| --- | --- |
| Income each month | €2,940.00 |
| Bills from the main account | €71.79 a month |
| Planned payments: shared account, loan, investment plan and savings | €1,430.90 a month |
| Everything else: the six-month average of €1,390.00, minus the bills | €1,318.21 a month |
| Left over each month | €119.10 |
| Lowest point in the next 12 months, without any change | €2,316.68 on 26 April 2027. The credit card bill of €642.80 on 10 April is included |

**The sample letters** for "Explain this letter". Halden Homes and Central Collection Office are invented names used only here.

| Letter | From | Amounts | Dates |
| --- | --- | --- | --- |
| Rental contract, 3 years, also in French | Halden Homes | Rent €1,450.00 plus shared costs €120.00, so €1,570.00 a month. Deposit €2,900.00. Before moving in: €4,470.00. The first year without the deposit: €18,840.00 | Starts 1 May 2027. Last day to say no to 3 more years: 30 January 2030. Ends 30 April 2030 |
| Phone contract, 2 years | Lumo Mobile | €24.00 a month for 6 months, then €39.00. €25.00 to start. In total: €871.00 | Starts 1 April 2027. Change of mind until 15 April 2027. Higher price from 1 October 2027. Ends 31 March 2029 |
| "Pay nothing for 3 months", for a laptop | Volta Electronics | €1,200.00 if paid in time. If not, 24 payments of €65.60, at 21.90% a year, plus insurance of €4.90 a month: €1,692.00, which is €492.00 more | Last day to pay in full: 18 June 2027 |
| Yearly energy bill | Energy | €1,702.40 used, minus €1,536.00 already paid: €166.40 to pay. The monthly amount goes from €128.00 to €142.00 | Pay by 12 April 2027. New amount from 8 May 2027. The meter reading can be questioned until 18 May 2027 |
| "Final notice before court", a scam | Central Collection Office | €389.00, to an IBAN in Lithuania | Asks for the money within 24 hours |

## Investments (Stage 3)

| Holding | Value | Share |
| --- | --- | --- |
| Plainly Global Shares | €2,150.00 | 67% |
| Plainly Euro Bonds | €1,058.00 | 33% |
| **Total** | **€3,208.00** |  |

Nina put in €3,000.00: €1,800.00 on 10 March 2026, then €100.00 a month for 12 months. She is up €208.00, or 6.9% on what she put in.

- **What she paid:** €1,980.00 for Global Shares and €1,020.00 for Euro Bonds.
- **Monthly plan:** €100.00 on the 5th, from the main account. 65% goes to Global Shares and 35% to Euro Bonds. The next one is on Monday 5 April.
- **Yearly cost at today's value:** €13.91, already taken from the value. That is €9.68 for Global Shares and €4.23 for Euro Bonds.
- **Growth by period:** €90.30 in 3 months, €197.90 in 6 months, €220.40 in 12 months, and €208.00 since the start.

**How the value moved each month.** It adds up to €208.00.

| Month | Up or down | Value at the end |
| --- | --- | --- |
| March 2026 | −€12.40 | €1,787.60 |
| April 2026 | +€21.30 | €1,908.90 |
| May 2026 | +€28.90 | €2,037.80 |
| June 2026 | −€34.60 | €2,103.20 |
| July 2026 | +€41.20 | €2,244.40 |
| August 2026 | +€17.80 | €2,362.20 |
| September 2026 | −€52.10 | €2,410.10 |
| October 2026 | +€38.40 | €2,548.50 |
| November 2026 | +€46.70 | €2,695.20 |
| December 2026 | +€22.50 | €2,817.70 |
| January 2027 | +€61.30 | €2,979.00 |
| February 2027 | −€8.60 | €3,070.40 |
| March 2027, so far | +€37.60 | €3,208.00 |

**Prices and results of every product.** All invented, also for Bitcoin and Ether. Results are for each full year from 2017 to 2026, unless a later start is given. The last column but one shows what €1,000 became in the worst year.

| Product | Price of one | Result of each year | Worst year | Keep at least |
| --- | --- | --- | --- | --- |
| Plainly Money Market | €10.24 | −0.4%, −0.5%, −0.4%, −0.6%, −1%, +0.1%, +3.1%, +3.7%, +2.4%, +2.1% | 2021: €990 | 1 year |
| Plainly Euro Bonds | €10.58 | +0.6%, +0.9%, +5.2%, +3.8%, −2.9%, −12%, +6.1%, +3.4%, +2.6%, +3.2% | 2022: €880 | 3 years |
| Plainly Global Shares | €21.50 | +9.2%, −6.1%, +21.4%, −38%, +27.3%, +18.9%, −9.4%, +16.2%, +12.7%, +8.3% | 2020: €620 | 5 years |
| Plainly Global Shares Responsible | €11.60 | From 2025: +7.5%, +7.9% | Too new to judge | 5 years |
| Plainly Emerging Markets | €14.72 | +14.8%, −12.3%, +17.9%, −48%, +41.2%, +6.4%, −17.7%, +9.1%, +15.3%, +4.2% | 2020: €520 | 7 years |
| Norrvik Energy | €46.20 | +12.4%, +3.1%, +28.7%, −41%, +55.2%, +9.8%, −31.5%, −70%, +38.4%, +11.6% | 2024: €300 | 7 years |
| Alba Foods | €28.75 | +4.4%, −2.2%, +9.3%, −22%, +11.7%, +6%, −4.8%, −35%, +12.2%, +5.9% | 2024: €650 | 7 years |
| Kestrel Systems | €112.40 | From 2021: +64.1%, −18.3%, +22.6%, −58%, +47.9%, +19.2% | 2024: €420 | 7 years |
| City of Aldenburg 2031 | €100.35 | From 2023: −9%, +4.1%, +3%, +2.8% | 2023: €910 | Until 30 June 2031 |
| Bitcoin | €80,000.00 | +310%, −73%, +88%, +240%, +55%, −64%, +130%, +95%, −28%, +12% | 2018: €270 | No safe period |
| Ether | €2,800.00 | +420%, −82%, +5%, +390%, +310%, −68%, +80%, +45%, −39%, +8% | 2018: €180 | No safe period |

## Credit and insurance (Stage 4)

| Detail | Value |
| --- | --- |
| Personal loan | €6,000.00 on 6 July 2026, at 5.4% a year, 36 payments of €180.90 on the 5th |
| Credit card | Since 16 November 2026 |
| New loans | From €500.00 to €25,000.00, over 12 to 84 months |
| Phone insurance | Since 22 October 2025, with theft included. Renews on 22 October 2027 |
| Cashback | Offers from Nordrail and Kino Palace are on. €1.18 is waiting and €3.40 is confirmed. It is paid on the 1st |

**What each insurance offers.** The example price includes the options marked "on". Taking one off or adding one changes the price at once.

| Insurance | Example price | Options | Excess | Pays at most |
| --- | --- | --- | --- | --- |
| Phone | €6.90 a month | Theft (on, €2.10) · Excess of €25.00 (€1.80) | €50.00 | €900.00 a year |
| Home | €11.50 a month | Theft (on, €2.40) · Bicycle, also outside (€1.90) · Up to €50,000.00 (€3.10) | €150.00 | €30,000.00 |
| Travel | €9.80 a trip | Cancelling (on, €3.20) · Luggage (on, €1.70) | €50.00 | €100,000.00 for medical costs |
| Life | €8.40 a month | €100,000.00 instead (€7.60) | None | €50,000.00 |
| Car, price only | €42.00 a month | Damage to your own car (€26.50) | €250.00 | No limit for people hurt |

**Example claim:** a broken phone, €300.00. Accepted, it pays €250.00 after the excess. Accepted in part, it pays €190.00, because the phone is older than one year (20% less).

**Cashback offers**

| Shop | Cashback | Until |
| --- | --- | --- |
| Nordrail | 2% | 31 May 2027 |
| Kino Palace | 5% | 11 April 2027 |
| Osteria Nove | 3% | 30 April 2027 |
| Vela Air | 1% | 30 June 2027 |
| Novella | 4% | 30 April 2027 |
| Maison Fil | 6% | 31 March 2027 |

## A second customer for account opening

Visitors who choose "Create an account" get their own empty customer. Creating another one replaces it, and a note says so first. The form is pre-filled with invented details (Alex Martin, born 14 May 1996, Rue Exemple 8, 69002 Lyon, France) that can be edited. The new account starts at €0.00, with an example top-up of €50.00. It shows the empty states that Nina's account can't.

---

# 4. Stage 1: Everyday banking

This stage makes Plainly usable as a daily bank. The assistant's part is on pages 8 and 9. The rules on page 2 apply to everything here.

## Opening an account (OPEN)

**What it is for:** becoming a customer in about 5 minutes, on a phone, without visiting anyone.

**The steps:** what you'll need, then 10 numbered steps: country and birth date, email, name, address and phone number (with the code right after), tax country and work, identity document, selfie, passcode, review and sign, and choices (text size, Simple view, alerts). Then welcome.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| OPEN-1 | Know what is needed first | The first screen, "Create an account", lists an identity document, a phone and 5 minutes, and says the account has no monthly fee. "I already have an account" goes to the sign-in page |
| OPEN-2 | Move through the form easily | One subject per screen, with the step number. Address and phone number share a screen. Back keeps every answer |
| OPEN-3 | Confirm their phone number | Under the phone number, they choose how to get a 6-digit code: SMS (already selected) or WhatsApp. The code arrives outside Plainly, and they type or paste it on the next screen. In the prototype, a notification or the "Open Messages" button (or "Open WhatsApp") leads to a simulated message, and a line says that real messages can't be sent. The code is asked again only if the number changes |
| OPEN-4 | Prove who they are | They choose passport, identity card or residence permit, then see a simulated photo and selfie. The camera is never used |
| OPEN-5 | Set a passcode | They type it twice. Fingerprint or face is offered next and can be skipped |
| OPEN-6 | Check everything before signing | One review page with an Edit button on each line, and the contract summary in one page |
| OPEN-7 | Start using the account | They see their IBAN, a virtual card ready to use, and three first steps: add money, order a card, look around |
| OPEN-8 | Stop and come back later | Progress is kept for 30 days. Coming back opens the same step |

**Rules**

- The minimum age is 18. A parent can open a Young account in Stage 2.
- The name has three fields: "First name *", "Middle name(s)" and "Last name *". Above them, the screen says "Fields with * are required." The contract and My account show all the names together. The greeting uses the first name.
- Plainly serves 10 countries: Austria, Belgium, France, Germany, Ireland, Italy, Luxembourg, the Netherlands, Portugal and Spain.
- The address starts with "Country *", already set to the country where they said they live. The list has 250 countries and territories, with the 10 served ones first.
- The country decides the other address fields, their order, which ones are required, how the postcode is checked, and the list of states or provinces. For example, France has Postcode and Town or city. Italy and Spain add Province. The United States has City, State and ZIP code. Ireland has County and Eircode, both optional.
- Changing the country keeps what was typed for each one. "Use an example address" fills in invented details.
- In 12 countries, the 10 served ones, Switzerland and the United States, the postcode comes right after the country. A complete postcode fills in the town. It also fills in the state or province in the United States, Italy and Spain, and the county for Dublin postcodes in Ireland. A line says, for example, "We filled in Bordeaux. You can change it." In other countries, everything is typed.
- The street is always typed, because one postcode usually covers many streets. The postcode lists are inside the app, so nothing typed is sent anywhere.
- The phone number has two fields: a country, which fills in the calling code, and the number. Any number that fits the chosen country's format is accepted, landlines too. The first 0 may be typed or left out.
- The phone's country follows the address until the person chooses one or types a number. The two can differ. Changing the country keeps the number typed. A number pasted with its + or 00 code chooses the country by itself.
- Each sensitive question has a "Why we ask" link, for example tax country: "The law requires it".
- Consent for marketing is separate, unticked, and never required.
- The new customer can change their mind within 14 days at no cost.

| Code | Situation | What the app does |
| --- | --- | --- |
| OPEN-E1 | The person is under 18 | It explains the minimum age kindly. From Stage 2, it also says that a parent can open a Young account |
| OPEN-E2 | They live outside the countries served | It says so on the second screen, before asking for anything personal |
| OPEN-E3 | The code is wrong, expired or doesn't arrive | It offers a new code after 30 seconds, a switch between SMS and WhatsApp that sends a new code at once, a call instead, or changing the number. A new code replaces the old one, and typing the old one says that it is an older code. Five wrong codes pause for 15 minutes |
| OPEN-E4 | The phone number or email already has an account | It offers sign-in or recovery, without revealing whose account it is |
| OPEN-E5 | The document photo is blurred, cut off or has glare | It names the problem and shows how to fix it. After three tries it offers another document |
| OPEN-E6 | The document has expired | It says which documents are accepted and saves progress |
| OPEN-E7 | The name on the document differs from the form | It shows both and asks which is right. Married and birth names can both be kept |
| OPEN-E8 | The name is unusual, or a name field is empty or wrong | Accents, hyphens, several words and long names are accepted. An empty first or last name, or a number in any of the three fields, shows a message under that field, and focus goes to the first mistake. If only the last name is missing, a link also appears: "My ID doesn't show a last name". It continues without one |
| OPEN-E9 | The selfie doesn't match | It offers another try, then a manual check that takes up to 1 working day, with the status shown on the welcome screen |
| OPEN-E10 | The person has no fixed address or only a foreign one | It accepts a correspondence address and explains which proof is needed. If the address is in another country than the one where they live, it says that post will go there and asks for a letter within 30 days. "Change where I live" goes back to that question |
| OPEN-E11 | They pay tax in several countries, or don't know their tax number | They can add several countries, and give the number within 30 days |
| OPEN-E12 | They hold a public office or are close to someone who does | One extra question about the source of their money, with the reason |
| OPEN-E13 | The application is refused | A clear message says the account can't be opened, what they can do, and how to complain. Reasons are given when the law allows |
| OPEN-E14 | The internet drops during the form | Answers are kept. The form continues when the connection returns |
| OPEN-E15 | An address field is missing, or the postcode has the wrong format, covers several towns or isn't in the list | For a missing field or a wrong format, a message under the field says what to type, with an example for the postcode. Focus goes to the first mistake. A missing space or hyphen is accepted. For several towns, a list appears, ending with "Another place, not in this list". If the postcode isn't in the list, or the browser is too old to read the lists, the app asks the person to type the town, and they can continue. A new postcode that is found always replaces the town and any filled-in region. One that isn't found empties them, unless the person typed the town, which then stays |
| OPEN-E16 | The phone number doesn't fit the chosen country | A message under the field says whether it is empty, too short, too long, has letters or starts with another country's code. Except for an empty field or another country's code, it also shows an example |

## Signing in and recovery (SIGN)

**What it is for:** getting in quickly, and getting back in without panic.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| SIGN-1 | Sign in | They use their passcode, or fingerprint or face |
| SIGN-2 | Recover a forgotten passcode | They confirm their identity document and a selfie, then choose a new one |
| SIGN-3 | Use a new phone | They confirm their identity. The old phone is signed out and gets an alert |
| SIGN-4 | Get help without signing in | "Lost card or phone", "I think I'm being scammed" and "Someone died" are on every sign-in page. If the phone already knows the customer, they can freeze all their cards there. If not, the page shows the phone line, because the app can't know whose cards to freeze |
| SIGN-5 | See where they are signed in | My account, then Security, lists devices, with last use and a Sign out button for each |
| SIGN-6 | Sign in on a phone that doesn't know them | "Sign in" on the welcome screen asks for the email or customer number, and the passcode. A code by SMS or WhatsApp follows only the first time on that phone, or after a lost phone. In the prototype, one tap fills in an example |
| SIGN-7 | Use another account | After signing out, "Use another account" opens the same page. In the prototype, it switches between Nina and the account the visitor created |

| Code | Situation | What the app does |
| --- | --- | --- |
| SIGN-E1 | Wrong passcode | It says how many tries are left. After five, it locks for 15 minutes and shows the time it reopens |
| SIGN-E2 | Fingerprint or face isn't recognised | After two tries it switches to the passcode without an error tone |
| SIGN-E3 | The phone number has changed and the old one is gone | Recovery works with the identity document and selfie, not the old number |
| SIGN-E4 | Someone else has a fingerprint on this phone | A new fingerprint added to the phone switches this option off until the passcode is entered |
| SIGN-E5 | Just recovered on a new phone | Transfers to new people are limited to €500.00 for 24 hours, with the reason |
| SIGN-E6 | Sign-in from an unusual place | An alert asks "Was this you?". "No" signs out all devices and opens protection |
| SIGN-E7 | The phone is too old or has been modified | It explains what won't work, and that the account and card still do |
| SIGN-E8 | The email, customer number or passcode is wrong | One message says the email or passcode isn't right, and never which of the two. It says how many tries are left. After five, the 15-minute wait in SIGN-E1 applies |

## Home (HOME)

**What it is for:** answering "How am I doing?" in five seconds.

**What it shows, in order:** the My account button (top left), search, messages and help, the total, four shortcuts (Send, Request, Add money, Move money), the main account with what is left after bills, "Your budgets", "Before you say yes" (from Stage 2), "Your money" (tiles for the other accounts, savings, investments and cards, and from Stage 4 "Loans and insurance", with what is left to repay and the note "Not in your total"), "Set up a bill", "Add an account", what needs attention, latest transactions, spending this month.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| HOME-1 | See what they have | The total and each account, matching page 3 exactly |
| HOME-2 | Know what is really available | The main account's card shows "€3,212.37 left after bills. Until payday, 25 March". Tapping it shows the four bills and a "Set up a bill" button. If the money doesn't cover the bills, it shows how much is short. From Stage 2, another button shows what a purchase would change (SEE) |
| HOME-3 | See what needs attention | Up to three messages, most urgent first, each with one action. Others are one tap away |
| HOME-4 | Hide the balances | One tap hides every amount in the app. It stays that way |
| HOME-5 | Rearrange Home | They can move three sections up and down with buttons, or hide them: what needs attention, latest transactions and spending this month. "Your budgets" can be hidden but not moved. "Back to standard" undoes it |
| HOME-6 | Search everything | One search covers transactions, people, features and help. "Freeze" finds the card action |
| HOME-7 | Follow their budgets | The "Your budgets" card shows what is left of the planned total, and how many categories are over. Tapping it lets them see or change the budgets. With no budgets, it offers "Create a budget" |
| HOME-8 | Get help before a decision | From Stage 2, "Before you say yes" has two cards, "See it before you decide" and "Explain this letter" (SEE and LETT on page 5). They stay in Simple view, and are also in My account and search |

| Code | Situation | What the app does |
| --- | --- | --- |
| HOME-E1 | A new customer has no money and no history | It shows how to add money, and sample cards are clearly marked as examples |
| HOME-E2 | The balance is zero or below | It states the amount calmly and offers ways to add money |
| HOME-E3 | A balance can't be loaded | It shows the last known amount with its time, and leaves it out of the total with a note |
| HOME-E4 | There is no regular payday | The amount left after bills covers the next 30 days instead |
| HOME-E5 | A payment is still on its way | It is already deducted from the available amount and marked "On its way" |
| HOME-E6 | The amount is very large | It shrinks to fit on one line and never shows "…" |
| HOME-E7 | Search finds nothing | It suggests close matches and offers to ask the assistant |

## Accounts and transactions (ACCT)

**What it is for:** understanding every movement, and finding any of them later.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| ACCT-1 | See an account | Balance, IBAN, actions, then transactions grouped by day |
| ACCT-2 | Understand one transaction | Name, amount, date and time, category, card used, place, status and reference |
| ACCT-3 | Recognise a confusing name | "NVL RETAIL 0042" is shown as Novella, with the original name underneath |
| ACCT-4 | Find a transaction | Search by name, amount, note or category. Filter by date, money in or out, and account |
| ACCT-5 | Add a note, photo of a receipt or tag | It is saved with the transaction and searchable. In the prototype the photo is a sample |
| ACCT-6 | Share account details | Account holder, IBAN and BIC (the bank's own code). Copy one line at a time, or share all. A "What is an IBAN?" link explains it. Also in My account, under Account details |
| ACCT-7 | Get a statement or proof of account | Choose a month or a period and download a sample PDF. A proof of account can be made without the balance |
| ACCT-8 | Report a problem with a transaction | "I don't recognise this", "Wrong amount", "Didn't arrive" or "Something else" each open the right path (see SAFE and CARD) |
| ACCT-9 | Add money | By transfer from another bank or by card. The card option works with an example amount |
| ACCT-10 | Rename an account | Any name up to 30 characters |

| Code | Situation | What the app does |
| --- | --- | --- |
| ACCT-E1 | The final amount differs from the first one, such as a hotel or fuel | It shows "Amount may change" until final, then both amounts |
| ACCT-E2 | A payment on its way never completes | After 7 days it disappears and the money is available again, with a note |
| ACCT-E3 | A refund arrives | It is linked to the original purchase: "Refund for Tuesday 2 March" |
| ACCT-E4 | The same amount was charged twice | Both are shown, with "Looks like a double payment. Is it?" and a way to report it |
| ACCT-E5 | A search or filter has no result | It says which filters are on and offers to clear them |
| ACCT-E6 | Older than the history available | It explains that history starts in September 2026 and offers statements |
| ACCT-E7 | The account has been frozen by law | It explains what is blocked, what still works, and who to contact |
| ACCT-E8 | A top-up card is refused | It says the other bank refused, that no money moved, and offers a transfer |
| ACCT-E9 | A foreign purchase | It shows both currencies, the rate and any fee |

## Sending money (SEND)

**What it is for:** paying anyone safely, in a few taps.

**The steps:** who, how much, check, confirm, done.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| SEND-1 | Pay someone they've paid before | Recent people come first. Choose, enter the amount, review, send |
| SEND-2 | Pay someone new by IBAN | They type or paste the IBAN and the name. The app checks the format, names the bank, and checks that the name matches |
| SEND-3 | Pay by phone number | They pick a contact. If registered, it works like any other payment |
| SEND-4 | Know that the name is right | "Name matches" appears before the review. See the name check below |
| SEND-5 | Choose when it goes | Now (usually under 10 seconds, no fee), on a date, or repeating |
| SEND-6 | Set up a repeating payment | Weekly, monthly or yearly, with a first date and an optional end. The next three dates are shown |
| SEND-7 | Move money between their own accounts | They choose the account the money leaves (From) and the one it goes to (To), each from a list that shows the balances. Then the amount and one review screen. It moves at once, with no fee. See the rules below |
| SEND-8 | Add a message | Up to 140 characters, sent to the other person |
| SEND-9 | Prove they paid | A confirmation to share or download |
| SEND-10 | Change or cancel a future payment | Possible until 23:59 the day before |
| SEND-11 | Manage saved people | Add, rename, trust, remove. Trusting someone needs level 2 |

**The name check.** European banks must check that the name fits the IBAN before a euro transfer, free of charge. Plainly shows one of four results.

| Result | What the customer sees | Main button |
| --- | --- | --- |
| Match | "The name matches this account." | Continue |
| Close match | "This account belongs to Jonas Weber. You typed Jon Weber." | Use Jonas Weber |
| No match | "The name you typed doesn't belong to this account. If you send it, you may not get your money back." | Stop and check. Continuing is a smaller, second choice and leads to the scam check |
| Can't check | "Marta's bank can't confirm the name right now. Check the IBAN with Marta before sending." | Continue anyway, or Wait |

**Moving between own accounts (SEND-7)**

- The lists hold the main and shared accounts and, from Stage 2, savings and pots. They start with main to savings.
- The same account can't be on both sides. Choosing the To account under From swaps the two, and so does "Switch From and To".
- It opens from the top of Payments, each account, Grow, Send and search. When adding to savings or a pot, "Use money from another account" opens it too.
- Moving money to savings for the first time opens the savings account. The review screen says so.
- A locked pot can receive money but isn't in the From list. In a pot shared with someone, only the customer's own part can be moved.
- In Street mode, the page says that the other accounts are hidden.
- Other currencies are moved in Convert, and fixed savings on their own page.

| Code | Situation | What the app does |
| --- | --- | --- |
| SEND-E1 | Not enough money | It shows how much is missing before the review, and offers to use another account |
| SEND-E2 | Above the daily limit | It shows what is left today and offers to change the limit or split over days |
| SEND-E3 | The IBAN is mistyped | It points out that something is wrong and highlights the length or the group to check |
| SEND-E4 | The IBAN is their own | It offers a move between accounts instead |
| SEND-E5 | The amount is zero, negative or has three decimals | The button explains what is missing. Nothing is rounded silently |
| SEND-E6 | The phone number isn't registered (Lucas) | It offers a payment link or asking for his IBAN |
| SEND-E7 | The connection drops after pressing Send | "We're checking whether this was sent. Please don't send it again." Then the real result appears |
| SEND-E8 | The transfer is refused by the other bank | The money stays or returns the same day, with the reason in plain words |
| SEND-E9 | The transfer comes back later (Dirk) | An alert and a linked transaction: "Returned: the account is closed" |
| SEND-E10 | It was sent to the wrong person | "Ask for it back" contacts the other bank. The app says clearly that this isn't guaranteed and takes up to 10 working days |
| SEND-E11 | The same person and amount within 10 minutes | "You sent Amélie €50.00 four minutes ago. Send again?" |
| SEND-E12 | There isn't enough money on the day of a planned payment | It tries again at 18:00, sends an alert in between, then cancels with a message. No fee |
| SEND-E13 | A monthly payment is set for the 31st | It explains that shorter months use the last day |
| SEND-E14 | The other bank can't receive instant payments | It offers a standard transfer with a date that skips weekends and bank holidays |
| SEND-E15 | Unusual amount, new person or signs of a scam | The pause and check in SAFE-3 opens |
| SEND-E16 | The message contains symbols the other bank can't read | It shows how the message will look |
| SEND-E17 | The contact was removed while a repeating payment exists | It asks whether to stop the payment too |

## Requesting and splitting (REQ)

**What it is for:** getting paid back without awkwardness.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| REQ-1 | Ask someone for money | Choose the person, amount and reason. The other person gets a request to accept or decline |
| REQ-2 | Get paid by anyone | A payment link or QR code with an optional amount, valid for 14 days |
| REQ-3 | Split a purchase | From a transaction, choose people. The split is equal by default and can be edited |
| REQ-4 | Follow a group's costs | A group shows who paid what and the fewest payments needed to settle |
| REQ-5 | Remind someone | One friendly reminder a day at most |

| Code | Situation | What the app does |
| --- | --- | --- |
| REQ-E1 | The split doesn't divide evenly | The extra cents go to the person asking. €10.00 between three is €3.34, €3.33 and €3.33 |
| REQ-E2 | Custom amounts don't add up | It shows the difference and disables sending until it is zero |
| REQ-E3 | Someone declines | The request closes with "Declined" and no reason is demanded |
| REQ-E4 | Someone pays a different amount | It shows what was received and what is left |
| REQ-E5 | The link has expired or is used twice | The payer sees that it is no longer valid. Nothing is charged twice |
| REQ-E6 | A request arrives from a stranger | It is marked "You don't know this person", with Decline, Block and Report |
| REQ-E7 | Someone leaves a group while owing money | It isn't possible until settled or forgiven by the others |

## Bills and direct debits (BILL)

**What it is for:** no surprises about what leaves the account, and when.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| BILL-1 | See what's coming | A list and a calendar of the next 30 days, with the total |
| BILL-2 | See who can take money | All companies with permission, with the last amount and date |
| BILL-3 | Pay a bill from a QR code or by typing | Name, IBAN, amount and reference are filled in. The prototype scans a sample bill |
| BILL-4 | Stop a company from taking money | It blocks the next payments and explains that the contract with the company is not cancelled |
| BILL-5 | Get a direct debit back | Within 8 weeks, no reason needed. The money returns at once |
| BILL-6 | Set a maximum for a company | Anything above is refused and an alert is sent |
| BILL-7 | See subscriptions | Grouped, with yearly cost, price changes and unused trials |
| BILL-8 | Set up a bill | They choose how the company wants to be paid. If the company takes the money (a direct debit), three steps explain it: give the company the IBAN, agree with the company, then check it in Plainly. The other two choices are a repeating payment and one single bill. It opens from Payments, Upcoming bills and Home |

| Code | Situation | What the app does |
| --- | --- | --- |
| BILL-E1 | A bill is higher than usual | An alert 2 days before: "Energy is €38.00 higher than usual", with Block or Fine |
| BILL-E2 | Not enough money on the day | An alert the evening before. If it still fails, it says the company may charge a fee and how to pay now |
| BILL-E3 | A debit the customer never agreed to | They can claim it for up to 13 months. The app opens an "I didn't agree to this" claim |
| BILL-E4 | More than 8 weeks ago, but agreed to | It explains that the bank can't return it and suggests contacting the company |
| BILL-E5 | A subscription price went up (Tonal Music) | It shows the old price, the new one and the difference per year |
| BILL-E6 | The due date is a weekend or bank holiday | It shows the real date, the next working day |
| BILL-E7 | The QR code can't be read or isn't a payment code | It offers typing instead. Web links are never opened |
| BILL-E8 | The bill's IBAN differs from the usual one for this company | It stops with a warning, because fake bills do this. It suggests calling a known number |
| BILL-E9 | A new company can take money | An alert gives the first amount and date, with "See it or block it" |

## Cards (CARD)

**What it is for:** full control of every card, in seconds.

**What each card shows:** four shortcuts (Freeze card, See the number, PIN, Limits), where it works, the phone's wallet, and the last three payments with today's use of the limit. A virtual card has no PIN shortcut.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| CARD-1 | Freeze or unfreeze a card | One tap. Unfreezing needs level 2. The card visibly changes state |
| CARD-2 | See the number, date and security code | Level 2, shown for 60 seconds, with a Copy button |
| CARD-3 | See or change the PIN | Seeing it needs level 2. Changing it is done in the app and confirmed at the next chip payment |
| CARD-4 | Choose where the card works | Switches for online, contactless, cash withdrawals, magnetic strip and regions of the world |
| CARD-5 | Change limits | A field with plus and minus buttons, with today's use shown |
| CARD-6 | Get a virtual or one-time card | A one-time card stops working after one purchase or 24 hours |
| CARD-7 | Replace a card | Lost, stolen, damaged or never arrived. The old card is blocked and a virtual one is ready at once |
| CARD-8 | Follow a delivery | Ordered, posted, expected date, activate |
| CARD-9 | Add the card to the phone's wallet | Simulated, with the same steps |
| CARD-10 | Dispute a purchase | Choose a reason, add details, see the expected dates, follow each step |
| CARD-11 | Block a type of shop | Gambling can be blocked. Unblocking takes 48 hours |

| Code | Situation | What the app does |
| --- | --- | --- |
| CARD-E1 | A payment is declined | An alert within seconds says why and offers the fix: unfreeze, raise limit, add money, allow online |
| CARD-E2 | A frozen card has a subscription due | Before freezing, it lists which payments will fail |
| CARD-E3 | Wrong PIN three times | The PIN is locked. It can be unlocked in the app with level 2 |
| CARD-E4 | The card expires soon | A new one is sent 30 days before. It asks to confirm the address |
| CARD-E5 | The card hasn't arrived | After the expected date plus 5 working days it offers a free replacement |
| CARD-E6 | The shop offers to charge in euros abroad | A travel tip explains why the local currency is cheaper |
| CARD-E7 | The customer finds the card after reporting it lost | It explains that it can't be reactivated, and suggests freezing next time |
| CARD-E8 | The cash machine gave less money or none | A specific dispute path, with a refund date |
| CARD-E9 | A dispute is refused | The reason, the evidence, and how to challenge it |
| CARD-E10 | A payment works offline, such as in a plane, and arrives later | It is marked "Paid on Sunday, arrived today" |
| CARD-E11 | A virtual card is deleted while refunds are due | Refunds still reach the account. The app says so |

## Protection from fraud (SAFE)

**What it is for:** stopping scams at the moment they happen, without treating customers as careless.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| SAFE-1 | Check a suspicious purchase | "Did you pay €349.00 at Volta Electronics, Warsaw?" with "Yes, it was me" and "No, block it" |
| SAFE-2 | Know whether a caller is really from Plainly | A banner on Home: "We are not calling you right now. Hang up." |
| SAFE-3 | Be protected before a risky transfer | The pause and check: three questions, a plain warning that fits the answers, and a wait before sending |
| SAFE-4 | Reduce the risk away from home | Street mode lowers transfers to €200.00 a day and hides savings. Switching it off away from home takes 1 hour |
| SAFE-5 | Act in an emergency | "Something's wrong" freezes cards, stops outgoing payments and signs out other devices with one button |
| SAFE-6 | Report a scam | A guided report, what happens next, and which authority to contact |
| SAFE-7 | Ask someone they trust to look first | An optional trusted person gets an alert for payments above a chosen amount. They can't see balances or stop payments |
| SAFE-8 | Check their security | A list of five points with one action each. No score and no alarm |

**The three questions in the pause and check:** Did someone contact you and ask for this payment? Were you told to keep it secret, or to hurry? Is this to protect your money or to get a prize, a job or an investment? One "yes" shows a matching warning and a 30-minute wait. Two or more stop the payment until the next day. The prototype lets the visitor skip the wait.

**Rules**

- For a payment the customer didn't make, the money is returned by the end of the next working day, and any question is looked into afterwards. This follows current European rules.
- The warning says what is suspicious, never "for security reasons" alone.
- Cancelling is always the main button in this flow.

| Code | Situation | What the app does |
| --- | --- | --- |
| SAFE-E1 | The customer says no to the purchase | The card is frozen, a new one is ordered, a virtual one is ready, and the refund date is shown |
| SAFE-E2 | They say yes, but it was a mistake | They can reopen it from the transaction for 13 months |
| SAFE-E3 | They don't answer | The purchase stays declined and the card stays usable in shops with PIN |
| SAFE-E4 | They insist on paying a suspected scammer | After the wait, they can. The app records the warning and explains the risk to any refund |
| SAFE-E5 | A scammer posing as Plainly convinced them to pay | A dedicated report. The spec treats this as refundable within 15 working days, as the new European payment rules will require |
| SAFE-E6 | The payment is real and urgent, such as a house deposit | It explains the wait and allows booking a large payment a day ahead |
| SAFE-E7 | The emergency button was pressed by mistake | Undo needs level 2 and brings back exactly the previous state |
| SAFE-E8 | The trusted person changes their mind or is removed | Both are told. A new person starts after 24 hours |
| SAFE-E9 | The phone is stolen while unlocked | Payments still need level 2. The passcode can't be changed without the current one, or the identity document and a selfie |

## Budget and spending (BUDG)

**What it is for:** seeing where money goes, without judgement.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| BUDG-1 | See this month's spending | Total €677.00 and categories, compared with the same day last month |
| BUDG-2 | Set a budget | One page, "Budgets and categories", lists the budgets, the categories without one, and their own categories. Each budget is for one category, with a suggestion from the last three months |
| BUDG-3 | Correct a category | For one transaction or all from this shop |
| BUDG-4 | Create their own category | Name and icon. They can rename or remove it later. Removing one that is in use asks where its payments go. Its budget is deleted too |
| BUDG-5 | See longer trends | Six months of money in, out and left over, as a chart with a text summary |
| BUDG-6 | Choose when the month starts | On the 1st or on payday |
| BUDG-7 | Leave something out | "Don't count this" on a transaction, reversible |

| Code | Situation | What the app does |
| --- | --- | --- |
| BUDG-E1 | A budget is nearly used (Shopping, 95%) | A neutral note: "€10.05 left for Shopping until 31 March" |
| BUDG-E2 | A budget is exceeded | It states the amount and offers to change the budget. No red alarm |
| BUDG-E3 | A refund falls in another month | It reduces the category in the month it arrives, and says so |
| BUDG-E4 | There is less than a month of history | It shows what exists and doesn't compare |
| BUDG-E5 | A purchase covers several categories | It can be divided, and the parts must add up |
| BUDG-E6 | A one-off large purchase distorts the average | It suggests leaving it out of the average |
| BUDG-E7 | Shared costs | Only Nina's part counts when a purchase was split |

## Messages and alerts (NOTI)

**What it is for:** knowing what matters, and only that.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| NOTI-1 | See past alerts | One list: Needs attention, then Earlier. Each one opens the exact place |
| NOTI-2 | Choose alerts | By type, in the app, by email or both, with an example of each |
| NOTI-3 | Set an amount for alerts | For example only above €50.00 |
| NOTI-4 | Find official documents | Contracts, price changes and statements, searchable and kept for 10 years |

| Code | Situation | What the app does |
| --- | --- | --- |
| NOTI-E1 | Phone alerts are switched off | It says which safety alerts would be missed and how to allow them |
| NOTI-E2 | Many alerts at once | Similar ones are grouped: "5 card payments, €84.20" |
| NOTI-E3 | An alert is about something already solved | It opens the current state, marked "Done" |
| NOTI-E4 | An email pretends to be from Plainly | The help page shows how to recognise it and how to report it |

## My account (PROF)

**What it is for:** one obvious place for personal details, account information and settings. Nobody should have to search for it.

**How to get there:** a round button with the customer's initials or photo and the words "My account", at the top left of Home. It takes one tap. On Payments, Cards, Grow and Ask, the same place holds Back, which leads to Home, so it takes two. Wise and Nubank both open the profile from the top left of their Home screen, so it is where many people will look first. Plainly adds the words, because initials alone don't say what the button does.

**What the customer sees first:** name, customer number, and the main account's IBAN with Copy and Share. Sign out is at the top of the page. Then a short list, where each line says what is inside.

| Group | Line | What is inside |
| --- | --- | --- |
| Budgets and bills | Budgets and categories | How much they plan to spend, and on what |
| Budgets and bills | Bills | Set up, change or stop a bill |
| Before you say yes | See it before you decide | What a choice does to their money, from Stage 2 |
| Before you say yes | Explain this letter | Contracts and bills in plain words, from Stage 2 |
| You | Personal details | Name, birth date, phone, email, address, tax country, identity document |
| You | Changes in my life | New job, move, separation, birth or death in the family |
| Your account | Account details and documents | IBAN of each account, statements, contracts, proof of account |
| Your account | Your investor profile | The test, the result and what fits the customer, from Stage 3 |
| Your account | Limits and prices | All limits, the price list |
| Your account | Loans and insurance | Loans, mortgage, insurance and claims, from Stage 4 |
| Settings | Security | Passcode, fingerprint or face, devices, trusted person, street mode |
| Settings | Alerts | What to be told about, and how |
| Settings | Display | Simple view, text size, contrast, less movement |
| Settings | Privacy and data | Stored data, download, consent |
| Help | Help and complaints | Everything in HELP |
| Help | Licenses | Credits for the free materials: postcodes, address and phone formats, typeface, icons, and the example questions and word meanings that taught the assistant |
| Prototype | Prototype options | "Try a situation", Create an account, Reset the prototype |
| Last | Close my account, Sign out | Separate from the rest, at the very end. Sign out is also at the top |

| Code | The customer wants to | What happens |
| --- | --- | --- |
| PROF-1 | Change address, email or phone | Level 2. The old and the new contact both get an alert. The address and the phone number use the same forms as account opening. After Save, a new phone number is confirmed with the same choice of SMS or WhatsApp and the same code screen. For a new email, the code goes to that email, in a simulated Email app |
| PROF-2 | Switch Simple view, text size, less movement or high contrast | It applies at once, with a preview |
| PROF-3 | Change the passcode, fingerprint or face | Level 2. A new passcode always needs the current one. Without it, SIGN-2 applies |
| PROF-4 | See the price list and limits | One page, always up to date with page 3 |
| PROF-5 | Manage data and consent | See what is stored, download it, withdraw consent |
| PROF-6 | Close the account | A checklist: move the money, stop payments, download documents. Then a final confirmation |
| PROF-7 | Tell Plainly about a change in life | New job, move, separation, birth or death in the family. Each gives a short list of what to update |
| PROF-8 | Open My account from any main tab | One tap on the button at the top left of Home. From another main tab, Back leads to Home first |
| PROF-9 | Find their account information | The IBAN is at the top of My account, without scrolling, with Copy and Share |
| PROF-10 | See their personal details | Every detail on one screen, with an Edit button next to each one that can be changed |
| PROF-11 | Choose how the app addresses them | A preferred name, and a sample photo or initials. The legal name stays on documents |
| PROF-12 | Find a setting by its name | "Search settings" at the top of the list. "Bigger letters" finds text size |
| PROF-13 | Sign out | One tap at the top or the end of My account, and a short confirmation. The phone stays known, so signing back in takes only the passcode, fingerprint or face, and returns to Home |

| Code | Situation | What the app does |
| --- | --- | --- |
| PROF-E1 | The identity document on file has expired | It asks for a new one 60 days before, with the date when some services would pause |
| PROF-E2 | Closing with money, a debt or a shared account | It lists exactly what must be settled first, with a link to each |
| PROF-E3 | The customer regrets closing | It can be reopened within 30 days |
| PROF-E4 | A relative reports a death | A page without sign-in explains the steps. The account is protected and the tone is careful |
| PROF-E5 | Someone has legal power to act for the customer | It explains which document is needed and what that person will be able to do |
| PROF-E6 | A new address is in a country not served | The chosen country decides this. The app explains that the account would close after 2 months' notice and that moving the money is free. Nothing changes yet |
| PROF-E7 | Text at the largest size makes a screen too long | Everything stays readable by scrolling. Buttons are never hidden |
| PROF-E8 | A detail can't be changed directly, such as the legal name or birth date | It says why, and which document to send. The line is never just greyed out |
| PROF-E9 | They have several accounts with an IBAN | The main account is shown first, clearly named. "See all accounts" lists the others, so nobody shares the wrong one |
| PROF-E10 | The new email or phone number isn't confirmed | "Do this later" on the code screen goes back to Personal details. The old one stays active, with "Waiting for confirmation" and two buttons: "Send me a code" and "Cancel" |
| PROF-E11 | Balances are hidden | The IBAN can still be seen and copied, because it isn't a balance |
| PROF-E12 | They are in the middle of a task, where Back replaces the button | The task comes first. My account is available again as soon as they finish or leave it |

## Help and complaints (HELP)

**What it is for:** an answer within a minute, for people who don't like asking a chat.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| HELP-1 | Find an answer | Help topics, search and "Ask Plainly", with help for the current screen first |
| HELP-2 | Learn by doing | Short guided tours of 3 to 5 steps, such as "Send money for the first time", with practice amounts |
| HELP-3 | Reach a person in an emergency | The spec includes a phone line for lost cards and fraud. The prototype shows the number as an example and doesn't call |
| HELP-4 | Make a complaint | A form, a reference number, an answer within 15 working days, and the independent body to contact next |
| HELP-5 | Understand a word | A glossary of banking words in one sentence each. With the words for investing, credit and insurance, it has 117 |
| HELP-6 | Know how accessible the app is | An accessibility page in plain words, with a way to report a problem |

| Code | Situation | What the app does |
| --- | --- | --- |
| HELP-E1 | No answer fits | It offers the assistant, then the complaint or question form |
| HELP-E2 | The customer can't hear or can't speak on the phone | Written contact is offered everywhere a phone number is |
| HELP-E3 | The complaint is still open after 15 working days | The app explains the delay, the new date (35 working days at most) and the independent body |
| HELP-E4 | The message suggests distress about money | It adds links to free, independent debt advice, without assuming anything |

---

# 5. Stage 2: International money and savings

This stage adds other currencies, travel, saving, and money shared with others. It also adds "Before you say yes": two ways to get help before a decision (SEE and LETT). The Grow tab appears for the first time, with four shortcuts and a tile for each pot. Rates and prices are on page 3, except mobile data for trips, which is in TRAV-4.

## Currencies (CURR)

**What it is for:** holding and converting money without hidden costs.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| CURR-1 | See their currencies | £412.25 and $154.00, each with its value in euros |
| CURR-2 | Open a currency | They choose from the list on page 3. It is ready at once, at no fee |
| CURR-3 | Convert money | Type in either field. The rate, the fee and the final amount are visible before confirming |
| CURR-4 | Convert when a rate is reached | They choose a target rate, an amount and an end date |
| CURR-5 | Get an alert about a rate | Daily, or only at a chosen rate |
| CURR-6 | Receive money in another currency | Account details for pounds and dollars, to copy or share |
| CURR-7 | See how a rate has moved | A chart for 1 week, 1 month and 1 year, with a text summary: "One euro bought between £0.83 and £0.87 this year" |

**Rules**

- The fee is 0.5% of what the customer pays, at least €0.50, shown in euros. The rate shown is the rate used.
- **Worked example:** pay €200.00, fee €1.00, €199.00 converted at 0.85, receive £169.15.
- A quoted rate is held for 2 minutes, with the time left in words, and one tap renews it.

| Code | Situation | What the app does |
| --- | --- | --- |
| CURR-E1 | The quoted rate runs out | It shows the new rate next to the old one and asks again. It never converts silently |
| CURR-E2 | The amount is so small that the fee takes a large part | "The fee is 25% of this amount", when the fee is above 5% |
| CURR-E3 | The result would be less than the smallest coin | It asks for a larger amount |
| CURR-E4 | Yen has no decimals | The field accepts whole numbers only |
| CURR-E5 | An automatic conversion can't happen because the money isn't there | It pauses, sends an alert, and stays active until its end date |
| CURR-E6 | They convert back straight away | It warns that both conversions have a fee, and shows the loss |
| CURR-E7 | Closing a currency that still has money | It offers to convert the rest to euros |
| CURR-E8 | The value in euros goes down | It explains that exchange rates move, and shows the amount in the original currency first |

## Sending money abroad (INTL)

**What it is for:** the other person receives the amount expected, on the day expected.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INTL-1 | Send to another country | Choose the country and currency first, so that only the needed details are asked |
| INTL-2 | Choose who gets an exact amount | "You pay" or "They receive" can be typed. For £170.00 received, the customer pays €201.01, including a €1.01 fee |
| INTL-3 | Know when it arrives | A date and time for this route, not a general range |
| INTL-4 | Follow the transfer | Sent, converted, on its way to the other bank, arrived. Each step has a time |
| INTL-5 | Send a large amount | A plan with the documents needed, the limit and the dates, before sending |
| INTL-6 | Let the other person add their details | A secure link asks them for the account details |
| INTL-7 | Repeat or schedule | As for transfers in euros. The rate is the one on the day, and the app says so |

**Rules**

- Money can be sent to the United Kingdom, the United States, Switzerland, Poland, Sweden, Japan and Brazil, each in its own currency. Euro area countries use the normal euro transfer.
- From €10,000.00, the customer adds a document that shows where the money comes from. The check takes 1 working day.
- At most €50,000.00 can leave in a day. A larger amount is sent in parts, on several working days.
- A transfer is converted about 30 minutes after it is sent. Until then, cancelling returns everything, including the fee.
- When a transfer comes back, the fee is given back, and the customer carries the difference in the exchange rate.

| Code | Situation | What the app does |
| --- | --- | --- |
| INTL-E1 | A detail is missing or wrong for that country | It explains where to find it, for example "6-digit sort code, on a bank card or statement" |
| INTL-E2 | The other bank takes its own fee | It warns before sending when this is possible |
| INTL-E3 | A bank holiday in the other country | The date takes it into account and says why |
| INTL-E4 | Extra checks are needed | It says which document, why, and that the money is safe. Waiting time: 1 working day |
| INTL-E5 | The country or currency isn't available | It says so at the first step and lists alternatives |
| INTL-E6 | The transfer can't be made because of international sanctions | It says it can't be made for legal reasons, and that the money is untouched |
| INTL-E7 | The transfer comes back | It returns in euros and shows both rates, with who carries the difference |
| INTL-E8 | They want to cancel | Possible until "converted". After that, "Ask for it back", without a guarantee |
| INTL-E9 | The name uses another alphabet | It asks for the name as written on the other person's bank documents |
| INTL-E10 | The purpose of the payment is required | A short list to choose from, only for countries that need it |

## Travel (TRAV)

**What it is for:** using the card abroad without worry.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| TRAV-1 | Prepare a trip | Country and dates give a short checklist: card works there, cash tips, emergency number, insurance |
| TRAV-2 | Pay from the right currency | Pounds are used first in the United Kingdom. If they run out, the rest comes from euros |
| TRAV-3 | Take out cash | It shows how many free withdrawals are left and warns that the machine may add its own fee |
| TRAV-4 | Buy mobile data for the trip | Choose the country and the amount of data, then simulated installation steps. Example prices for 30 days: 1 GB €4.00, 5 GB €12.00 |
| TRAV-5 | See what a trip cost | Spending by trip, in euros and in the local currency |

**Rule:** mobile data must be installed within 180 days. If it isn't, the full price comes back by itself. Once installed, it lasts 30 days and can't be refunded.

| Code | Situation | What the app does |
| --- | --- | --- |
| TRAV-E1 | The card is blocked for that region | The declined payment alert offers to allow the region for the trip only |
| TRAV-E2 | The phone can't use a digital SIM | It says so before payment |
| TRAV-E3 | The card is lost abroad | Freeze, virtual card in the phone, emergency cash explained, address for a new card |
| TRAV-E4 | A shop converts to euros at a bad rate | The transaction shows the difference compared with the Plainly rate |
| TRAV-E5 | Mobile data runs out or isn't used | An alert at 80%. Unused data has a clear end date and refund rule: full refund if never installed |
| TRAV-E6 | Time zones | Times are local, with Brussels time in the details |

## Pots (POTS)

**What it is for:** putting money aside for something, without opening another account.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| POTS-1 | Create a pot | Name, picture, optional goal and date |
| POTS-2 | Know how much to save | Lisbon trip: "€660.00 to go. Save €165.00 at the end of each month from March to June" |
| POTS-3 | Save automatically | A fixed amount, a share of the salary, or rounding up card payments |
| POTS-4 | Take money out | Immediate. No reason is asked |
| POTS-5 | Lock a pot | Until a date or a goal. Opening early takes 24 hours |
| POTS-6 | Pay a bill from a pot | Choose the company. The money leaves the pot instead of the main account |
| POTS-7 | Save with someone | An invited person sees and adds to that pot only |
| POTS-8 | Reach the goal | A quiet celebration, then: spend, keep, or start another |

**Rule:** pots don't earn interest. The app says so when a pot is created, and points to savings for money that isn't needed soon. Only one pot at a time can receive the rounding up.

| Code | Situation | What the app does |
| --- | --- | --- |
| POTS-E1 | The date is too close | It shows what would be needed and offers a new date or amount |
| POTS-E2 | Rounding up would leave too little money | It pauses when the main account is under €50.00 (can be changed) |
| POTS-E3 | A payment needs money that is in a pot | It offers to move the missing amount. It never does so by itself |
| POTS-E4 | A bill is higher than what the pot holds | It takes the rest from the main account only if this was agreed. If not, an alert the day before |
| POTS-E5 | A pot with money is deleted | The money returns to the main account, after a review |
| POTS-E6 | An invited person leaves | Everyone sees who added what. Their part is returned to them |
| POTS-E7 | The goal is lowered below what is saved | It is marked as reached |
| POTS-E8 | A locked pot in an emergency | A clear "I need it now" option, with a 24-hour wait |

## Savings (SAVE)

**What it is for:** earning interest, with a clear idea of how much and when.

**What the savings page shows:** the balance and rate, four shortcuts (Add money, Take out money, Growth, History), a small chart of what was earned in 12 months, links to fixed savings, the guarantee and the yearly document, and the four latest payments. The Grow tab also says how much was earned in 12 months.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| SAVE-1 | See what savings earn | €12,400.00 at 2.00%, about €20.67 a month before tax |
| SAVE-2 | Add or take out money | Immediate, no fee. The money can also come from, or go to, another account or a pot (SEND-7) |
| SAVE-3 | Choose between easy access and fixed | A comparison on one screen: rate, access to the money, example in euros |
| SAVE-4 | Open fixed savings | Amount and length, then the exact interest: €1,000.00 for 12 months gives €26.00 before tax |
| SAVE-5 | Decide what happens at the end | Return to the main account (default) or renew. An alert is sent 14 days before |
| SAVE-6 | Know the money is protected | A page explains the European guarantee of €100,000 per person and per bank, and reminds visitors that Plainly is fictitious |
| SAVE-7 | Get the yearly interest document | A sample PDF with the total interest and tax withheld |
| SAVE-8 | See how their savings grow | "Growth" covers 3, 6 or 12 months, or all the time since the start. It shows the interest earned, a chart of the interest adding up or of the balance, the same figures as a table, and what changed: start, money in, money out, interest and today's balance. Nina earned €192.36 in 12 months and €264.80 since the start. About €11.55 more is on its way, paid on 31 March. If she leaves her money there, she earns about €248.00 in the next 12 months |
| SAVE-9 | See the full history | "History" lists every payment by month, with filters for money in, money out and interest. The assistant also opens it, and answers "How much have my savings grown?" |

**Rules**

- The guarantee counts the main account, half of the shared account, pots, savings and other currencies. For Nina that is €29,232.41. Investments aren't part of it, and from Stage 3 the page says so.
- **Worked example for SAVE-E5:** €1,000.00 saved today for 12 months ends on Saturday 18 March 2028. It is paid on Monday 20 March 2028, with €26.14 of interest: €26.00, plus €0.14 for the two extra days.

| Code | Situation | What the app does |
| --- | --- | --- |
| SAVE-E1 | They need the fixed savings early | It shows the cost before confirming. Closing Nina's today costs 90 days of interest: €65.53 earned, minus €32.05, so she keeps €33.48 plus her €5,000.00 |
| SAVE-E2 | Closed in the first 90 days | The cost is never more than the interest earned. The original amount is always returned in full |
| SAVE-E3 | The savings rate goes down | An alert 2 months before, with the difference in euros and the option to leave free of charge |
| SAVE-E4 | The total goes above €100,000.00 | It explains what is not covered by the guarantee |
| SAVE-E5 | The end date is a weekend or bank holiday | It is paid on the next working day, with interest for those days |
| SAVE-E6 | Tax depends on the country | Amounts are always marked "before tax", with a link explaining why |
| SAVE-E7 | The amount is under the minimum (€500.00 for fixed) | It says so while typing |
| SAVE-E8 | The savings haven't earned anything yet | It says when the first interest is paid. If there is no money yet, it offers to add some |

## Shared account (SHAR)

**What it is for:** managing home costs together, as equals.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| SHAR-1 | Open one with someone | An invitation. Both confirm their identity and both sign |
| SHAR-2 | See who paid what | Money in and spending by person and by category |
| SHAR-3 | Split fairly | 50/50, by income, or custom. A monthly balance shows any difference |
| SHAR-4 | Order a card for the account | Each person has their own card and PIN |
| SHAR-5 | Choose who gets which alerts | Each person decides for themselves |
| SHAR-6 | Leave or close it | The process depends on both. See the edge cases |

**Rules:** both people can see and use all of the shared account, and both are responsible for it. Neither can see the other's personal accounts, and the app repeats this at the start. While both must approve each payment, cards for the shared account are paused, and bills that both already agreed to continue.

| Code | Situation | What the app does |
| --- | --- | --- |
| SHAR-E1 | The invitation isn't accepted | It ends after 14 days. It can be sent again or cancelled |
| SHAR-E2 | The other person isn't a customer | They open their own account first, then return to the invitation |
| SHAR-E3 | The two disagree or separate | Either can ask that both must approve each payment, including money moved to one person's own accounts, savings or pots. It starts at once and both must agree to remove it |
| SHAR-E4 | One wants to close and the other doesn't | It can't close without both. The app explains the options, including leaving when the balance isn't negative |
| SHAR-E5 | One of them dies | The app explains what the other person can still do and which documents are needed |
| SHAR-E6 | Someone feels unsafe with the other person | A discreet page explains how to open a private account, change alerts and get help. It is never listed in shared alerts |
| SHAR-E7 | Tomas takes out a large amount | Both get an alert if they chose it. No judgement is made |

## Young account (YOUN)

**What it is for:** a first account for ages 10 to 17, supervised by a parent. The visitor sees the parent's side.

| Code | The parent wants to | What happens |
| --- | --- | --- |
| YOUN-1 | Open an account for their child | The child's document, proof of the relationship, and the other parent's agreement if required |
| YOUN-2 | Pay pocket money | A weekly or monthly amount |
| YOUN-3 | Set rules | Limits, online purchases, withdrawals, types of shop |
| YOUN-4 | Set small paid tasks | The child marks it done, the parent approves, the money moves |
| YOUN-5 | Give more independence with age | At 13 and 16 the app suggests which rules to review |

**Rules**

- The account starts with €50.00 a week for spending, online shopping off and cash allowed up to €20.00 a day. The parent can set at most €500.00 a week.
- Shops that sell alcohol, tobacco or gambling are always blocked before 18.
- The child sees the same rules in their own app. The money belongs to the child, so it isn't in the parent's total.

| Code | Situation | What the app does |
| --- | --- | --- |
| YOUN-E1 | The child turns 18 | From 60 days before, they are invited to confirm their identity. The parent's access ends on the birthday |
| YOUN-E2 | The parents have different rules | The stricter rule applies, and both are told |
| YOUN-E3 | The child is declined in a shop | The child gets a kind message. The parent can send money or change the rule |
| YOUN-E4 | The child wants privacy | From 16, the parent sees amounts and categories, not shop names, unless both agree otherwise |
| YOUN-E5 | Pocket money day and the parent has no money | The parent is alerted first. The child sees "On its way" |

## Accounts at other banks (LINK)

**What it is for:** one picture of all your money. The connection is simulated with an invented bank, "Banque Horizon".

| Code | The customer wants to | What happens |
| --- | --- | --- |
| LINK-1 | Add another bank | Choose the bank, read what is shared and for how long, then approve on a simulated page of that bank |
| LINK-2 | See everything together | The total shows "At Plainly" and "At other banks" separately |
| LINK-3 | Stop sharing | One tap. The data is deleted from Plainly |

**Rule:** Plainly can only look at accounts at other banks. It can't pay or move money from them, and it never asks for the password of the other bank.

| Code | Situation | What the app does |
| --- | --- | --- |
| LINK-E1 | Permission ends after 180 days | A reminder 7 days before. If not renewed, the last known amount is shown with its date and leaves the total |
| LINK-E2 | The other bank is unavailable | It shows the last known amount with its time |
| LINK-E3 | Their bank isn't on the list | It offers to add an amount by hand, clearly marked "Added by you" |
| LINK-E4 | The same transfer appears in both banks | It is recognised as a move between own accounts and not counted as spending |

## See it before you decide (SEE)

**What it is for:** seeing what a choice does to the customer's money before they make it. There is no adviser to ask, so the app answers in one sentence and then shows the numbers.

**How to get there:** "Before you say yes" on Home and in My account, search, the assistant, and "See what a purchase would change" under the amount left after bills. The figures behind it are on page 3.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| SEE-1 | Ask about a choice in their own words | They type, for example, "a sofa for €900". The answer comes first: "Yes, this fits". Then the reason and the numbers, here a lowest point of €1,416.68 on 26 April. Nothing moves |
| SEE-2 | Start from an example | Five examples: buy something, a new monthly cost, my rent goes up, earn more or less, spend less. A cost can be shared, half each with Tomas |
| SEE-3 | Make it work when it doesn't fit | It suggests only what would fit: waiting until a date, taking it from savings, or a lower amount. It also offers to try it without the monthly investment, which can be paused at any time (Stage 3), or without a subscription. One tap shows the new answer. A loan is never suggested |
| SEE-4 | Decide what "tight" means | It starts at less than €500.00 in the main account. They can change the amount |
| SEE-5 | Look at several changes together | Up to five at once, with one answer for all of them |
| SEE-6 | Correct a change | They can change the amount, name, kind, date and length, or remove it. Dates go up to 11 months ahead |
| SEE-7 | See what less income means | "I work 4 days a week" is worked out from the salary: €2,352.00 a month. If money would run short, it also opens "When money is tight" |
| SEE-8 | See the months ahead | Two bars for each of six paydays, as it is and with the change, or the same numbers as a table |
| SEE-9 | Keep an idea | It is saved under "Your ideas". The answer is worked out again each time, so it follows their money |
| SEE-10 | Go ahead | One tap opens the next step: a pot with the goal filled in, setting up a bill, the direct debit to stop, or a budget |

**The answers**

| Answer | When it appears |
| --- | --- |
| Yes, this fits | The main account stays above the "tight" amount for the next 12 months, and money is left over each month |
| Yes. This leaves you more | Every change means spending less or earning more |
| Yes, your savings can pay for this | The amount comes from savings, so the main account doesn't change |
| You can, but April will be tight | The account goes below the "tight" amount, but not below zero. It names the month. Example: a bike for €2,000.00, which leaves €316.68 |
| It fits, with nothing left to save | More goes out than comes in, but the money lasts more than five years |
| It fits now, but not for long | More goes out than comes in. It says after how many months or years the account would be empty |
| Not yet. You would be short in March | The account goes below zero within 12 months. It gives the date and the amount |
| Not yet. Money is already short | The account would go below zero even without the change |

**Rules**

- It looks at the main account for the next 12 months: income, bills, planned payments, and an average for everything else. Savings and pots aren't counted.
- It guesses nothing about future prices, interest or income, and says that it is an estimate.
- "How we work this out" is on the same page as the answer.
- The investment plan, the credit card bill, loans and insurance count too, from the stage that adds them.

| Code | Situation | What the app does |
| --- | --- | --- |
| SEE-E1 | A new customer has no history | It asks for a typical month, what comes in and what goes out, and says that the answer uses their own estimate |
| SEE-E2 | There is no regular income | It says so and asks what usually comes in. "Nothing regular comes in" is also an answer |
| SEE-E3 | There is no amount, or the sentence isn't understood | It repeats what they typed and asks how much it would be. An empty, zero or negative amount gets a message under the field |
| SEE-E4 | All income would stop | It shows the month when money runs short and who can help for free |
| SEE-E5 | Amounts are hidden, or Street mode is on | The answer appears without amounts. In Street mode, savings are never mentioned |
| SEE-E6 | They go back | From a correction, Back returns to the answer. From the answer, it returns to the start or to the page they came from |
| SEE-E7 | The amount is very large, or they add a sixth change | A very large amount gets a normal answer. For a sixth change, it says that five fit at once |

## Explain this letter (LETT)

**What it is for:** understanding a contract, a bill or an official letter before signing or paying, in words anyone can follow.

**How to get there:** "Before you say yes" on Home and in My account, search, the assistant, and "Explain a bill or a contract" in Payments. The five sample letters are on page 3. The camera is never used, nothing is scanned, and the explanations are written in advance.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| LETT-1 | Understand a letter quickly | They choose a sample. "In short" says it in one or two sentences, then what it costs and what to watch out for. "Read the explanation aloud" uses the browser's own voice if available, and the same button stops it |
| LETT-2 | Check that the explanation is right | Every point has "See the original words", which opens the exact clause it comes from |
| LETT-3 | Remember the dates | Important dates are listed. "Remind me" sets a reminder for that day and one week before |
| LETT-4 | Ask about the letter | Three prepared questions for each letter, such as "Can they raise the price?", with the answer and its clause |
| LETT-5 | Know if they can afford it | "See what it does to your money" opens SEE with the costs filled in. For the new flat, Nina's half is €110.00 more a month and €1,450.00 of deposit, which leaves her €9.10 a month |
| LETT-6 | Pay a bill from its letter | The name, IBAN, amount and reference are filled in. The normal checks follow |
| LETT-7 | Prepare before signing | Questions to ask, which can be sent by email, SMS or WhatsApp, what the letter doesn't say, difficult words, and the whole letter |
| LETT-8 | Keep or delete a letter | A kept letter stays under "Your letters" with its reminders. One tap deletes it |

**Rules**

- Every explanation says that the letter itself is what counts, that this isn't legal advice, and that consumer and tenant organisations can help, many for free. For a scam, it says to ask someone they trust before paying anything.
- It never says whether to sign. It shows the costs, the dates and the risks.
- Only the customer can see their letters.

| Code | Situation | What the app does |
| --- | --- | --- |
| LETT-E1 | The photo can't be read, or it isn't a letter | It says which of the two, how to take a better photo, and offers another try |
| LETT-E2 | A page is missing | It says which page and what it can't tell without it, and leaves out those points. "Add the missing page" completes the explanation |
| LETT-E3 | The letter is in another language | The explanation is in English and the original words stay in French, so they can be compared |
| LETT-E4 | The letter is a scam | "Don't pay this" comes first, with the signs that show it and a button to report it. Paying and keeping aren't offered |
| LETT-E5 | A new customer has nothing to compare with | It uses the full amounts, compares nothing and halves nothing |

---

# 6. Stage 3: Investments

This stage takes someone from "I've never invested" to a decision they understand, without a human adviser. It has the strictest wording rules, because mistakes here cost people money.

All funds, companies, prices and results are invented. Nothing here is financial advice, and the app says so. Prices and results are on page 3.

**Where it is:** inside Grow. For someone who invests, the tab is titled "Saved and invested". It shows one total, €27,958.00 for Nina, and a large Investments card. Home has an Investments tile. Someone who doesn't invest yet sees a line in Grow: "Learn, practise, or start small".

## Rules for this whole stage

- Explain before selling. Every product page starts with what it is, what can go wrong, what it costs and how long to keep it.
- Losses are shown in euros and in the same size as gains.
- No urgency, rankings of "top winners", confetti, or alerts that encourage trading.
- Past results are never presented as a promise.
- No recommendation without a completed profile. Without one, the customer can still explore, and buy on their own if they pass the knowledge check the product needs (see INVE).
- "Do nothing" and "save instead" are always acceptable answers, and sometimes the recommended ones.
- The app says clearly that no person reviews the recommendation, and what information it is based on.

## Investor profile (INVP)

**What it is for:** finding out how much risk makes sense for this person. It happens as a conversation in the assistant, and takes about 4 minutes.

**How to get there:** a line in Grow under the investments card, "Take the investor test", which becomes "Your investor profile: Balanced" after the test. My account has "Your investor profile" too. In Investments, its card is above the growth chart until there is a profile. The assistant offers it as well (ASK-7 and ASK-8).

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INVP-1 | Understand why it's needed | One screen: what is asked, how long it takes, how answers are used, and that honest answers matter most |
| INVP-2 | Answer in the chat | One question at a time with buttons. Typing isn't needed. A bar shows "Question 3 of 10" |
| INVP-3 | Understand a question | "What does this mean?" explains it without suggesting an answer |
| INVP-4 | Change an answer | Any earlier answer can be edited. Later ones are kept unless they no longer fit |
| INVP-5 | Get a result they understand | The profile in one sentence, the three reasons behind it, and what it could mean in a bad year |
| INVP-6 | Disagree | They can review answers or choose a more careful profile. They can't choose a riskier one |
| INVP-7 | Pause | "Stop for now" keeps the answers for 30 days. They go on from the same question |
| INVP-8 | Update it | At any time. The app asks every 12 months, or after a change such as a new job |

### The ten questions

|  | Question | Answers and what they count for |
| --- | --- | --- |
| 1 | What is this money for? | Keep it safe (highest profile: Cautious) · Grow over time · A purchase · Later life (no limit for the last three) |
| 2 | When might you need it? | Under 2 years (don't invest) · 2 to 5 years (highest: Steady) · 5 to 10 years (highest: Growth) · Over 10 years (no limit) |
| 3 | A fund holds shares and their prices fall. What happens to your money? | It loses value (correct) · Nothing, it's guaranteed · The bank pays the difference · I'm not sure |
| 4 | Which usually carries less risk? | One company's shares · A fund with hundreds of companies (correct) · They're the same · I'm not sure |
| 5 | Which of these have you owned? | Savings only · Funds · Shares or bonds · Crypto or other. Several can be chosen |
| 6 | How steady is your income? | Steady, including a pension (3) · It varies (2) · No income now (1) |
| 7 | How much of your savings would you invest? | Less than a quarter (3) · A quarter to half (2) · More than half (1) |
| 8 | You invest €1,000. What is the lowest amount you could accept after a bad year? | €1,000, no loss at all (don't invest) · €950 (1) · €900 (2) · €800 (3) · €700 (4) · €600 (5) |
| 9 | Your investment drops 20% in a month. What do you do? | Sell everything (1) · Sell some (2) · Wait (4) · Buy more (5) |
| 10 | Do you want your money to support environmental or social goals? | No preference · Yes, at least a quarter · Yes, at least half |

Before question 1, the app shows the facts it already knows (income, regular costs, savings, debts) and asks "Is this right?". The customer can correct them.

### How the result is worked out

1. **Attitude to risk:** the average of questions 8 and 9, rounded down (1 to 5).
2. **Ability to take a loss:** the points from questions 6 and 7 added together, minus 1 (1 to 5). If debt payments are more than 30% of income, one more point is removed, to a minimum of 1.
3. **Limits:** the highest profile allowed by questions 1 and 2.
4. **The profile is the lowest of the three.** 1 is Cautious, 2 Steady, 3 Balanced, 4 Growth, 5 Adventurous.
5. Questions 3 to 5 don't change the profile. They decide which products need an explanation first.
6. Age is never used. Only the time available and the ability to take a loss count.

**Nina's expected answers:** grow over time, 5 to 10 years, both knowledge questions right, funds, steady income, a quarter to half, €800, wait, no preference. Attitude is 3 (the average of 3 and 4, rounded down), ability is 4, the limit is 4. **Result: Balanced.**

| Profile | In one sentence | Money market | Bonds | Shares | Emerging markets | Example bad year for €1,000 |
| --- | --- | --- | --- | --- | --- | --- |
| Cautious | You prefer small ups and downs | 40% | 45% | 15% | 0% | €960 |
| Steady | You accept a little movement for a bit more growth | 20% | 50% | 30% | 0% | €910 |
| Balanced | You accept ups and downs over several years | 10% | 40% | 50% | 0% | €820 |
| Growth | You can wait through difficult years | 0% | 25% | 65% | 10% | €740 |
| Adventurous | You accept large falls for possible higher growth | 0% | 10% | 75% | 15% | €680 |

Before the result is saved, the app checks it with the customer: "In a bad year, €1,000 could become €820. Is that all right?" Each time they say no, it offers the next more careful profile. If even Cautious is too much, it says that saving fits better.

| Code | Situation | What the app does |
| --- | --- | --- |
| INVP-E1 | The money is needed within 2 years | It recommends savings, explains why, and offers easy access or fixed savings |
| INVP-E2 | No loss is acceptable | The same. It says this is a perfectly good choice |
| INVP-E3 | Answers don't fit together, such as accepting €600 but selling everything after a drop | If questions 8 and 9 differ by 3 or more, it points this out neutrally and asks which is closer. The lower one is used if they aren't sure |
| INVP-E4 | Knowledge questions are wrong or "not sure" | It explains in three sentences and shows an example. It never says "wrong". The profile continues |
| INVP-E5 | The test is repeated until the result gets riskier | After the third time in 30 days, a 24-hour pause with an explanation |
| INVP-E6 | There isn't enough saved for emergencies | The profile is saved, but the recommendation is to build the safety money first |
| INVP-E7 | An expensive debt is costing interest, above 8% a year | It recommends repaying it first and shows the saving in euros |
| INVP-E8 | They refuse to share income or savings | It explains that it can't recommend anything. Exploring is still possible |
| INVP-E9 | They type a free answer | It suggests the closest button. If none fits, it repeats the choices |
| INVP-E10 | No product meets the sustainability preference | It says so, and asks whether to lower the preference or stop. It never ignores it silently |
| INVP-E11 | The new profile is more careful than current investments | It shows the difference and options. It never sells anything automatically |
| INVP-E12 | Someone else seems to be answering, or giving instructions | A reminder at the start: "If someone is telling you what to answer, stop here" |

## Recommendations (INVR)

**What it is for:** a clear suggestion, with the reasoning visible, based on spending, savings, debts and profile.

**The order of the checks.** The first one that applies decides what the app recommends.

1. A debt above 8% a year that is costing interest? Repay it first. A credit card bill paid in full every month doesn't count.
2. Less than 3 months of essential costs saved? Build safety money first.
3. Money needed within 2 years, or no loss acceptable? Save instead.
4. A debt between 4% and 8% a year? Show repaying and investing side by side.
5. Otherwise, suggest an amount and a mix that fits the profile.

**How the amounts are chosen**

- **Keep aside:** 6 months of essential costs.
- **One-off amount:** at most half of what is left in easy-access savings and safety money, rounded down to €100. Pots with another goal and fixed savings are never counted.
- **Monthly amount:** at most half of what is usually left over, rounded down to €10.

**Nina's example, which the build must reproduce exactly**

| Step | Amount |
| --- | --- |
| Essential costs a month: home €950.00, loan €180.90, groceries, transport, health and phone €520.00 | €1,650.90 |
| Kept aside, 6 months | €9,905.40 |
| Savings €12,400.00 plus safety money €6,200.00 | €18,600.00 |
| Above what is kept aside | €8,694.60 |
| **One-off amount suggested, at most** | **€4,300.00** |
| Usually left over each month | €119.10 |
| **Extra monthly amount suggested, at most** | **€50.00** |

Nina's loan costs 5.4% a year, so check 4 applies and she sees both options. From Stage 4, the loan also has its own page:

| Option | What it does |
| --- | --- |
| Repay €1,000.00 of the loan now | Saves €120.75 of interest for certain, and ends the loan 6 months earlier. No early repayment fee |
| Invest up to €4,300.00 | May grow more over 5 years or longer, but can also lose money |

"Repay part of your loan" opens from here. It accepts any amount below what is owed, from the main account, savings or a pot. The monthly payment stays the same, so the loan ends earlier. A rest under €5.00 is paid together with the last payment.

If she invests, her current mix is 67% shares and 33% bonds, which is riskier than Balanced. The suggestion corrects this with new money, without selling:

| Fund | Has now | Buy | After | Share |
| --- | --- | --- | --- | --- |
| Plainly Money Market | €0.00 | €750.80 | €750.80 | 10% |
| Plainly Euro Bonds | €1,058.00 | €1,945.20 | €3,003.20 | 40% |
| Plainly Global Shares | €2,150.00 | €1,604.00 | €3,754.00 | 50% |
| **Total** | **€3,208.00** | **€4,300.00** | **€7,508.00** | **100%** |

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INVR-1 | Get a recommendation | In the assistant or in Grow: the suggestion, why it fits, what could go wrong, and the cost. If they accept a higher monthly amount, the plan also takes the mix of their profile |
| INVR-2 | See the reasoning | "How we worked this out" shows the tables above in plain words |
| INVR-3 | Change the amount | They can lower or raise it. Above the suggestion, the app explains what they'd be giving up |
| INVR-4 | See what might happen | Three outcomes after 10 years for €4,300.00 plus €50.00 a month (€10,300.00 paid in): weak €9,600, middle €12,750, good €15,260. Marked "Examples, not a forecast" |
| INVR-5 | Keep it for later | They can save it, or get the written summary as a sample PDF. A saved suggestion shows its end date, 14 days later |
| INVR-6 | Say no | "No, thanks" is as visible as "Continue". It isn't suggested again for 90 days |

| Code | Situation | What the app does |
| --- | --- | --- |
| INVR-E1 | Nothing is left over each month | No monthly amount is suggested. It points to the budget instead |
| INVR-E2 | The one-off amount would be under €100.00 | It suggests starting monthly, or saving |
| INVR-E3 | Income varies a lot | It uses the average of the lowest three of the last six full months. "How we worked this out" shows it as "Income we used". If the customer typed their income, that number is used instead |
| INVR-E4 | There is under 3 months of history | It asks for income and costs instead of guessing |
| INVR-E5 | A large purchase is planned | The amount is left out if the customer mentions it in the check of facts |
| INVR-E6 | The profile is older than 12 months | It must be confirmed or updated first |
| INVR-E7 | The customer has money at other banks | It is included only if they agree |
| INVR-E8 | Situation changes after the recommendation, such as spending the savings | It expires after 14 days or when savings drop by 10%, and is worked out again |
| INVR-E9 | They already hold more risk than their profile allows and have no new money | It explains the difference and offers to rebalance, with tax and cost notes |

## Exploring products (INVE)

**What it is for:** learning what exists, at any level of knowledge.

| Product | In one sentence | Risk (1 to 7) | Cost a year | Knowledge needed |
| --- | --- | --- | --- | --- |
| Plainly Money Market | Very short loans to governments and large banks | 1 | 0.10% | None |
| Plainly Euro Bonds | Loans to European governments and companies | 2 | 0.15% | None |
| Plainly Global Shares | Small parts of about 1,500 companies worldwide | 4 | 0.20% | None |
| Plainly Global Shares Responsible | The same idea, leaving out sectors such as weapons and coal | 4 | 0.25% | None |
| Plainly Emerging Markets | Companies in faster-growing countries | 5 | 0.35% | Short check |
| Single shares: Norrvik Energy, Alba Foods, Kestrel Systems | Part of one company | 6 | None, €1.00 per order | Short check |
| Single bond: City of Aldenburg 2031, 3.1% | A loan to one city until 2031 | 3 | None, €1.00 per order | Short check |
| Bitcoin and Ether | Digital currencies with extreme price changes | 7 | None, 1% per order | Full check and warning |

Plainly also charges 0.25% a year for investing in funds. It is added to the fund's cost and shown in euros.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INVE-1 | Learn the basics | Eight short lessons of 2 minutes: what investing is, risk, funds, bonds, shares, costs, time, scams |
| INVE-2 | Compare products | Up to three side by side: risk, cost in euros, how long to keep, worst year |
| INVE-3 | Read a product page | The four questions first, then the chart, contents and documents |
| INVE-4 | Try with pretend money | A practice portfolio of €1,000.00, always marked "Practice" |
| INVE-5 | Find sustainable options | A filter with an explanation of what the label does and doesn't mean |
| INVE-6 | Follow a product | A simple list, with no alerts by default |

| Code | Situation | What the app does |
| --- | --- | --- |
| INVE-E1 | A product is above the customer's profile | It says so before the purchase and shows a closer match. They can continue if they pass the check |
| INVE-E2 | They fail the knowledge check, which has two questions, or four for crypto | It explains the answers. They can try again after 24 hours |
| INVE-E3 | A product has little history | The chart shows what exists and says it isn't enough to judge |
| INVE-E4 | The customer wants crypto | It is available with a full check, a "You could lose everything" warning and a limit of 5% of total savings and investments, which is €1,397.90 for Nina. It is never recommended |
| INVE-E5 | They ask "Which one will go up most?" | It answers that nobody knows and offers to compare risk and cost |

## Buying and selling (INVB)

**What it is for:** knowing exactly what is being bought, for how much, and when.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INVB-1 | Buy a fund | Amount from €1.00, cost in euros, document to read, review, level 2 |
| INVB-2 | Invest every month | Amount, day, mix. Can be paused or changed at any time without a fee |
| INVB-3 | Buy a share | By amount or number, including parts of a share. "Now" or "Only at this price or lower" |
| INVB-4 | Sell | All or part. It shows the estimated amount, gain or loss, possible tax, and the date the money arrives, 2 working days later |
| INVB-5 | Cancel an order | Possible until it is carried out |
| INVB-6 | Follow an order | Received, being carried out, done, with the final price |

| Code | Situation | What the app does |
| --- | --- | --- |
| INVB-E1 | The market is closed | The order waits until the next opening, with the date and a way to cancel |
| INVB-E2 | The final price differs from the estimate | It shows both. The amount spent is never more than what was approved |
| INVB-E3 | An order at a chosen price is never reached | It ends after 30 days with a message, on 17 April for an order made on the demo day. The money comes back, without a fee |
| INVB-E4 | Only part of an order is carried out | It shows both parts and what happens to the rest |
| INVB-E5 | Selling after a big drop | One calm screen: "Before you sell", with the loss in euros and the original plan. The Sell button stays available |
| INVB-E6 | Not enough money on the plan day | That month is skipped without a fee, and an alert is sent |
| INVB-E7 | They sell everything while a monthly plan is active | It asks whether to stop the plan too |
| INVB-E8 | Trading in a share is suspended | It explains why it can't be sold now, and will tell them when it can |
| INVB-E9 | They want to use safety money | It shows how many months of costs would be left |
| INVB-E10 | Someone told them to invest | The pause and check from SAFE-3 opens the first time a product is bought for €1,500.00 or more. Its last question asks if they were promised a sure gain. With one "yes" they can still go on after a warning. With two or more, the order stops until the next day |

## Following investments (INVM)

**What it is for:** understanding how things are going without worry or temptation.

**What the investments page shows:** the value and what was put in, four shortcuts (Invest, Sell, Growth, History), orders on their way, a small growth chart, what they own, their profile and suggestion, the monthly plan, lessons and practice, costs and documents.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INVM-1 | See how they're doing | "You put in €3,000.00. It's worth €3,208.00." The difference and percentage follow. No daily change by default |
| INVM-2 | See the mix | A chart with a table: €2,150.00 in shares (67%) and €1,058.00 in bonds (33%) |
| INVM-3 | Compare with their profile | "More risk than your Balanced profile", with what to do |
| INVM-4 | Rebalance | The purchases and sales needed, with cost and tax notes, then one confirmation. For Nina: sell €546.00 of Global Shares, then buy €225.20 of Euro Bonds and €320.80 of Money Market |
| INVM-5 | See costs | The year's total in euros, €13.91 for Nina, and what each fund costs |
| INVM-6 | Get documents | Yearly summary, tax document and order confirmations as sample PDFs |
| INVM-7 | Move investments from another bank | What is needed, how long it takes (usually 2 to 6 weeks), and what can't be moved |
| INVM-8 | See how their investments grow | "Growth" covers 3, 6 or 12 months, or all the time since the start. It shows how much they are up or down, the value next to what they put in, which months went up or down, the same figures as a table, and what changed. It says that the past doesn't show what comes next |
| INVM-9 | See the full history | "History" lists every purchase and sale by month, with filters for invested and sold |

| Code | Situation | What the app does |
| --- | --- | --- |
| INVM-E1 | Markets fall by 12% (from the situation panel) | Shares lose €258.00. The total is €2,950.00, which is €50.00 less than was put in. A calm note explains falls in general and doesn't tell them what to do |
| INVM-E2 | There are no investments yet | It offers the lessons or the profile, and says that saving first is fine |
| INVM-E3 | A price is missing or late | It shows the last price with its date |
| INVM-E4 | A company pays out part of its profit | It appears as money in, with the tax withheld. The example uses 30% |
| INVM-E5 | A fund closes or merges | An alert 30 days before, with the options and dates |
| INVM-E6 | A holding falls by 10% or more since the last summary | One message, on the same day, without urgency |
| INVM-E7 | The customer dies or loses capacity | The plan stops. The page for relatives explains the next steps |

---

# 7. Stage 4: Credit and insurance

This stage lets people borrow and protect themselves with the full cost visible. All rates, insurers and prices are invented.

**Where it is:** the credit card is in Cards, next to the other cards, and so are paying in parts and cashback. The overdraft is on the main account's page. Loans, mortgage and insurance share one page, "Loans and insurance", opened from Home and My account.

## Rules for this whole stage

- Every place that offers credit shows this sentence clearly: "Borrowing money costs money."
- The total to repay in euros is as visible as the monthly payment.
- The app never offers credit when someone is short of money for groceries or bills. It offers a plan first. Money is short when the main account is below zero, when it can't cover the bills before payday, or when a loan or card payment was missed.
- No pre-approved credit, no limit raised without a request, and no pre-ticked insurance.
- Every credit agreement can be cancelled within 14 days without giving a reason.
- An automatic decision always comes with the main reasons and a way to ask for a person to review it. The spec includes that review. The prototype simulates its answer.
- **What someone can afford:** all debt payments together stay under 35% of income, and the new payment must fit in what is usually left over each month. For a mortgage, the first estimate uses only the 35% limit. The application then checks what is left over without the rent it replaces. For a credit card, the minimum payment of 5% of the limit must fit in what is usually left. For paying in parts, the check starts with the third plan (PART-E3).

## Credit card (CRED)

**What it is for:** paying now and settling once a month, without surprises.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| CRED-1 | See where they stand | Used €642.80, available €2,357.20, limit €3,000.00. Bill closes on 25 March, paid on 10 April |
| CRED-2 | Apply for a card | Income and costs are already known and only need checking. The answer is immediate, with the reasons. For Nina, a new card could have a limit of €2,300.00 at most |
| CRED-3 | Choose how to pay the bill | In full (default, no interest), a chosen amount, or the minimum: 5% or €25.00, whichever is higher |
| CRED-4 | Pay early | Any amount, at any time. The available amount updates at once |
| CRED-5 | Understand a bill | Purchases, payments, interest and fees, each explained |
| CRED-6 | Change the limit | Lowering is immediate. Raising needs a check of what they can afford. If the answer is no, it offers the highest limit that fits |
| CRED-7 | Use the card controls | The same as CARD-1 to CARD-11 |

**What the choice of payment means.** For a €642.80 bill at 16.9% a year:

| Paying | Time to finish | Interest |
| --- | --- | --- |
| In full on 10 April | Done | €0.00 |
| €100.00 a month | 7 months | About €26 |
| Only the minimum (€32.14 the first month) | 30 months | About €134 |

| Code | Situation | What the app does |
| --- | --- | --- |
| CRED-E1 | The application is refused | Reasons in plain words, what could change them, a review by a person, and no new application for 30 days |
| CRED-E2 | The minimum is chosen for three months in a row | It shows the cost and offers a plan. The tone is helpful |
| CRED-E3 | There isn't enough money on the 10th | It tries again the next day, and alerts before each attempt. A late fee is never charged in the first 5 days |
| CRED-E4 | A purchase would go above the limit | It is declined, with the option to pay part of the bill now |
| CRED-E5 | A refund arrives after the bill is paid | The card shows money in their favour. They can move it to the main account |
| CRED-E6 | Cash is taken out with the credit card | A warning before: interest starts the same day |
| CRED-E7 | The bill includes a disputed purchase | That amount is set aside until the dispute ends |
| CRED-E8 | Income drops | The app offers a lower limit or a plan. It never lowers the limit without 60 days' notice unless there is a risk of fraud |
| CRED-E9 | They close the card with an amount still owed | It can't be used any more, and payments continue until zero |

## Paying in parts (PART)

**What it is for:** spreading one purchase, with the cost clear from the start.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| PART-1 | Spread a purchase | From a credit card purchase of €60.00 or more made in the last 30 days |
| PART-2 | Compare options | A table with the payment, the total and the extra cost |
| PART-3 | See everything still to pay | All plans together, by month |
| PART-4 | Finish early | Pay the rest at any time. The interest not yet due is removed |

| Example: €480.00 | Each month | Total | Extra cost |
| --- | --- | --- | --- |
| 3 parts | €160.00 | €480.00 | €0.00 |
| 6 parts, 12.9% a year | €83.04 | €498.24 | €18.24 |
| 12 parts, 12.9% a year | €42.85 | €514.20 | €34.20 |

| Code | Situation | What the app does |
| --- | --- | --- |
| PART-E1 | The purchase is refunded | The plan is cancelled and any payments made are returned |
| PART-E2 | Only part is refunded | The remaining payments get smaller, and the new amounts are shown |
| PART-E3 | Many plans at once | From the third active plan, it shows the monthly total first. Above what is affordable, it isn't available |
| PART-E4 | A payment is missed | An alert, a new date within 7 days without a fee, then the plan for payment difficulties |
| PART-E5 | The total doesn't divide evenly | The first payment includes the extra cents |

## Overdraft (OVER)

**What it is for:** a small safety net that has to be switched on.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| OVER-1 | Switch it on | Off by default. Up to €500.00 at 9.9% a year. Example: €100.00 for 10 days costs €0.27 |
| OVER-2 | Know when it's used | An alert the first time each month, with the cost per day |
| OVER-3 | Switch it off | Immediate if it isn't in use |

| Code | Situation | What the app does |
| --- | --- | --- |
| OVER-E1 | It is off and a payment is larger than the balance | The payment is declined without a fee |
| OVER-E2 | The account is below zero for 60 days | A suggestion to repay in 6 steps at 6.4% a year, which costs less |
| OVER-E3 | A payment made offline takes the account below zero without an overdraft | No fee for 7 days, and a clear explanation |
| OVER-E4 | They switch it off while in use | It sets an end date and shows how to get back to zero |

## Personal loans (LOAN)

**What it is for:** borrowing a set amount, knowing the end date and the total cost.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| LOAN-1 | Follow their loan | €4,749.24 left, 8 of 36 payments made, €180.90 a month, ends in July 2029 |
| LOAN-2 | See what a new loan would cost | Amount and length can be typed or adjusted with buttons. Monthly payment, total and yearly cost update at once |
| LOAN-3 | Apply | Purpose, check of known facts, answer, documents to read, sign, money arrives |
| LOAN-4 | Repay early | Part or all. €1,000.00 now saves €120.75 and ends the loan 6 months earlier |
| LOAN-5 | Change the payment day | Once a year, free of charge |
| LOAN-6 | Ask for a pause | Up to 2 months a year, with the extra cost shown |
| LOAN-7 | Change their mind | Within 14 days: return the money and pay only the interest for the days used |

**Example: €4,000.00 at 6.4% a year (6.6% with everything included)**

| Length | Each month | Extra cost | Can Nina afford it? |
| --- | --- | --- | --- |
| 24 months | €178.00 | €272.09 | No. She usually has €119.10 left |
| 36 months | €122.41 | €406.93 | No, by a few euros |
| 48 months | €94.68 | €544.34 | Yes |

The last payment is adjusted to the cent, so it differs a little from the others.

This example is deliberate. The app has to tell Nina that the cheaper loan doesn't fit her month, and that the longer one costs twice as much. It also suggests borrowing less or using her savings, which would cost far less.

| Code | Situation | What the app does |
| --- | --- | --- |
| LOAN-E1 | It isn't affordable | It says why, with the figures, and shows what would fit |
| LOAN-E2 | They have savings that could cover it | It compares both costs before the application |
| LOAN-E3 | A payment fails (from the situation panel) | An alert the same day, a second attempt after 5 days, no fee the first time, and "I need help paying" as the main option |
| LOAN-E4 | Payment difficulties | A plan: smaller payments, a pause or a new end date, with the cost of each. Links to free independent advice. No pressure |
| LOAN-E5 | Income can't be confirmed | It asks for one document and says when the answer will come |
| LOAN-E6 | The purpose is to pay another debt | It compares the total cost of both, including length |
| LOAN-E7 | The purpose is an investment | It is refused, with an explanation |
| LOAN-E8 | Someone else asked them to borrow | The pause and check from SAFE-3 opens |
| LOAN-E9 | They leave before signing | The offer stays valid for 14 days. One reminder only |
| LOAN-E10 | The last payment | It is adjusted to the cent, then a "Loan finished" document appears |

## Mortgage (MORT)

**What it is for:** finding out what home is affordable, and following an application step by step.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| MORT-1 | Know what they can borrow | Alone, with €180.90 already going to a loan, Nina could pay up to €848.10 a month: about €171,200 over 25 years at 3.4% |
| MORT-2 | Work out a specific home | Price €300,000, own money €60,000, loan €240,000 over 25 years at 3.4%: €1,188.66 a month and €116,598 of interest in total |
| MORT-3 | Compare fixed and variable rates | Side by side. If the rate rises by 2 points, the payment becomes €1,459.51 |
| MORT-4 | Apply with someone | Each person adds their own documents and sees only what is shared |
| MORT-5 | Get an agreement in principle | A sample document valid for 60 days, clearly marked as not final |
| MORT-6 | Follow the application | Documents, valuation, offer, thinking time, signature, money sent |
| MORT-7 | Learn the steps | A plain guide for first-time buyers, including costs besides the price |

| Code | Situation | What the app does |
| --- | --- | --- |
| MORT-E1 | The payment is too high for one income | It shows the gap and three options: more own money, longer, or with someone |
| MORT-E2 | The loan would end late in life | It asks about income at that time. It never refuses because of age alone |
| MORT-E3 | The home is valued below the price | It explains the effect on the amount and the options |
| MORT-E4 | A document is unreadable or out of date | It names the document and the problem, and keeps the rest |
| MORT-E5 | One applicant withdraws | The application pauses and is worked out again for one person |
| MORT-E6 | The rate offer ends before signing | An alert 10 days before, with the new rate if it applies |
| MORT-E7 | Income is self-employed or from abroad | A specific list of documents and a longer answer time |

## Insurance (INSU)

**What it is for:** cover that people understand before they need it.

| Insurance | Example price | Covers | Doesn't cover |
| --- | --- | --- | --- |
| Phone (Nina has it) | €6.90 a month | Breakage, theft | Loss without theft, scratches |
| Home | €11.50 a month | Fire, water, theft, damage to neighbours | Lack of maintenance |
| Travel | €9.80 a trip | Medical costs, cancellation, luggage | Trips started before buying |
| Life | €8.40 a month | A sum paid to chosen people | Undeclared health conditions |
| Car | €42.00 a month, price only. It can't be bought in the app | Damage to others, optional damage to own car | Undeclared drivers |

| Code | The customer wants to | What happens |
| --- | --- | --- |
| INSU-1 | See their cover | What is covered, what isn't, the excess (the part they pay), renewal date |
| INSU-2 | Find out what they need | Four questions about their situation. "You may not need this" is a possible answer |
| INSU-3 | Get a price | Changes to the cover change the price immediately |
| INSU-4 | Buy | A two-page summary first, then review and level 2. Cancel within 14 days |
| INSU-5 | Cancel or change | In the app, with the end date and any refund |
| INSU-6 | Show proof of cover | A sample document to share |

| Code | Situation | What the app does |
| --- | --- | --- |
| INSU-E1 | They already have similar cover, for example through a card | It says so before they buy |
| INSU-E2 | A health question is difficult or private | It explains why it's asked, who sees it, and that it can be answered later |
| INSU-E3 | Cover can't be offered | The reason, and where else to look |
| INSU-E4 | The price goes up at renewal | An alert 2 months before, with last year's price and one-tap cancellation |
| INSU-E5 | A payment is missed | Cover continues for 30 days, with alerts |
| INSU-E6 | The trip has already started | Travel insurance isn't available, and it explains why |
| INSU-E7 | People chosen for life insurance change | They can be updated at any time, with level 2 |

## Claims (CLAI)

**What it is for:** help on a bad day.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| CLAI-1 | Report what happened | "What happened?", when, photos, proof. It can be paused |
| CLAI-2 | Know what to expect | Which documents, how long, how much they pay themselves |
| CLAI-3 | Follow it | Received, being checked, decision, paid, with a date for each |
| CLAI-4 | Get urgent help | Emergency numbers first, before the form |

| Code | Situation | What the app does |
| --- | --- | --- |
| CLAI-E1 | There is no receipt | It accepts a card transaction, photo or box number instead, and finds the purchase in the history |
| CLAI-E2 | It isn't covered | The exact line of the contract, in plain words, and how to challenge it |
| CLAI-E3 | The amount is under the excess | It says so before the form is filled in |
| CLAI-E4 | It is reported late | It accepts it, asks why, and explains the possible effect |
| CLAI-E5 | It is accepted in part | The calculation line by line |
| CLAI-E6 | A stolen phone is the phone with the app | It can be reported from another device after confirming identity |

## Cashback (REWA)

**What it is for:** a small benefit without encouraging spending.

| Code | The customer wants to | What happens |
| --- | --- | --- |
| REWA-1 | See offers | Invented partner shops, with the percentage and end date. Switch on to use |
| REWA-2 | See what they've earned | Waiting, confirmed, paid |
| REWA-3 | Choose where it goes | Main account or a pot |
| REWA-4 | Turn it off | Offers disappear from the app, and spending is no longer used to choose them |

| Code | Situation | What the app does |
| --- | --- | --- |
| REWA-E1 | The purchase is returned | The cashback is cancelled, with a line explaining it |
| REWA-E2 | It doesn't appear after a purchase | It shows the usual delay (up to 5 days), then a way to report it |
| REWA-E3 | The offer ended before the purchase was final | The date of purchase counts |
| REWA-E4 | The budget for that category is nearly used, with less than 15% left | The offer isn't promoted. It is listed under "Not shown as offers", with the reason |

---

# 8. The assistant

The assistant, called **Ask Plainly**, replaces the human account manager. This page says how it behaves. The prepared answers are on page 9.

## What it does

1. Explains how to use the app.
2. Finds things and opens the right screen.
3. Answers questions about the customer's own money, using the demo data.
4. Explains banking and investment words.
5. Runs the investor profile test and gives the recommendation (Stage 3).
6. Helps in urgent moments, such as a lost card or a scam.

## Honest about what it is

It is not a real AI. Every answer is written in advance, and personal figures are filled in from the demo data. A very small language model inside the app only helps to choose which answer fits. It writes nothing. The app says that answers are prepared in three places:

- Under the title, always visible: "Prototype with prepared answers".
- In the first message: "Hi Nina, I can help you use Plainly, understand your money and learn about investing. In this prototype my answers are prepared in advance."
- When it has no answer:

> This is a prototype and isn't connected to a real AI, so I can't answer that one yet. Here are some questions I can answer.

Three suggested questions follow that message, chosen from the closest topic.

## What the screen shows

- The conversation, with the newest message at the bottom.
- Four suggested questions that change with the screen the customer came from. From Cards, for example: "Freeze my card", "Why was my payment declined?".
- A text field with a Send button, and "All questions", a browsable list by topic. Nobody has to type.
- "Get help another way" is always visible and opens HELP.

**An answer has up to four parts:** the answer in a few short sentences, a small card with figures if useful, one button that goes to the right place, and up to three related questions.

## How a typed question finds its answer

This runs in the visitor's browser and costs nothing.

1. **Tidy the text.** Ignore capitals, accents, punctuation and small words. Correct common typing errors.
2. **Check for urgent words first:** stolen, lost, scam, someone called, didn't make this payment, can't pay, and similar. These always win. If someone says they "found" lost money and asks for a fee, the warning about that second scam comes first (QA-188).
3. **Compare the question with every answer, in two ways.** A table says how much each word, and each pair of words, speaks for or against each answer. Words that mean the same count as equal: "block", "freeze", "lock", "stop" a card. A very small language model made for Plainly, about 1 MB with 12,000 words, compares the meaning, so wording that is in no example can still be understood. Both learned beforehand from more than 30,000 example questions, and they choose together. Written rules for common patterns, such as "what if I lose my card", help only when the result isn't clear.
4. **Pick out details** such as a shop, category, month, person or amount: "How much did I spend on groceries in February?"
5. **Decide:** a clear match is answered. If two or three are close, it asks "Did you mean one of these?". If nothing fits, it shows the honest message.

Each answer needs at least five other phrasings, including short ones ("iban?"), long ones, and ones with a typing error. The database on page 9 already has five or more for every answer. More are added when testing shows a gap. The example questions come from this database, from questions written for Plainly and from two free public collections (page 10).

**Measured on 31 December 2026.** The goal is 9 out of 10 (page 10). Questions about investing, credit and insurance asked in a roundabout way are still below it. So are both public collections, by a smaller margin. Everything was measured after Stage 4 was added.

| Test questions | Right answer at once | At once or among the choices |
| --- | --- | --- |
| 98 everyday questions, written after the matching was first finished | 96% | 98% |
| 2,240 customer service questions from a public collection, kept apart from the learning | 88% | 94% |
| 1,170 short everyday requests from a second public collection, such as greetings and bill dates, also kept apart | 85% | 89% |
| 50 questions on "Before you say yes" (SEE and LETT), written before the changes they measure | 94% | 96% |
| 116 questions on investing (Stage 3), one for each answer, in roundabout wording on purpose | 74% | 85% |
| 52 questions on credit and insurance (Stage 4), written before their first score | 77% | 85% |

After a miss in the first set, one word was removed from a rule. After a miss in the investing set, more examples were added for one answer. Apart from that, these questions were not used to improve the matching. All except the public ones were written for Plainly, so questions from real people are still the better test.

The honest message appeared for all 56 unrelated questions written with these sets, and for 94% of 3,545 from the second public collection. A question that uses an investing word in another sense, such as "How do I fund a school play?", can still be misunderstood.

## Use cases

| Code | The customer wants to | What happens |
| --- | --- | --- |
| ASK-1 | Ask by tapping | Suggested questions and the full list by topic |
| ASK-2 | Ask by typing | The matching steps above. The answer appears after a short, natural pause of under 1 second. This also works inside an embedded page that blocks forms |
| ASK-3 | Go straight to a screen | "Where is my IBAN?" gives the answer and a button to that exact place |
| ASK-4 | Ask about their money | The figure, the period it covers and a link to see the details. If balances are hidden, their own amounts are hidden here too, also in earlier answers |
| ASK-5 | Start an action | The assistant prepares it, for example a transfer to Tomas. "Move 50 from savings to the shared account" fills in both accounts and the amount. "Invest €100 in Global Shares" prepares the purchase. The customer reviews and confirms on the normal screen. It never moves money, buys or sells itself |
| ASK-6 | Learn a word or an idea | A short explanation, an example in euros, and "Explain it more simply" |
| ASK-7 | Take the investor profile test | See INVP. All ten questions appear in the conversation |
| ASK-8 | Get a recommendation | See INVR. If there is no profile, it offers the test first. "Which type of investment is best for me?" works the same way. Without a profile, it says that it depends on the person, offers the test and gives a guide: savings for money needed within 2 years, and a broad fund for money that can stay 5 years or more. With a profile, it gives the mix, for example Balanced: 10% money market, 40% bonds and 50% shares. It says the mix can lose money in a bad year, and leads to the suggestion |
| ASK-9 | Say if an answer helped | "Yes" or "No". "No" offers related questions and another way to get help |
| ASK-10 | Start again or delete the conversation | Both in the menu, with a short confirmation |
| ASK-11 | Listen or speak | "Read aloud" uses the browser's own voice if available, and the same button stops it. Speaking uses the phone keyboard's microphone |
| ASK-12 | Ask if they can afford something | "Can I afford a sofa for €900?" or "What if my rent goes up €250?" is worked out in the conversation, with the same answer as in SEE. A button shows it month by month |

## Rules

- It never asks for a passcode, PIN, card number or code. If one is typed, it is hidden at once with a reminder.
- It never says which investment will rise, and never recommends crypto or single shares.
- It gives no tax, legal or medical advice. It explains in general terms and suggests who to ask.
- It doesn't pretend to have feelings or to be a person.
- Answers have at most 60 words before "Tell me more".
- Figures always come from the current demo data. If the visitor has spent money, the answer changes too.
- Each stage only suggests questions about features that exist in the app at that moment. Answers don't mention later features either.

## Edge cases

| Code | Situation | What the assistant does |
| --- | --- | --- |
| ASK-E1 | Nothing matches | The honest message and three suggestions |
| ASK-E2 | Nothing matches twice in a row | The honest message, the topic list, and other ways to get help |
| ASK-E3 | Several answers are close, or the question is vague, such as "problem with card" | "Did you mean one of these?" with up to three choices and "None of these". If the question is clearly about investing, the choices are investing answers |
| ASK-E4 | Two questions in one message | It answers the first and offers the second as a button |
| ASK-E5 | Another language | "In this prototype I only understand English", in English, French, Spanish, Portuguese or German when it recognises the language |
| ASK-E6 | Only an emoji, a number, a greeting or "thanks" | A short, friendly reply and suggestions |
| ASK-E7 | An empty or very long message | Send is disabled when empty. Above 500 characters it asks for a shorter question |
| ASK-E8 | Rude language | It stays polite: "I'm sorry this is frustrating. Would you like another way to get help?" |
| ASK-E9 | Someone is on the phone asking for money or codes | It opens the scam help straight away: "Hang up now. Plainly is not calling you." |
| ASK-E10 | A stolen card or an unknown payment | The Freeze button comes first, the explanation after |
| ASK-E11 | Difficulty paying, or distress | A calm answer, options such as a pause, and free independent advice. No product is offered. "I can't pay my loan" explains what happens with a missed payment and opens "I need help paying" |
| ASK-E12 | Words suggesting self-harm | It says that it's only a prototype, that they deserve support now, and to contact local emergency services or 112 in Europe. No banking content is shown |
| ASK-E13 | A question about a feature from a later stage | While a stage was missing: "That isn't part of this version of the prototype yet", with what existed. Since Stage 4, every prepared answer has its feature |
| ASK-E14 | A question about data that isn't there, such as spending in 2024 | It gives the period available and offers the closest one |
| ASK-E15 | "Are you a real AI?", "Is this a real bank?" or "Who made this?" | A short, honest answer, with no link |
| ASK-E16 | They ask it to act: "Send €5,000 to Riverside Rentals" | It prepares the transfer. All normal checks and warnings apply |
| ASK-E17 | The profile test is interrupted by another question | It answers, then offers "Go back to question 4" |
| ASK-E18 | They leave and come back | The conversation is still there. After Reset it is empty |
| ASK-E19 | The internet drops | Answers still work, because they are stored in the app |
| ASK-E20 | A screen reader is on | New messages are read out once, in order, and focus stays in the text field |
| ASK-E21 | They ask for advice about someone else's money | It explains that it only knows Nina's demo account |

## Suggested questions by screen

| Coming from | First four suggestions |
| --- | --- |
| Home | Can I afford to buy something? · Can you explain a letter or a contract? · How much can I spend before payday? · What kind of investor am I? (from Stage 3) |
| Payments | How do I send money? · I sent money to the wrong person · What does "name doesn't match" mean? · How do I stop a direct debit? |
| Cards | Freeze my card · Why was my payment declined? · I don't recognise a payment · Change my limits |
| Grow, from Stage 2 | How much do my savings earn? · How do I create a pot? · Easy access or fixed savings? · What kind of investor am I? (from Stage 3) |
| Investments, from Stage 3 | How are my investments doing? · What kind of investor am I? · How much could I invest? · Can I lose money? |
| Products and lessons, from Stage 3 | What is a fund? · How do I choose a fund? · Which investment will go up most? · What does investing cost? |
| Investor profile and suggestion, from Stage 3 | What kind of investor am I? · What do the five profiles mean? · Why do you ask about my income and savings? · Saving or investing? |
| Credit card, paying in parts, overdraft and cashback, from Stage 4 | What is my credit card bill? · Can I pay a purchase in parts? · What if I only pay the minimum? · What is an overdraft? |
| Loans and insurance, from Stage 4 | How much could I borrow for a home? · Should I repay my loan early? · Can I afford a new loan? · What does my phone insurance cover? |

---

# 9. Prepared answers

These are all the answers the assistant can give: **302 questions**, in one database. Each row holds the question, other ways to ask it, the answer, its button and the stage in which it first appears. To change what the assistant says, change the row.

- **The number in the QA column is the code.** 14 means QA-14.
- **Figures are Nina's on the demo day.** Where "Nina's figures" is ticked, the app works them out from the current data, so they change when the visitor uses the prototype.
- **[category] and [shop]** in a question stand for any category or shop. The row shows an example.
- **Source** links to where a general banking or investing fact was checked. Rows without a link follow the rules of this spec or explain widely known ideas, and were not checked one by one against a source.
- Hello, Goodbye and similar replies are followed by suggested questions.

## What is covered

| Subject | Topics | Answers |
| --- | --- | --- |
| Investing | Investing basics, Investment products, Risk and returns, Costs and tax, How to invest, My investments, Investment scams | 116 |
| Everyday banking | Payments, Cards, Account and security, My money, Life changes, Documents, Banking words | 105 |
| Saving, travel and currencies | Saving, Travel and currencies | 27 |
| Credit and insurance | Credit, Insurance | 24 |
| Help and the prototype | Urgent help, Using the app, About the prototype, Small talk | 30 |
| **Total** |  | **302** |

## What it leaves out on purpose

- Which investment to buy, and any forecast of prices.
- Tax and legal advice. The answer explains the idea and says who to ask.
- Rules that differ in each country, such as tax rates.
- Real companies' products and prices.

Anything else gets the honest message on page 8.

## The glossary

"What does [word] mean?" returns the one-sentence definition from the glossary in HELP-5. Words needed from Stage 1: IBAN, direct debit, repeating payment, available balance, instant transfer, reference, contactless, dispute, overdraft, statement. Each later stage adds its own words. Where a word also has a row in the database, the row's answer is used.

## All questions and answers

### Urgent help

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | I lost my card | Freeze it now. You can unfreeze it if you find it. If it was stolen, block it and I'll help you replace it. | card stolen; can't find my card; my wallet was stolen; lost my wallet; missing card | Freeze card | 1 |  |  |
| 8 | I don't recognise a payment | Shops sometimes use a different name, so check the details first. If it wasn't you, report it: the money is returned by the end of the next working day. | I didn't make this payment; fraud on my card; unknown transaction; strange charge; someone used my card; money disappeared from my account | See recent payments | 1 |  | [Link](https://www.dlapiper.com/en/insights/publications/2026/10/the-duty-to-immediately-refund-unauthorised-payment-transactions) |
| 9 | Someone called me from Plainly | We are not calling you now. Hang up. Plainly never asks for your passcode, or asks you to move money to keep it safe. | bank called me; is this call real; caller asked for my code; someone from the bank is on the phone; suspicious call | Get help now | 1 |  |  |
| 10 | I think I've been scammed | I'm sorry this happened. Act now: stop outgoing payments, then report it. The sooner you do, the better the chance of getting money back. | I paid a scammer; fake seller; I was tricked; I got scammed; fraud help | Something's wrong | 1 |  |  |
| 11 | I sent money to the wrong person | If it hasn't gone yet, you can cancel it. If it has, we can ask the other bank to return it. This isn't guaranteed and can take 10 working days. | wrong iban; sent to wrong account; transfer mistake; get my transfer back; recall a payment | Choose the payment | 1 |  |  |
| 12 | My phone was stolen | Sign in on another device and sign out the lost phone. Payments still need your passcode or face. | lost my phone; someone has my phone; phone missing; block the app; sign out my old phone | See my devices | 1 |  |  |
| 13 | I can't pay my bills | That's a stressful place to be. Let's look at what's due and what can wait. Free, independent debt advisers can also help. | no money left; I'm struggling; money problems; can't make ends meet; I'm in debt | See what's due | 1 |  |  |

### Payments

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 15 | How do I send money? | Go to Payments, then Send. Choose the person, the amount, check the details and confirm. | make a transfer; pay someone; transfer money; send money to a friend; how to pay by iban | Send money | 1 |  |  |
| 16 | How long does a transfer take? | In euros, usually under 10 seconds, day or night. Some banks can only receive standard transfers, which take 1 working day. There's no fee for either. | when will my transfer arrive; is it instant; transfer time; how fast is a transfer; how many days |  | 1 |  |  |
| 17 | How do I send money with a phone number? | Choose a contact in Send. If they're registered for phone payments, you don't need their IBAN. | pay by phone number; send to a contact; pay without iban; phone payment; send money by mobile | Send money | 1 |  |  |
| 18 | What does "name doesn't match" mean? | The name you typed isn't the name on that account. It could be a typing error or a scam. Check with the person, using a number you already know. | name check; close match; the name is different; name warning; verification of payee |  | 1 |  |  |
| 19 | How do I set up a repeating payment? | In Send, choose Repeating at the date step. You'll see the next three dates before you confirm. | standing order; pay rent every month; automatic transfer; recurring payment; monthly transfer | Set one up | 1 |  |  |
| 20 | How do I ask for money? | Use Request for one person, or open a purchase and choose Split. | request money; split a bill; someone owes me; get paid back; share a dinner cost | Request money | 1 |  |  |
| 25 | How do I stop a direct debit? | You can stop a company from taking money. This doesn't cancel your contract, so tell the company too. | cancel subscription; block a company; stop a company taking money; cancel direct debit; stop automatic payment | See direct debits | 1 |  |  |
| 26 | Can I get a direct debit back? | Yes. Within 8 weeks, no reason is needed. If you never agreed to it, you have 13 months. | refund direct debit; wrong amount taken; company took too much; reverse a direct debit; dispute a direct debit | Choose a payment | 1 |  | [Link](https://gocardless.com/guides/sepa/protection) |
| 189 | My transfer hasn't arrived | Open the transfer to see its status. If it says "Arrived", ask the person to check the right account. If it's still on its way after the date shown, report it there. | where is my money; transfer missing; payment not received; transfer delayed; they didn't get my money | See my transfers | 1 |  |  |
| 190 | How do I cancel a transfer? | You can cancel a future payment until 23:59 the day before. An instant transfer can't be cancelled, but you can ask for it back. | stop a payment; undo a transfer; cancel a scheduled payment; take back a transfer; delete a planned payment | See planned payments | 1 |  |  |
| 191 | Can I send money at the weekend? | Yes. Instant transfers work day and night, every day. Standard transfers only move on working days. | transfer on sunday; bank holiday transfer; send at night; weekend payment; does it work on holidays | Send money | 1 |  |  |
| 192 | What is the difference between IBAN and BIC? | The IBAN identifies one account. The BIC identifies the bank. For euro payments in Europe, the IBAN is usually enough. | bic; swift code; iban or bic; what is a bic; bank identifier code | See my account details | 1 |  |  |
| 193 | What is SEPA? | A European system that makes euro payments between member countries work like payments at home. It includes the whole European Union and several other countries. | sepa transfer; euro area payments; sepa countries; sepa meaning; pay another european country in euros |  | 1 |  |  |
| 194 | Does it cost more to send euros to another EU country? | No. In the European Union, a bank must charge the same as for a similar payment at home. At Plainly there's no fee. | cross border euro transfer; fee to send to germany; european transfer cost; send euros abroad; same price transfer | Send money | 1 |  | [Link](https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm) |
| 195 | What does "On its way" mean? | The shop has reserved the amount but hasn't taken the final payment yet. We already count it as spent. It can take a few days. | pending payment; payment not completed; amount reserved; pending or completed; why is it pending |  | 1 |  |  |
| 196 | How do I prove that I paid? | Open the payment and choose Share confirmation. It shows the amount, date and person. | proof of payment; payment confirmation; receipt for a transfer; send confirmation; payment certificate | Choose a payment | 1 |  |  |
| 197 | How do I pay a bill? | In Payments, choose Pay a bill. Scan the QR code or type the details. Check that the IBAN is the company's usual one. | pay an invoice; scan qr code; pay by qr; bill payment; pay with reference | Pay a bill | 1 |  |  |
| 198 | What is a payment reference? | A number or text that tells the company which bill you're paying. Copy it exactly from the bill, or your payment may not be recognised. | reference number; communication on a transfer; invoice reference; what do I write in the message; structured message |  | 1 |  |  |
| 199 | What is a direct debit? | A permission you give a company to take money from your account, for example for electricity. You can see all permissions, block one or set a maximum. | direct debit meaning; sepa mandate; automatic withdrawal; company takes money; how does direct debit work | See direct debits | 1 |  |  |
| 200 | Direct debit or repeating payment? | With a direct debit, the company takes the money and the amount can change. With a repeating payment, you send a fixed amount yourself. | difference between direct debit and standing order; which one to use; automatic payment types; mandate or repeating payment; who controls the payment |  | 1 |  |  |
| 201 | What if I don't have enough money for a direct debit? | We alert you the evening before. If the payment still fails, Plainly charges no fee, but the company may. You can pay the bill yourself as soon as you have the money. | insufficient funds; bill refused; direct debit failed; payment bounced; missed bill | See what's due | 1 |  |  |
| 202 | How do I receive money? | Share your IBAN, or send a payment link or QR code. It's safe to share your IBAN with people you know. Never share your passcode or PIN. | get paid; receive a transfer; someone wants to pay me; share my iban; payment link | Copy or share | 1 |  |  |
| 203 | How do I get my salary paid here? | Give your employer your IBAN. You can also download a proof of account, which many employers ask for. | change my salary account; give my employer my iban; move my wage; salary to plainly; new bank details for work | Get proof of account | 1 |  |  |
| 204 | Can I deposit cash or cheques? | No. Plainly has no branches and doesn't accept cash or cheques. You can add money by transfer or by card. | cash deposit; pay in a cheque; put money in; bank branch; cheque book | Add money | 1 |  |  |
| 205 | How do I add money to my account? | Choose Add money on Home. Use a transfer from another bank, or a card. | top up; pay money in; first deposit; add funds; transfer from another bank | Add money | 1 |  |  |
| 206 | How do I save someone I pay often? | After a payment, choose Save. You can also mark someone as trusted, which makes small payments quicker. You'll need to confirm it's you. | add a contact; saved people; add beneficiary; favourite contact; trusted person to pay | See saved people | 1 |  |  |
| 207 | Someone I don't know is asking me for money | You don't have to pay. Decline the request, then block and report the person if it looks suspicious. | payment request from a stranger; unknown request; suspicious request; decline a request; block someone | See requests | 1 |  |  |
| 208 | Why is my payment being held for checks? | Something looked like a common scam, such as a new person or an unusual amount. The pause gives you time to check. Nothing has left your account. | payment paused; why do I have to wait; security check on transfer; 30 minute wait; transfer blocked | What to check | 1 |  |  |
| 295 | How do I split costs with a group? | Create a group in Request. Add each expense, and I show the fewest payments needed to settle. | group expenses; holiday costs with friends; share expenses; who owes what; settle up | Create a group | 1 |  |  |
| 296 | How do I set up a bill? | In Payments, choose Set up a bill. The company can take the money each time, or you send the same amount regularly. You can also pay a single bill. | add a bill; set up a direct debit; let a company take money; pay a company automatically; where do I set up my bills | Set up a bill | 1 |  |  |
| 298 | How do I move money between my accounts? | In Payments, choose Move money. Pick the account the money comes from, the one it goes to, and the amount. It moves at once, with no fee. | transfer between my own accounts; move money to savings; take money out of savings; internal transfer; checking to savings | Move money | 1 |  |  |

### Cards

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 21 | How do I freeze my card? | Open Cards and tap Freeze. It works at once and you can undo it. | block card; lock card; pause my card; stop my card; turn off card | Freeze card | 1 |  |  |
| 22 | Why was my payment declined? | The usual reasons are a frozen card, a limit, a blocked region or not enough money. The alert says which one, and how to fix it. | card not working; payment refused; card rejected; my card was declined; why can't I pay | See card settings | 1 |  |  |
| 24 | Where can I see my PIN? | In Cards, choose your card, then PIN. You'll need to confirm it's you. | forgot pin; show my pin; what is my pin; card code; change my pin | See PIN | 1 |  |  |
| 209 | What is the limit for contactless? | €50.00 per payment without a PIN. After several payments, the machine asks for your PIN to check it's you. | contactless maximum; tap to pay limit; why does it ask for my pin; contactless pin; pay without pin | Card settings | 1 |  |  |
| 210 | Is contactless safe? | Yes, in general. The card must be very close to the machine and the amount is limited. You can switch contactless off at any time. | can someone steal with contactless; tap to pay security; card scanned in my pocket; switch off contactless; contactless fraud | Card settings | 1 |  |  |
| 211 | Why did a hotel or petrol station block money on my card? | They reserve an amount to be sure you can pay. It isn't a final payment. They must tell you the amount first, and it's released once the final payment is made. | hotel hold; deposit on card; car rental hold; amount held on my card; fuel station charge | See the payment | 1 |  | [Link](https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm) |
| 212 | When will I get my refund? | After the shop sends it, a refund usually takes a few working days. It goes back to the same card and appears next to your purchase. | refund not arrived; waiting for a refund; shop refund; money back from a store; return refund time | See payments | 1 |  |  |
| 213 | The shop won't refund me. What can I do? | Contact the shop first and keep the proof. If that doesn't work, open the purchase and choose Report a problem. We'll guide you through a dispute. | dispute a purchase; chargeback; item never arrived; wrong product; seller doesn't answer | Choose a purchase | 1 |  |  |
| 214 | My PIN is blocked | After three wrong tries, the PIN is locked. You can unlock it in the app, after confirming it's you. | wrong pin three times; unlock pin; card pin locked; entered the wrong pin; pin doesn't work | Unlock PIN | 1 |  |  |
| 215 | What is a virtual card? | A card that exists only in the app. It has its own number, so you can shop online without using your main card. | online card; digital card; card for internet shopping; card without plastic; virtual card number | See my cards | 1 |  |  |
| 216 | What is a one-time card? | A virtual card that stops working after one purchase or 24 hours. It's useful for shops you don't know. Don't use it for subscriptions. | temporary card; disposable card; single use card; card for a free trial; safe online shopping | Create one | 1 |  |  |
| 217 | How do I pay with my phone? | Open your card and choose Add to phone wallet. In this prototype, the steps are simulated. | add card to phone; mobile wallet; pay with my watch; tap with phone; digital wallet | See my cards | 1 |  |  |
| 218 | What is the difference between debit and credit? | With debit, the money leaves your account now. With credit, you pay later and may pay interest if you don't pay the full bill. | debit or credit card; what is a debit card; which card should I use; credit card meaning; pay later card |  | 1 |  |  |
| 219 | Does it cost anything to take out cash? | You have 5 free withdrawals a month, then each costs €1.00. Some machines add their own fee, and they must show it first. | atm fee; cash withdrawal; cash machine; withdraw money; how many free withdrawals | See the price list | 1 |  |  |
| 220 | The cash machine kept my card or gave me no money | Freeze your card first if the machine kept it. If the money is missing, open the withdrawal and report it. We'll show you the refund date. | atm swallowed my card; atm didn't give cash; cash machine problem; wrong amount from atm; card stuck in machine | Freeze card | 1 |  |  |
| 221 | Can a shop charge extra for paying by card? | Not for normal consumer debit and credit cards in the European Union. Some company cards and a few card brands are exceptions. | card surcharge; card fee in shop; extra charge for card; minimum amount for card; paying by card costs more |  | 1 |  | [Link](https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm) |
| 222 | My card hasn't arrived | Check the expected date in Cards. If it's 5 working days late, we replace it free of charge. You can use your virtual card now. | where is my card; card delivery; new card late; track my card; waiting for my card | Track my card | 1 |  |  |
| 223 | My card is about to expire | We send a new one 30 days before the date. Check that your address is right. Your PIN stays the same. | new card; expired card; card renewal; expiry date; replace old card | Check my address | 1 |  |  |
| 224 | My card is damaged | Order a free replacement by post, or an express one for €8.00. A virtual card is ready straight away. | broken card; chip doesn't work; card not reading; replace card; cracked card | Replace card | 1 |  |  |
| 225 | Can I block gambling payments? | Yes. Once it's on, removing the block takes 48 hours, to give you time to think. If gambling is worrying you, a free national helpline can help. | stop betting; gambling block; casino payments; betting problem; block a type of shop | Block gambling | 1 |  |  |

### My money

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 34 | How much money do I have? | You have €3,284.16 in your main account, and €1,146.50 in the account you share with Tomas. | balance; my total; what's my balance; how much is in my account; money in all my accounts | See accounts | 1 | Yes |  |
| 35 | How much can I spend before payday? | After four bills of €71.79 in total, you have €3,212.37 until payday, on Thursday 25 March. | what's left; safe to spend; money left this month; after my bills; how much is left after my bills | See the bills | 1 | Yes |  |
| 36 | When do I get paid? | Your next salary should arrive on Thursday 25 March, earlier than usual, because the 27th is a Saturday and Friday is a bank holiday. | salary; payday; when does my salary arrive; next pay; wage date |  | 1 | Yes |  |
| 37 | How much have I spent this month? | €677.00 from 1 to 18 March. This doesn't include home costs, savings or your loan. | spending in march; total spending; monthly expenses; what did I spend; my expenses | See spending | 1 | Yes |  |
| 38 | What did I spend most on? | Groceries, with €214.35. Then Shopping, €189.95, and Eating out, €126.80. | biggest category; where does my money go; top spending; what costs me most; largest expense | See spending | 1 | Yes |  |
| 39 | How much did I spend on [category]? | You've spent €214.35 on groceries this month, from a budget of €350.00. | groceries spending; how much on restaurants; transport costs; spent on shopping; food budget | See details | 1 | Yes |  |
| 40 | How much did I spend at [shop]? | Here is the total and the number of purchases for that shop. | spent at café merle; marché vert total; payments to a shop; how often do I buy there; purchases at novella | See payments | 1 | Yes |  |
| 41 | What bills are coming? | On Monday: phone insurance €6.90, Atelier Gym €34.90 and Lumo Mobile €19.00. On Tuesday: Tonal Music €10.99. | upcoming payments; what's due; next bills; future payments; bills this week | See calendar | 1 | Yes |  |
| 42 | What subscriptions do I have? | Your monthly payments include Atelier Gym, Lumo Mobile and Tonal Music. Tonal Music went up by €1.00 a month in January. | monthly subscriptions; list my subscriptions; what am I subscribed to; recurring charges; did a price go up | See subscriptions | 1 | Yes |  |
| 43 | How can I spend less? | You've used 95% of your Shopping budget. Your subscriptions are another place to look. I won't judge: you decide what matters. | save money; cut costs; reduce my spending; I spend too much; tips to save | See my budget | 1 | Yes |  |
| 44 | What is NVL RETAIL 0042? | It's Novella, a bookshop. Some shops use their company name for payments. If you haven't bought anything there, report it. | strange name; unknown shop; what is nvl; who is nvl retail; weird payment name | See payment | 1 | Yes |  |
| 256 | How do I set a budget? | In My account, open Budgets and categories and choose a category. I suggest an amount based on your last three months, and you decide. | budget; spending limit by category; plan my spending; monthly budget; control my expenses | Set a budget | 1 |  |  |
| 257 | How do I change a payment's category? | Open the payment and tap its category. You can change this one only, or every payment from that shop. | wrong category; recategorise; move to another category; this is not groceries; edit category | Choose a payment | 1 |  |  |
| 258 | What does "available balance" mean? | The money you can use now. Payments that are on their way are already taken off. | available or total balance; why is my balance different; real balance; available amount; two balances | See accounts | 1 |  |  |
| 297 | How do I create a category? | In My account, open Budgets and categories, then Create a category. You can give it a budget. You can rename or remove it later. | add a category; my own category; rename a category; remove a category; where do I set up categories | See my categories | 1 |  |  |
| 299 | Can I afford to buy something? | Type it in See it before you decide, for example "a sofa for €900". You see what would be left before each payday, and what to do if it doesn't fit. | can I afford this; is it a good time to buy; can I pay for a big purchase; should I buy it now or wait; will I have enough if I buy it | See it before you decide | 2 |  |  |
| 300 | What if my rent or my salary changes? | In See it before you decide, type the change. You see the next 12 months with and without it, and what would be left each month. Nothing moves. | what if my rent goes up; what if I work fewer hours; what if I lose my job; simulate a change; see my future balance | See it before you decide | 2 |  |  |

### Account and security

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 14 | Where is my IBAN? | Your main account IBAN is BE71 0961 2345 6769. You can always find it at the top of My account. | account number; iban; bank details; find my account information; share my account details | Copy or share | 1 | Yes |  |
| 23 | How do I change my limits? | Lowering a limit works at once. Raising one takes 4 hours, to protect you from scams. | increase limit; daily limit; raise my card limit; lower limit; maximum transfer | Change limits | 1 |  |  |
| 27 | Where are my statements? | In My account, choose Account details and documents. You can pick a month or a period. | download statement; proof of account; bank statement pdf; monthly statement; documents | See documents | 1 |  |  |
| 29 | How do I change my address? | In My account, choose Personal details. You'll need to confirm it's you. | moved house; new address; update my details; change my email; change personal details | Personal details | 1 |  |  |
| 31 | What are the fees? | The account, card and euro transfers have no fee. You pay for some extras, such as converting money (0.5%). | how much does it cost; monthly fee; price list; is it free; bank charges | See the price list | 1 |  |  |
| 33 | How do I close my account? | I'll show you what to settle first, such as moving your money and stopping payments. | leave plainly; delete account; cancel my account; close bank account; stop being a customer | Start | 1 |  |  |
| 226 | What do I need to open an account? | To be 18 or over, live in a country we serve, and have an identity document and a phone. It takes about 5 minutes. In this prototype, please use the example details. | open an account; become a customer; documents needed; requirements; join plainly | Try opening an account | 1 |  |  |
| 227 | Can a bank refuse to open an account? | Yes, but everyone living legally in the European Union has a right to a basic payment account. Ask the bank for it by name, or contact your national authority. | account refused; application rejected; right to a bank account; basic account; why was I refused |  | 1 |  | [Link](https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/access-bank-accounts_en?prefLang=el) |
| 228 | How do I change banks? | Open your new account first. Move your salary and direct debits, wait until nothing is due on the old account, then close it. | switch bank; move to plainly; transfer my account; leave my old bank; change my bank account | Start with my IBAN | 1 |  |  |
| 229 | I forgot my passcode | Choose "Forgot passcode" on the sign-in screen. You confirm your identity and pick a new one. We never ask for your old passcode. | reset passcode; can't sign in; locked out; forgotten password; wrong passcode | Reset passcode | 1 |  |  |
| 230 | I have a new phone | Install the app, sign in and confirm your identity. The old phone is signed out. For 24 hours, transfers to new people are limited to €500.00. | change phone; move the app to a new phone; new device; upgrade my phone; set up another phone | See my devices | 1 |  |  |
| 231 | How do I use my fingerprint or face to sign in? | In My account, open Security and switch it on. Your passcode still works as a backup. | face id; fingerprint; biometrics; sign in without passcode; touch id | Security settings | 1 |  |  |
| 232 | How do I change my passcode? | In My account, open Security, then Passcode. Choose 6 digits that nobody could guess, so not your birth date. | new passcode; change password; change my code; update passcode; passcode settings | Change passcode | 1 |  |  |
| 233 | How do I know if a message is really from Plainly? | We never ask for your passcode, PIN or full card number, and never send a link to sign in. If in doubt, don't tap anything. Open the app instead. | phishing; fake email; suspicious text message; fake sms; is this email real; is this message real | Report a message | 1 |  |  |
| 234 | I clicked on a suspicious link | Act now. Freeze your cards, change your passcode, and check your latest payments. If you see one you didn't make, report it. | I gave my details; entered my card on a fake site; phishing link; I shared my code; typed my password on a fake page | Something's wrong | 1 |  |  |
| 235 | Should I share my passcode with my family? | No, not even with people you trust. For shared costs, use a shared account. If someone needs to manage your money, ask for a legal power of attorney. | give my pin to someone; share password; let my partner use my app; my son helps me with banking; someone else uses my account |  | 1 |  |  |
| 236 | What is the trusted person? | Someone you choose, who gets an alert when you make a payment above an amount you set. They can't see your balance or stop payments. | someone to check my payments; trusted contact; help from family; protect my parent; second pair of eyes | Choose someone | 1 |  |  |
| 237 | What is street mode? | It lowers transfers to €200.00 a day and hides your savings. It helps if someone takes your phone in the street. | protect my phone outside; lower limits outside; safe mode; phone thief; hide savings | Turn on street mode | 1 |  |  |
| 238 | How do I choose my alerts? | In My account, open Alerts. You decide which ones you want. Security alerts always stay on. | notifications; too many notifications; turn off alerts; stop messages; alert settings | Alert settings | 1 |  |  |
| 239 | Why do you need my identity document? | The law requires banks to know who their customers are. It helps prevent fraud and crime. In this prototype, no document is ever taken. | why id; identity check; proof of identity; why do banks ask for id; anti money laundering |  | 1 |  |  |
| 240 | What do you do with my data? | A real bank must tell you what it keeps and why, and give you a copy if you ask. Here, everything stays in your browser. | personal data; gdpr; delete my data; data protection; download my data | Privacy and data | 1 |  |  |
| 241 | How long are complaints and documents kept? | You get an answer to a complaint within 15 working days, or 35 in exceptional cases. Your documents stay available for 10 years. | how long to answer a complaint; complaint deadline; how long do you keep statements; old documents; archive | See documents | 1 |  | [Link](https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm) |

### Life changes

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 242 | What happens to an account when someone dies? | I'm sorry for your loss. The bank protects the account and stops payments. You'll usually need the death certificate, and proof of who inherits. We explain each step. | my parent died; report a death; deceased customer; account after death; bereavement | See the steps | 1 |  |  |
| 243 | Can someone manage my account for me? | Yes, with a legal document such as a power of attorney. It says what the person may do. Never share your passcode instead. | power of attorney; help managing money; legal guardian; act for my mother; give access to someone | See what's needed | 1 |  |  |
| 244 | I'm separating from my partner | You can ask that every payment from the shared account needs both of you. Your personal accounts stay private. Closing the shared account needs both people. | divorce; break up; shared account after separation; split our money; separation | See the steps | 1 |  |  |
| 245 | I'm moving to another country | Update your address and tax country in Personal details. If we serve that country, your account stays open. If not, we tell you what changes and when. | move abroad; relocate; change country; live overseas; new country tax | Personal details | 1 |  |  |
| 246 | How do I change my name? | A legal name needs a document, such as a new identity card. You can change your preferred name yourself at any time. | new surname; married name; legal name change; change name after marriage; wrong name | Personal details | 1 |  |  |
| 247 | I lost my job | That can be a worrying time. Start with what's due this month and what can wait. If you have a loan, contact your lender early, before missing a payment. | unemployed; no salary; lost my income; redundancy; my income dropped | See what's due | 1 |  |  |
| 248 | Can my child have an account? | Yes, from 10 to 17, with a Young account. You set the limits and see how it's used. From 16, your child has more privacy. | account for my child; teenager card; pocket money; kids account; account for a 12 year old; open an account for my daughter | See Young account | 2 |  |  |

### Documents

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 301 | Can you explain a letter or a contract? | Yes. In Explain this letter, you see what it costs, what to watch out for and which dates matter, in plain words. Each point shows the original words. | I don't understand this contract; what does this letter mean; explain the small print; summarise my contract; help me read a bill | Explain this letter | 2 |  |  |
| 302 | Can I trust the explanation of my letter? | Each point shows the words it comes from, so you can check it. The letter itself is what counts, and this isn't legal advice. Before a big decision, ask a consumer or tenant organisation. | is the summary of my contract right; is this legal advice; what if the explanation is wrong; who can check my contract; can you make a mistake about my contract | Explain this letter | 2 |  |  |

### Using the app

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 28 | How do I make the text bigger? | You can change the text size, or switch on Simple view for larger buttons and a calmer Home. | can't read this; larger letters; simple view; font size; text too small | Display settings | 1 |  |  |
| 30 | How do I hide my balance? | Tap Hide next to your total. All amounts stay hidden until you show them again. | hide amounts; privacy on the bus; hide my money; blur balance; people can see my screen | Go to Home | 1 |  |  |
| 32 | How do I make a complaint? | Use the complaint form. You'll get a reference and an answer within 15 working days. | not happy; complain; bad service; file a complaint; I want to report a problem | Make a complaint | 1 |  |  |
| 95 | Where are my settings? | Tap My account, at the top left of any main tab. Your details, security, alerts and display settings are all there. | my account; my profile; account settings; preferences; where is my information | Open My account | 1 |  |  |
| 96 | How do I sign out? | Open My account and press Sign out, at the top. You find it at the end of the page too. | log out; log off; disconnect; exit the app; sign off | Open My account | 1 |  |  |
| 249 | What is Simple view? | A calmer version of the app with larger text and buttons. Home shows your balance, four main actions and your last three payments. Nothing is removed from the app. | easy mode; simpler app; bigger buttons; less information; app for seniors | Try Simple view | 1 |  |  |
| 250 | Can I use the app with a screen reader? | The app is designed to work with screen readers, larger text and a keyboard. If something doesn't work, please report it on the accessibility page. | accessibility; blind user; voiceover; talkback; low vision | Accessibility | 1 |  |  |
| 251 | I can't use the phone to call | You never have to call. You can write to us everywhere a phone number is shown. | deaf; hard of hearing; can't speak; contact in writing; no phone calls | Write to us | 1 |  |  |
| 252 | How do I talk to a person? | In a real bank, a person answers emergencies, complaints and credit reviews. This prototype has no staff, so I can show you the help pages. | human support; customer service; contact plainly; call the bank; speak to someone | Get help | 1 |  |  |
| 253 | Does the app work without internet? | You can see your last information and ask me questions. You need internet to send money or change something. | offline; no connection; no wifi; bad signal; app is offline |  | 1 |  |  |
| 254 | Can I change the language? | Not in this prototype. It's in English only. | french; spanish; language settings; speak another language; english only |  | 1 |  |  |
| 255 | How do I search for a payment? | Use Search at the top of Home. Try a shop, an amount or a word from your note. You can filter by date. | find a transaction; look for an old payment; search; filter payments; find a purchase | Search | 1 |  |  |
| 294 | Where is my cashback? | Open Cashback in Cards. It shows what's waiting, confirmed and paid. It can take up to 5 days to appear after a purchase. | cashback; rewards; money back offers; partner offers; my cashback is missing | See cashback | 4 |  |  |

### Banking words

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 288 | What does "statement" mean? | A list of everything that came in and went out of your account in a period, with the balance at the start and the end. | statement meaning; what is a bank statement; account summary; monthly summary; list of my transactions | See documents | 1 |  |  |
| 289 | What does IBAN mean? | International Bank Account Number. It's the full number of your account, and people use it to pay you. | iban meaning; what is an iban; define iban; international bank account number; explain iban | See my IBAN | 1 |  |  |
| 290 | What does "instant transfer" mean? | A transfer that arrives in seconds, at any time of any day. Because it's so fast, it can't be cancelled. | instant payment meaning; real time transfer; what is instant; fast transfer; immediate payment |  | 1 |  |  |
| 291 | What does "dispute" mean? | Asking your bank to check a card payment and try to get the money back, for example when an item never arrived. | dispute meaning; contest a payment; what is a chargeback; challenge a purchase; disagree with a charge |  | 1 |  |  |
| 292 | What does "fixed savings" mean? | Savings you agree not to touch until a set date. In return, you know the interest from the start. | term deposit meaning; fixed deposit; locked savings; what is a term account; fixed term | See savings | 2 |  |  |
| 293 | What does "creditworthiness" mean? | How likely you are to repay without difficulty. A bank looks at your income, costs and other debts before it lends. | affordability check; credit check; can I repay; solvency; why check my income |  | 4 |  |  |

### Saving

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 50 | How do I create a pot? | In Grow, choose Pots. Give it a name, and a goal if you like. | save for a trip; put money aside; savings goal; new pot; separate my money | Create a pot | 2 |  |  |
| 51 | When will I reach my Lisbon goal? | You have €840.00 of €1,500.00. Save €165.00 at the end of each month from March to June to be ready by 1 July. | lisbon trip; holiday pot; how much more for my trip; how far am I from my goal; am I on track | Set it up | 2 | Yes |  |
| 52 | How much do my savings earn? | Your €12,400.00 earns 2.00% a year, about €20.67 a month before tax. | interest on savings; my savings rate; what interest do I get; savings return; monthly interest | See savings | 2 | Yes |  |
| 53 | Easy access or fixed savings? | Easy access lets you take money out at any time. Fixed savings pay more, but the money stays until the end date. Keep what you might need in easy access. | which savings account; term deposit; fixed or flexible savings; best savings option; lock my money | Compare | 2 |  |  |
| 54 | Can I close my fixed savings early? | Yes, but you lose 90 days of interest. Today you'd keep €33.48 of interest, plus your full €5,000.00. | break my term deposit; need my fixed savings; withdraw early; penalty for early withdrawal; get my deposit back | See details | 2 | Yes |  |
| 55 | Is my money protected? | In the European Union, bank deposits are guaranteed up to €100,000 per person and per bank. Investments are not covered. Plainly itself is fictitious. | what if the bank fails; deposit guarantee; is my money safe; bank goes bankrupt; 100000 guarantee; is my money safe if the bank goes bust |  | 2 |  | [Link](https://www.garantiedesdepots.fr/en/node/22) |
| 56 | How does the shared account work? | You and Tomas can both see and use all of it. He can't see your personal accounts. | joint account; account with my partner; tomas account; couple account; shared bank account | See shared account | 2 | Yes |  |
| 259 | How much should I keep for emergencies? | A common guide is 3 to 6 months of essential costs. For you, 6 months is about €9,900. You have €18,600 in savings and your safety pot. | emergency fund; safety money; rainy day fund; how many months to save; how much should I have saved | See savings | 2 | Yes |  |
| 260 | Should I save or pay off debt first? | Keep a small amount for emergencies, then repay the most expensive debt first. Debt usually costs more than savings earn. | debt or savings; pay debt first; save while in debt; credit card debt or savings; what comes first |  | 2 |  |  |
| 261 | How is interest calculated? | We take your balance and the yearly rate, and pay it monthly. For example, €1,000 at 2.00% a year earns about €1.67 a month before tax. | interest calculation; when is interest paid; interest every month; daily interest; how do you work out interest | See savings | 2 |  |  |
| 262 | Can my savings rate change? | For easy access, yes. We tell you 2 months before it goes down. For fixed savings, the rate stays the same until the end date. | interest rate going down; variable rate; will the rate stay; rate drop; is the rate fixed | Compare | 2 |  |  |
| 263 | Do I pay tax on interest? | Often yes, but it depends on your country. We show amounts before tax, and give you a yearly document. Your tax office can confirm the rules. | tax on savings; interest before tax; withholding on interest; declare interest; net interest | See documents | 2 |  |  |
| 264 | Do pots earn interest? | No. Pots help you organise money. For money you won't need for a while, the savings account earns 2.00% a year. | interest on pots; pot rate; do my pots grow; earn money on a pot; pot or savings | See savings | 2 |  |  |
| 265 | How can I save without thinking about it? | You can save a fixed amount each month, a share of your salary, or round up card payments. Any of them can be paused. | automatic saving; round up; save every month; save part of my salary; saving tips | Set it up | 2 |  |  |
| 266 | What if I have more than €100,000? | The European guarantee covers €100,000 per person and per bank. Some people use more than one bank. After events such as selling a home, higher cover can apply for a few months. | over 100000; large savings; protect a big amount; several banks; sold my house |  | 2 |  | [Link](https://www.garantiedesdepots.fr/en/node/22) |
| 267 | Is a shared account covered by the guarantee? | Yes. Usually half counts for each person, and is added to that person's own money at the same bank, up to €100,000 each. | joint account guarantee; protected joint savings; couple deposit guarantee; two people guarantee; shared account protection |  | 2 |  | [Link](https://www.garantiedesdepots.fr/en/node/22) |

### Travel and currencies

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 45 | How do I send money abroad? | Choose the country, then the amount you pay or they receive. You see the rate, the fee and the arrival date first. | international transfer; send to another country; transfer overseas; send money to family abroad; foreign transfer | Send abroad | 2 |  |  |
| 46 | What does it cost to send pounds? | The fee is 0.5%. If you pay €200.00, the fee is €1.00 and they receive £169.15 at today's example rate. | exchange fee; cost to send money to the uk; international transfer fee; conversion fee; how much to send abroad | Try an amount | 2 | Yes |  |
| 47 | Can I use my card abroad? | Yes. There's no fee to pay by card. Choose the local currency if the shop asks. | travelling; holiday; card in another country; pay abroad; does my card work overseas | Prepare a trip | 2 |  |  |
| 48 | Should I pay in euros or local currency? | Choose the local currency. When a shop converts to euros for you, it usually costs more. | card machine asks for currency; pay in my currency; local currency or euros; dynamic conversion; which currency to choose |  | 2 |  |  |
| 49 | What is an exchange rate? | It's how much of one currency you get for another. Today's example: €1.00 buys £0.85. It changes over time. | what does rate mean; currency rate; how do rates work; euro to pound; why did the rate change |  | 2 | Yes |  |
| 268 | When is the best time to exchange money? | Nobody can predict it. If you know when you need the money, you can convert in parts, or set an alert for a rate you'd be happy with. | best rate; wait for a better rate; should I convert now; when to buy pounds; exchange rate forecast | Set a rate alert | 2 |  |  |
| 269 | How do I convert money? | Open Currencies, choose the two currencies and type the amount. You see the rate and the fee first. The fee is 0.5%, at least €0.50. | exchange currency; buy pounds; change euros to dollars; convert euros; currency exchange | Convert money | 2 |  |  |
| 270 | Should I take cash when I travel? | A little cash helps for small shops and tips. Use a cash machine of a bank, and choose the local currency. Avoid exchanging large amounts at airports. | travel cash; how much cash abroad; cash or card; money for a trip; pay in cash on holiday; get cash abroad | Prepare a trip | 2 |  |  |
| 271 | I lost my card abroad | Freeze it now. You can keep paying with a virtual card on your phone, and we'll send a new card to an address you choose. | card stolen on holiday; lost card overseas; no card while travelling; stolen wallet abroad; emergency abroad | Freeze card | 2 |  |  |
| 272 | Why does my transfer abroad take so long? | Different time zones, bank holidays or extra checks can slow it down. Open the transfer to see which step it's at. | international transfer delay; when will it arrive abroad; transfer stuck; swift delay; still not arrived overseas | Follow my transfer | 2 |  |  |
| 273 | Can I receive money from another country? | Yes. You have account details for pounds and dollars. The money arrives in that currency, and you decide when to convert it. | receive pounds; receive dollars; get paid from abroad; foreign salary; account details in dollars | See details | 2 |  |  |

### Investing basics

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 57 | What is investing? | You buy something that may grow in value, such as part of a company. It can also lose value. That's why it suits money you won't need for at least 5 years. | how does investing work; explain investing; investing for beginners; what does it mean to invest; investment meaning | 2-minute lesson | 3 |  |  |
| 72 | Saving or investing? | Save what you might need within 2 years or in an emergency. For 2 to 5 years, take little risk. Investing suits money you can leave for longer. | should I invest or save; difference between saving and investing; savings or funds; where to put my money; save or invest | Take the profile test | 3 |  |  |
| 97 | Why do people invest? | To give money a chance to grow faster than in savings over many years. The price for that chance is uncertainty: the value moves, and you can lose money. | reasons to invest; benefits of investing; is investing worth it; why not just save; why should I invest | 2-minute lesson | 3 |  |  |
| 98 | What is inflation? | Prices rising over time, so the same money buys less. If prices rise 2.5% a year, €1,000 buys in 10 years what about €780 buys today. | prices going up; cost of living; does my money lose value; inflation and savings; why is everything more expensive |  | 3 |  |  |
| 99 | How much money do I need to start? | You can buy a fund here from €1.00. Starting small is a good way to learn. What matters most is having money set aside for emergencies first. | minimum investment; can I invest 10 euros; start with little money; do I need to be rich; smallest amount; start with 50 euros | See funds | 3 |  |  |
| 100 | Am I ready to invest? | Check three things. Your expensive debts are paid, you have 3 to 6 months of essential costs saved, and you won't need this money for years. If one is missing, start there. | should I start investing; before I invest; first steps; is investing for me; checklist | Take the profile test | 3 |  |  |
| 101 | How long should I invest for? | For shares, think of at least 5 years, and longer is better. More time gives more chances to recover from a bad year. It's never a guarantee. | investment period; how many years; short or long term; time horizon; when can I take it out |  | 3 |  |  |
| 102 | Am I too old to invest? | Age alone doesn't decide. What counts is when you need the money and how much loss you can afford. The profile test asks about those, not your age. | investing at 60; investing at 70; investing when retired; senior investor; is it too late to start | Take the profile test | 3 |  |  |
| 103 | Am I too young to invest? | From 18, you can. Time is a big advantage, even with small amounts. Build some emergency savings first. | investing at 20; student investing; first job investing; young investor; should students invest | Open lessons | 3 |  |  |
| 104 | Is investing gambling? | It can be, if you bet on one thing and hope. Owning a small part of many companies for many years is different, but it still has risk. | is it like a casino; investing is a lottery; investing or betting; is the market a game; just luck |  | 3 |  |  |
| 105 | Do I need a financial adviser? | Not always. Plainly explains and suggests, but no person reviews it. For large sums, an inheritance or a complex situation, an independent, authorised adviser can be worth the cost. | human adviser; talk to an advisor; professional advice; can someone help me invest; do I need an expert |  | 3 |  |  |
| 106 | What should I invest in first? | I can't choose for you without knowing your situation. Many beginners start by looking at broad funds, because one purchase covers many companies. The profile test shows what level of risk fits you. | first investment; best investment for beginners; where do beginners start; what to buy first; easiest investment | Take the profile test | 3 |  |  |
| 107 | How can I learn about investing? | Start with eight short lessons of 2 minutes each. You can also practise with €1,000.00 of pretend money. | investing course; learn to invest; teach me; investment lessons; investing for dummies | Open lessons | 3 |  |  |
| 108 | Do I need to check my investments every day? | No. Looking every day can make normal ups and downs feel worse. Once or twice a year is enough for most long-term plans. | how often should I look; follow the market daily; check prices; monitor my portfolio; watch the news |  | 3 |  |  |
| 109 | What is the difference between trading and investing? | Trading means buying and selling often to profit from short moves. Most people find it hard and costly. Investing means holding for years. Plainly is built for investing. | day trading; become a trader; short term trading; trading or investing; buy and sell quickly |  | 3 |  |  |
| 110 | What is the stock market? | A place where people buy and sell parts of companies. Prices change with news, results and mood. It's closed at night, at weekends and on some holidays. | stock exchange; bourse; how does the market work; where are shares sold; what is wall street |  | 3 |  |  |
| 111 | What is an index? | A list that measures a group of investments, such as the largest companies in a region. When people say "the market went up", they usually mean an index. | market index; what does the market mean; stock index; index tracking; what is the msci |  | 3 |  |  |
| 112 | What is a portfolio? | All your investments together. Yours holds two funds: Plainly Global Shares and Plainly Euro Bonds. | investment portfolio; my mix; all my investments together; asset mix; what does portfolio mean | See investments | 3 | Yes |  |
| 113 | Should I pay my debts or invest? | If a debt costs more than 8% a year, I'd suggest repaying it first, because the saving is certain. Between 4% and 8%, I show both options side by side. | invest with a loan; debt or investing; pay off debt first; credit card debt and investing; loan versus funds | See my options | 3 |  |  |
| 114 | Should I borrow money to invest? | No. If the investment falls, you still owe the full loan. Plainly doesn't give loans for investing. | take a loan to invest; invest with credit; leverage; invest borrowed money; use my overdraft to invest |  | 3 |  |  |
| 115 | I want to buy a home in 3 years. Should I invest? | Probably not much of it. With 3 years, a bad moment in the market could delay your plans. Savings are the calmer choice for a deposit. | save for a house; investing a house deposit; down payment; money for an apartment; short term goal | See savings | 3 |  |  |
| 116 | Can I invest for my child? | Not in a child's name at Plainly. You can make a plan in your own name and decide later. Remember that legally the money stays yours. | invest for my kids; child savings plan; money for my daughter; fund for my son; investment for children |  | 3 |  |  |
| 117 | Should I invest for retirement? | It can help, because there is often a lot of time. Check your state and work pension first, since these may have tax benefits. Plainly doesn't offer a pension product. | pension; retirement plan; invest for old age; private pension; save for retirement |  | 3 |  |  |
| 118 | What mistakes do beginners make? | Common ones are investing money they need soon, buying what everyone talks about, putting everything in one place, selling in a panic, and ignoring costs. | common investing mistakes; errors to avoid; what not to do; investing traps; beginner errors |  | 3 |  |  |
| 119 | How do I split my money between savings and investing? | First keep money for emergencies and for plans in the next 2 years. Only then think about investing part of the rest. I can work out your figures. | how much to save and invest; savings ratio; how to divide my money; percentage to invest; budget for investing | See my figures | 3 |  |  |

### Investment products

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 58 | What is a fund? | A basket that holds many investments at once. You buy a small piece of the whole basket, so one bad company matters less. | index fund; investment fund; mutual fund; how do funds work; explain funds | See funds | 3 |  |  |
| 59 | What is a share? | A small part of one company. If the company does well, it may be worth more. If it does badly, you can lose most or all of it. | stock; buying shares; what are stocks; equity; own part of a company |  | 3 |  |  |
| 60 | What is a bond? | A loan you make to a government or a company. It pays you interest and returns the money on a set date, unless the borrower can't pay. | government bond; how do bonds work; explain bonds; lending to a government; obligation |  | 3 |  |  |
| 61 | What is a money market fund? | A fund that makes very short loans to governments and large banks. It moves little and usually grows slowly. It isn't guaranteed. | low risk fund; money market; safest fund; short term fund; cash fund |  | 3 |  |  |
| 62 | Shares or bonds? | Shares can grow more, but move more. Bonds are usually calmer and grow less. Many people hold both. | difference between shares and bonds; stocks vs bonds; which is safer shares or bonds; bonds or stocks; mix of shares and bonds |  | 3 |  |  |
| 70 | What is crypto? | Digital currencies with extreme price changes. You could lose everything. You can buy a limited amount after a check, but I never recommend it. | bitcoin; ether; cryptocurrency; digital currency; should I buy bitcoin |  | 3 |  |  |
| 71 | What is a sustainable fund? | One that considers environmental or social effects when choosing companies. Rules differ, so check what each fund leaves out. | ethical investing; esg; green fund; responsible investing; climate friendly fund | See the fund | 3 |  |  |
| 120 | What is an ETF? | A fund that you can buy and sell on a stock exchange, like a share. Most ETFs follow an index and have low costs. | etf; exchange traded fund; etf meaning; what are etfs; tracker |  | 3 |  |  |
| 121 | What is the difference between an ETF and a fund? | An ETF is a type of fund. It trades on an exchange during the day, while other funds usually have one price a day. Compare what they hold and cost, not the name. | etf vs fund; etf or mutual fund; are etfs better; fund versus tracker; which is better etf or fund |  | 3 |  |  |
| 122 | What is the difference between active and passive funds? | In an active fund, a manager chooses investments. A passive fund follows an index. Active funds usually cost more, and many don't beat their index over long periods. | active fund; passive fund; fund manager; does a manager do better; index or active |  | 3 |  |  |
| 123 | What does "accumulating" or "distributing" mean? | A distributing fund pays its income to you. An accumulating fund keeps it and reinvests it for you. Tax can differ, depending on your country. | acc or dist; accumulating fund; distributing fund; reinvest dividends; paying out fund |  | 3 |  |  |
| 124 | What is a dividend? | Part of a company's profit paid to its owners. It isn't guaranteed: a company can lower it or stop it at any time. | dividends; do shares pay me; company pays shareholders; passive income; dividend meaning |  | 3 |  |  |
| 125 | How do I choose a fund? | Look at four things: what it holds, its risk level, its yearly cost, and how long you should keep it. Past results come last. | compare funds; which fund is good; pick an etf; what to look at in a fund; fund checklist | Compare funds | 3 |  |  |
| 126 | What is in the Global Shares fund? | Small parts of about 1,500 companies around the world. Its risk is 4 out of 7 and it costs 0.20% a year, plus 0.25% for Plainly. | global shares; world fund; what does the fund hold; which companies; international fund | See the fund | 3 |  |  |
| 127 | What are emerging markets? | Countries with economies that are still developing, such as India or Brazil. They may grow faster, but prices move more. Our fund has a risk of 5 out of 7. | emerging countries; developing countries fund; invest in india; invest in brazil; faster growing countries | See the fund | 3 |  |  |
| 128 | Can bonds lose value? | Yes. When interest rates rise, existing bonds usually become worth less. There's also a risk that the borrower can't pay. | are bonds safe; why did my bond fund fall; bonds going down; bond risk; are bonds guaranteed |  | 3 |  |  |
| 129 | What happens to investments when interest rates change? | When rates rise, existing bonds usually fall in price, and loans cost companies more. When rates fall, the opposite often happens. Markets don't always follow the rule. | interest rates and stocks; central bank; ecb raises rates; rates going up; rates and bonds |  | 3 |  |  |
| 130 | Can I buy part of a share? | Yes. You choose an amount in euros and own that part of the share. If the company pays a dividend, you get your part of it. | fractional shares; share too expensive; buy half a share; partial share; small amount of a share | See shares | 3 |  |  |
| 131 | Should I buy single shares or a fund? | One company can do very well or fail completely. A fund spreads that risk over many companies. I never recommend single shares. | one company or a fund; stock picking; buy one stock; individual shares; choose companies myself | Compare | 3 |  |  |
| 132 | Can I invest in property? | Plainly has no property investments. In general, property needs a lot of money, is slow to sell, and has costs such as repairs and taxes. | real estate; buy to let; property fund; invest in houses; rental property |  | 3 |  |  |
| 133 | Can I invest in gold? | Plainly doesn't offer gold. Some people hold a little to spread risk, but it pays no interest and its price can move a lot. | gold; buy gold; is gold safe; precious metals; gold price |  | 3 |  |  |
| 134 | Can I trade CFDs, forex or options? | No. With these products you can lose all your money very quickly, so Plainly doesn't offer them. | cfd; forex; options trading; futures; leveraged trading |  | 3 |  |  |
| 135 | What is an investment with guaranteed capital? | A product that promises to return what you put in, usually on a set date. The promise is only as strong as the company behind it, and the cost can be high. Plainly doesn't offer these. | capital guarantee; protected investment; get all my money back investment; structured product; guaranteed product |  | 3 |  |  |
| 136 | Is a money market fund the same as savings? | No. A savings account has a set rate and is covered by the deposit guarantee. A money market fund can go down, and isn't covered by that guarantee. | money market or savings account; money market vs savings; is money market safe; cash fund or savings; safe place for cash | Compare with savings | 3 |  |  |
| 137 | Is crypto protected if something goes wrong? | Protection is limited. Crypto isn't covered by the deposit guarantee, and rights depend on the type and the provider. Only use providers authorised in the European Union. | crypto safe; lose my bitcoin; crypto guarantee; crypto insurance; hacked wallet |  | 3 |  | [Link](https://www.eba.europa.eu/node/18875) |
| 138 | How much crypto can I buy? | After a full knowledge check, up to 5% of your total savings and investments. Each order costs 1%. You could lose all of it. | crypto limit; how do I buy bitcoin; maximum crypto; buy ether; crypto fee | See the check | 3 |  |  |
| 139 | What is a key information document? | A short, standard document about an investment: what it is, its risks, its costs, and how long to keep it. Read it before you buy. | kid; key information; fund document; what should I read before buying; product sheet |  | 3 |  |  |
| 140 | Is a sustainable fund really green? | Not always as much as the name suggests. Look at what the fund leaves out and its largest holdings. A label is a start, not proof. | greenwashing; is esg real; fake green fund; can I trust green funds; environmental claims | See the fund | 3 |  |  |

### Risk and returns

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 63 | What does risk mean? | How much the value can move up or down. 1 is the calmest and 7 the most extreme. Even 1 isn't free of risk. | risk level; risk 1 to 7; investment risk; how risky is it; what is a risk score |  | 3 |  |  |
| 64 | Can I lose money? | Yes. In a bad year, €1,000 in a Balanced mix could become about €820. Time and variety lower the risk, but never remove it. | is investing safe; lose everything; could I lose my savings; worst case; how bad can it get |  | 3 |  |  |
| 65 | What does "diversify" mean? | Spreading money over many investments, so that one bad result hurts less. A global fund does this for you. | spread risk; all eggs in one basket; diversification; variety of investments; why hold many things |  | 3 |  |  |
| 67 | What is interest on interest? | When your gains start to earn too. €1,000 growing 3% a year becomes about €1,344 after 10 years, not €1,300. | compound interest; compounding; snowball effect; how does money grow; reinvest gains |  | 3 |  |  |
| 69 | Which investment will go up most? | Nobody can know that, and anyone who promises it may be a scam. I can help you compare risk and cost. | best fund; hot tips; get rich; best stock to buy; what will make me money; best etf | Compare products | 3 |  |  |
| 141 | How can I lower my risk? | Spread your money, add calmer investments such as bonds, invest for longer, and keep emergency money in savings. Risk gets smaller, but never disappears. | reduce risk; safer investing; protect my investments; less risky; make my portfolio safer |  | 3 |  |  |
| 142 | What does volatility mean? | How much and how often a price goes up and down. High volatility means bigger surprises in both directions. | volatility; ups and downs; why does the price move; price swings; unstable market |  | 3 |  |  |
| 143 | What is a market crash? | A large, fast fall in prices. Markets have often recovered over time, but it can take many years, and single companies may never recover. | crash; bear market; big fall; stock market collapse; recession and stocks |  | 3 |  |  |
| 144 | If I lose 50%, how much do I need to recover? | You'd need to gain 100%. €1,000 that falls to €500 has to double. After a 20% loss, you need 25%. That's why avoiding very large losses matters. | recover from a loss; get back to even; loss percentage; how to win back losses; math of losses |  | 3 |  |  |
| 145 | What is currency risk? | If a fund owns companies priced in dollars or yen, its value in euros also depends on exchange rates. It can help or hurt you. | exchange rate risk; dollar and my fund; foreign currency investments; euro gets stronger; hedged fund |  | 3 |  |  |
| 146 | What return can I expect? | Nobody can promise one. In our example for a Balanced plan, €10,300 paid in over 10 years ends between €9,600 and €15,260. It's an example, not a forecast. | average return; how much will I earn; expected return; return per year; how much can I make | See the example | 3 |  |  |
| 147 | Is there an investment without risk? | No. If you can't accept any loss, savings are the better choice. In the European Union, deposits are guaranteed up to €100,000 per person and per bank. | zero risk investment; safe investment; guaranteed return; risk free; safest investment | See savings | 3 |  | [Link](https://www.garantiedesdepots.fr/en/node/22) |
| 148 | Can I lose more than I put in? | Not with the products at Plainly. The most you can lose is what you put in. Other products, sold elsewhere with borrowed money, may work differently. | owe money from investing; negative investment; lose more than invested; end up in debt; unlimited loss |  | 3 |  |  |
| 149 | Do past results tell me the future? | No. A fund that did well last year may do badly next year. Past results show how much it can move, not where it will go. | past performance; historical returns; last year's best fund; does history repeat; previous results |  | 3 |  |  |
| 150 | What happens to my investments if Plainly fails? | In general, fund investments are kept separate from the bank's own money. If a firm can't return them, European schemes cover at least €20,000 per investor. They never cover normal market losses. | bank fails investments; broker goes bankrupt; are my funds safe; insolvency; investor compensation |  | 3 |  | [Link](https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/financial-markets/securities-markets/investor-compensation-schemes_en) |
| 151 | What happens if a fund company fails? | A fund's investments are normally kept separate from the company that runs it. Another company may take over, or the fund is sold and you receive its value at that time. | fund provider bankrupt; fund closes; etf provider insolvency; fund shut down; fund company collapse |  | 3 |  |  |
| 152 | What happens if a company goes bankrupt? | Its shares can become worth nothing, because lenders are paid first. In a broad fund, one failed company usually has a small effect. | company bankruptcy; my share is worth nothing; delisted share; company collapses; insolvent company |  | 3 |  |  |
| 153 | What does "loss capacity" mean? | How much you could lose without changing your daily life. It's different from how you feel about losses. Your profile uses the lower of the two. | afford to lose; risk tolerance; risk capacity; how much risk can I take; attitude to risk |  | 3 |  |  |

### Costs and tax

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 66 | What does investing cost? | Two costs: the fund's own, from 0.10% to 0.35% a year, and 0.25% a year for Plainly. For €1,000.00 in Global Shares, that's about €4.50 a year. | fund fees; investment fees; what do you charge to invest; annual cost; ongoing charges |  | 3 |  |  |
| 154 | Why do small fees matter? | They repeat every year. €10,000 growing 5% a year for 20 years becomes about €24,300 with fees of 0.45%, but about €18,100 with fees of 2%. | impact of fees; high fees; is 2 percent a lot; low cost funds; fees over time |  | 3 |  |  |
| 155 | Are there hidden costs? | We show every cost in euros before you buy. Buying a fund has no extra fee, a share or bond order costs €1.00, and crypto costs 1% per order. | hidden fees; extra charges investing; all costs; surprise fees; total cost | See the price list | 3 |  |  |
| 156 | What is the difference between the buying and selling price? | At any moment, buyers offer a little less than sellers ask. That gap is called the spread. It's a small cost each time you trade. | spread; bid ask; buy price and sell price; why is the price lower when I sell; price gap |  | 3 |  |  |
| 157 | Do I pay tax on my investments? | Often yes, but the rules depend on where you live and what you own. I can't give tax advice. Your tax office or a tax adviser can. | capital gains tax; tax on gains; taxes on funds; how much tax; investment tax | See my tax document | 3 |  |  |
| 158 | Do I pay tax on dividends? | Usually. Part may be taken before the dividend reaches you, sometimes in two countries. Your yearly tax document lists what was taken. | dividend tax; tax on income from shares; withholding tax; tax taken from dividend; foreign dividend tax | See my tax document | 3 |  |  |
| 159 | Do I have to declare my investments? | That depends on your country. You'll find a yearly document with your gains, income and tax withheld. Check with your tax office if you're not sure. | tax return; declare investments; tax form; report gains; what do I give the tax office | See documents | 3 |  |  |
| 160 | What happens to my investments when I die? | They become part of your estate, like your other money. Your family contacts us, and the plan stops. The rules and taxes depend on your country. | inherit investments; investments after death; pass on my funds; heirs; estate |  | 3 |  |  |

### How to invest

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 68 | Is now a good time to invest? | Nobody knows. Investing a fixed amount each month means you don't need to choose the perfect moment. | should I wait to invest; market is high; best moment to invest; is it too late; time the market | How monthly investing works | 3 |  |  |
| 79 | How do I sell? | Choose the investment, then Sell. You'll see the estimated amount, any gain or loss, and when the money arrives. | get my money out; withdraw investments; cash out; sell my fund; take out my investment | See investments | 3 |  |  |
| 80 | How do I stop my monthly plan? | You can pause, change or stop it at any time, without a fee. | pause investing; cancel monthly investment; stop investing every month; change my plan; skip a month | See my plan | 3 |  |  |
| 161 | Should I invest all at once or every month? | All at once gives your money more time in the market. Every month feels calmer and avoids one unlucky day. If a fall soon after would worry you, spreading it out can help. | lump sum; monthly investing; dollar cost averaging; invest gradually; one time or regular |  | 3 |  |  |
| 162 | How much should I invest each month? | Only what's left after your costs, safety savings and debts. As an example, €50 a month for 10 years is €6,000 paid in. At 4% a year it would be about €7,330. | monthly investment amount; regular investing; how much per month; monthly plan amount; invest 50 a month | Work out my amount | 3 |  |  |
| 163 | How do I buy a fund? | Open the fund, choose an amount, read the cost and the key document, then review and confirm. You need to confirm it's you. | buy an etf; start investing; make my first investment; purchase a fund; how to invest here | See funds | 3 |  |  |
| 164 | How do I start a monthly plan? | Choose a fund, then Monthly. Pick the amount and the day. You can pause or change it at any time without a fee. | automatic investing; savings plan; invest automatically; set up monthly investment; regular plan | Set up a plan | 3 |  |  |
| 165 | Which day of the month is best to invest? | It makes little difference over many years. A day soon after payday is practical, because the money is there. | best day to invest; when should my plan run; start or end of month; date for monthly plan; investing day |  | 3 |  |  |
| 166 | When will my order be carried out? | Usually the next time that market or fund sets a price. If the market is closed, it waits for the next opening. You can cancel until then. | order pending; why isn't my order done; order time; how long to buy a fund; order status | See my orders | 3 |  |  |
| 167 | Can I choose the price I pay? | For shares, yes. Choose "Only at this price or lower". If the price isn't reached in 30 days, the order ends. Funds use the next available price. | limit order; buy at a lower price; set a price; order at a price; market order |  | 3 |  |  |
| 168 | When should I sell? | Good reasons are that you need the money, your plans changed, or your mix no longer fits. A scary headline alone is rarely a good reason. | right time to sell; take profits; sell my winners; exit strategy; is it time to sell |  | 3 |  |  |
| 169 | Should I buy when prices fall? | Nobody knows if prices will fall further. A regular plan already buys more when prices are low. Never use your emergency money for this. | buy the dip; market is cheap; buy low; invest during a crash; is it a bargain |  | 3 |  |  |
| 170 | What does rebalancing mean? | Bringing your mix back to your plan. If shares grew a lot, you may now hold more risk than you wanted. New money can correct this without selling. | rebalance; adjust my mix; restore my portfolio; too many shares; change allocation | See my mix | 3 |  |  |
| 171 | Can I move investments from another bank? | Often, yes. We show what's needed, how long it takes and what can't be moved. Ask your current bank if it charges a fee. | transfer my portfolio; move my funds; bring my shares; change broker; transfer investments | Start | 3 |  |  |
| 172 | When do I get my money after selling? | It takes a few working days in most cases. You'll see the expected date before you confirm. | money after sale; how long to withdraw investments; selling time; when is the cash available; settlement |  | 3 |  |  |
| 173 | What if I can't pay my monthly plan? | That month is skipped. There's no fee and your investments stay as they are. You can also pause the plan or lower the amount. | miss a monthly investment; not enough money for my plan; stop paying; skipped investment; penalty for missing | See my plan | 3 |  |  |
| 174 | Can I practise without real money? | Yes. The practice portfolio starts with €1,000.00 of pretend money. It's always marked "Practice". | practice portfolio; demo investing; paper trading; try investing; simulation | Start practising | 3 |  |  |
| 175 | How do I read my performance? | Compare what it's worth with what you put in. A longer period tells you more than a single day. A percentage alone can hide a small amount in euros. | what does percentage mean; gain or loss; understand my results; total return; how is performance calculated | See investments | 3 |  |  |

### My investments

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 73 | How are my investments doing? | You put in €3,000.00 and it's worth €3,208.00. That's €208.00 more, or 6.9%. | my portfolio; am I losing money; my gains; investment performance; how much did I earn investing | See investments | 3 | Yes |  |
| 74 | What kind of investor am I? | Let's find out. Ten questions, about 4 minutes, and no wrong answers. | risk profile; profile test; investor quiz; investor type; find my profile | Start the test | 3 |  |  |
| 75 | Why did I get this profile? | Three things decide it: how you feel about losses, what you can afford to lose, and when you need the money. The most careful of the three wins. | explain my result; why am I balanced; how was my profile decided; I disagree with my profile; profile reasons | Review my answers | 3 |  |  |
| 76 | How much could I invest? | With a Balanced profile: up to €4,300.00 now and €50.00 more a month, after keeping 6 months of essential costs aside. I'd also show you what repaying part of your loan would save. Without a profile, the test comes first. | investment recommendation; where should I invest; what do you recommend; how much should I invest; advice for my money | See how we worked it out | 3 | Yes |  |
| 77 | Do my investments fit my profile? | You hold 67% in shares. A Balanced profile suggests 50%. New money can correct this without selling. | too risky; is my mix right; am I taking too much risk; does my portfolio match; check my investments | See the suggestion | 3 | Yes |  |
| 78 | Markets are falling. What should I do? | Falls are a normal part of investing. Think about when you need the money, not about today's price. If your plans have changed, review your profile. | market crash; should I sell now that prices are down; stocks are down; I'm losing money; panic | Review my profile | 3 |  |  |
| 176 | What do I own? | €2,150.00 in Plainly Global Shares (67%) and €1,058.00 in Plainly Euro Bonds (33%). | my funds; my holdings; list my investments; what am I invested in; my shares | See investments | 3 | Yes |  |
| 177 | What do the five profiles mean? | Cautious, Steady, Balanced, Growth and Adventurous go from the smallest ups and downs to the largest. None is better. The right one depends on your life. | cautious profile; balanced profile; growth profile; steady or adventurous; profile types | Take the profile test | 3 |  |  |
| 178 | Can I change my profile? | Yes, take the test again when your situation changes. You can always choose a more careful profile than your result, but not a riskier one. | update my profile; retake the test; riskier profile; change risk level; do the quiz again | Update my profile | 3 |  |  |
| 179 | Why do you ask about my income and savings? | To avoid suggesting something you can't afford. If you prefer not to say, you can still explore, but I can't make a suggestion. | why these questions; personal questions; do I have to answer; why do you need my income; private information |  | 3 |  |  |
| 180 | Does a person check your suggestions? | No. They follow fixed rules based on your answers, spending, savings and debts. You can open "How we worked this out" to see every step. | human review; who checks the advice; is it automatic; robo advisor; are suggestions reviewed | See the steps | 3 |  |  |
| 181 | How much do I pay for my investments? | About €14 a year at today's value: 0.45% for Global Shares and 0.40% for Euro Bonds, with Plainly's fee included. | my investment costs; my yearly fees; what do my funds cost me; fees on my portfolio; my charges | See costs | 3 | Yes |  |
| 182 | How much could my investments fall? | As an example, if shares fell 12%, your investments would go from €3,208.00 to €2,950.00. Worse years are possible. | worst case for my funds; if markets drop; what could I lose; bad year for me; how much might I lose | See my mix | 3 | Yes |  |

### Investment scams

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 183 | How do I spot an investment scam? | Be careful if someone promises high or guaranteed gains, contacts you first, hurries you, asks for secrecy, or wants payment in crypto. One sign is enough to stop. | investment fraud; is this investment real; fake investment; suspicious offer; signs of a scam | Get help | 3 |  |  |
| 184 | Someone promised me a guaranteed 10% a month | Treat it as a scam. Nobody can guarantee that. Don't pay, don't share your screen or documents, and stop replying. If you already paid, tell us now. | guaranteed profit; double my money; high return no risk; too good to be true; fixed monthly profit | Get help now | 3 |  |  |
| 185 | Can I trust investment tips on social media? | Be careful. Some people are paid to promote products, and they don't always make it clear. Check the facts elsewhere, and never invest because of pressure or fear of missing out. | finfluencer; tiktok investing; youtube tips; instagram trader; telegram group |  | 3 |  | [Link](https://www.esma.europa.eu/sites/default/files/2026-01/IE_Ireland_en_-_Finfluencers_factsheet.pdf) |
| 186 | A celebrity is promoting an investment. Is it real? | Very often it's fake. Scammers copy faces, voices and news sites. Don't use the link in the advert. Look up the company on your financial regulator's website. | celebrity advert; famous person investment; fake video; deepfake; famous actor advert |  | 3 |  |  |
| 187 | How do I check if a company is authorised? | Search for it in your national financial regulator's register, and check its warning list too. Type the address yourself, because scammers copy names and websites of real firms. | is this broker legal; check a company; regulator register; licensed broker; warning list |  | 3 |  |  |
| 188 | Someone says they can recover my lost investment | Be very careful. This is a common second scam aimed at people who already lost money. Never pay a fee in advance to get money back. | recovery scam; get my lost money back for a fee; recover crypto; recovery agent; pay to get money back | Get help | 3 |  |  |

### Credit

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 81 | What is my credit card bill? | So far €642.80. The bill closes on 25 March and is paid on 10 April. | how much do I owe; credit card balance; when is my card due; card statement; bill amount | See the card | 4 | Yes |  |
| 82 | What if I only pay the minimum? | For €642.80 it would take about 30 months and cost about €134 in interest. Paying in full costs nothing. | minimum payment; pay part of my card; cost of paying the minimum; can I pay less; partial payment | Choose how to pay | 4 | Yes |  |
| 83 | What does the yearly rate mean? | The price of borrowing for one year, with fees included, as a percentage. It lets you compare offers. Look at the total in euros too. | apr; interest rate on a loan; annual percentage rate; what is apr; cost of credit |  | 4 |  |  |
| 84 | Should I repay my loan early? | Paying €1,000.00 now saves €120.75 and ends the loan 6 months earlier, with no fee. Keep enough aside for emergencies first. | pay off loan; early repayment; extra loan payment; finish my loan sooner; close my loan | See the loan | 4 | Yes |  |
| 85 | Can I afford a new loan? | You usually have €119.10 left each month, so a payment should stay below that. Borrowing money costs money. | borrow money; get a loan; can I borrow 4000; new credit; loan simulation | Try an amount | 4 | Yes |  |
| 86 | Can I pay a purchase in parts? | Yes, from €60.00 on your credit card. Three parts cost nothing extra. More parts have interest. Borrowing money costs money. | instalments; pay later; buy now pay later; split a payment over months; pay in 3 | Choose a purchase | 4 |  |  |
| 87 | How much could I borrow for a home? | Alone, about €171,200 over 25 years at the example rate of 3.4%. This isn't an offer. | mortgage; buy a house; home loan; mortgage amount; can I buy an apartment | Work out a home | 4 | Yes |  |
| 274 | Why was my loan or card refused? | The answer lists the main reasons, such as too little money left each month. You can ask for a person to review it. | credit refused; loan rejected; credit application declined; why can't I borrow; denied credit | See the reasons | 4 |  |  |
| 275 | How can I improve my chances of getting credit? | Pay bills on time, lower your other debts, and apply only for what you need. Several applications in a short time can count against you. | credit score; improve my score; better credit; get approved; credit history |  | 4 |  |  |
| 276 | What if I miss a loan payment? | Tell us as early as you can. We can look at a pause, smaller payments or a later end date, and show what each costs. The first missed payment has no fee. | late payment; can't pay my loan; missed instalment; loan arrears; pause my loan | I need help paying | 4 |  |  |
| 277 | What is an overdraft? | It lets your account go below zero up to a limit. At Plainly it's off by default. €100.00 for 10 days costs €0.27. Borrowing money costs money. | go below zero; negative balance; overdraft fee; overdrawn; how much is an overdraft | See overdraft | 4 |  |  |
| 278 | Can I cancel a loan I just signed? | Yes, within 14 days, without giving a reason. You return the money and pay only the interest for the days you used it. | change my mind about a loan; withdraw from credit; cooling off; 14 days; cancel credit agreement | See the loan | 4 |  |  |
| 279 | Should I combine my debts into one loan? | It can make payments simpler and smaller. But a longer loan can cost more in total, so compare the full amount, not only the monthly one. | debt consolidation; one loan for all debts; merge my credits; lower my monthly payment; refinance | Compare | 4 |  |  |
| 280 | Fixed or variable rate? | A fixed rate keeps the same payment. A variable rate can go down or up. Check if you could still pay with a rate 2 points higher. | mortgage rate type; fixed mortgage; variable mortgage; should I fix my rate; rate can go up | Compare rates | 4 |  |  |
| 281 | How much of my own money do I need to buy a home? | It depends on the country and the bank. A larger share usually means a better rate. Remember the other costs, such as taxes and legal fees. | deposit for a house; how much down payment; own contribution; 20 percent deposit; costs of buying a home | First home guide | 4 |  |  |
| 282 | Is paying later really free? | Three parts cost nothing extra here. The risk is losing track of several plans, so look at the monthly total first. Borrowing money costs money. | pay later cost; buy now pay later risks; is 3 parts free; hidden cost of instalments; interest free payments | See all my plans | 4 |  |  |

### Insurance

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 88 | What does my phone insurance cover? | Breakage and theft. It doesn't cover scratches, or losing it without a theft. | broken screen; phone cover; is my phone insured; cracked phone; phone theft cover | See my cover | 4 |  |  |
| 89 | How do I make a claim? | Tell us what happened, add a photo, and follow each step here. | my phone broke; report damage; insurance claim; claim money; file a claim | Start a claim | 4 |  |  |
| 90 | Do I need home insurance? | If you rent, your contract may require it. Four questions will tell you what's useful, and what isn't. | which insurance do I need; insurance for renters; tenant insurance; home cover; insure my flat | Start | 4 |  |  |
| 283 | What is an excess? | The part of a claim you pay yourself. If the excess is €50 and the repair costs €200, the insurance pays €150. | deductible; what do I pay myself; part not covered; insurance excess; own contribution claim | See my cover | 4 |  |  |
| 284 | How do I cancel an insurance? | Open the insurance and choose Cancel. In the first 14 days, there's no cost. Later, we show the end date and any refund. | stop my insurance; end my policy; cancel cover; change insurance; insurance too expensive | See my insurance | 4 |  |  |
| 285 | Do I need travel insurance? | It helps with medical costs and cancellations. Check first if you already have cover, for example through work or another card. You must buy it before you leave. | trip insurance; holiday cover; medical costs abroad; cancellation insurance; insurance for lisbon | See travel cover | 4 |  |  |
| 286 | Why was my claim refused? | We show the exact line of the contract, in plain words. If you disagree, you can send more proof or make a complaint. | claim rejected; insurance didn't pay; claim not covered; challenge a claim; appeal a claim | See my claims | 4 |  |  |
| 287 | Do I need life insurance? | It's worth thinking about if someone depends on your income. If nobody does, you may not need it. | life cover; protect my family; insurance if I die; who gets the money; family protection | Answer four questions | 4 |  |  |

### About the prototype

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Is this a real bank? | No. Plainly is a prototype of a fictitious bank. No real money is involved. | is plainly real; can I open an account for real; fake bank; is this legit; does plainly exist |  | 1 |  |  |
| 2 | Are you a real AI? | No. My answers are prepared in advance for this prototype. I can still look up figures in the demo account. | are you chatgpt; who are you; are you human; am I talking to a robot; is this ai |  | 1 |  |  |
| 3 | What can you do? | I can explain the app, find things, answer questions about Nina's money and explain investing. | help; what can I ask; how do you work; show me examples; what do you know | See all questions | 1 |  |  |
| 4 | Who made this? | Plainly was designed by Michelle Inaba. | who designed plainly; designer; whose portfolio is this; who is behind this; creator |  | 1 |  |  |
| 5 | Is my information safe here? | What you do stays in your browser. Nothing is sent anywhere. Please don't enter real bank details. | do you save my data; privacy; are you tracking me; is this secure; who sees this |  | 1 |  |  |
| 6 | How do I start again? | Reset puts Nina's account back to how it was. | reset; delete everything; go back to the beginning; restart; undo all my changes | Reset the prototype | 1 |  |  |

### Small talk

| QA | Question | Answer | Also asked as | Button | Stage | Nina's figures | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 91 | Hello | Hi! What would you like to know? | hi; hey; good morning; good evening; bonjour |  | 1 |  |  |
| 92 | Thank you | You're welcome. Anything else? | thanks; thx; great thanks; perfect; that helped |  | 1 |  |  |
| 93 | Goodbye | Goodbye! Your conversation is saved here. | bye; see you; that's all; I'm done; good night |  | 1 |  |  |
| 94 | Tell me a joke | I'm better with money than with jokes. Would you like to know what you spent most on? | make me laugh; be funny; joke; I'm bored; entertain me |  | 1 |  |  |

---

# 10. Building, checking and sources

This page explains how the spec turns into the app, how each stage is checked, and where the facts come from.

## How each stage is built

1. The stage's page is official. It can still change at any time.
2. The features of that stage are built with AI, using the codes as a checklist.
3. Every code is tested, and any that don't pass are listed.
4. The designer tries it on a phone and asks for changes, using the codes.
5. The spec is corrected if the app should differ from it, and the change log is updated. The spec exists in Notion and as .md files with the same content, so every change is made in both.
6. The stage's code is saved on GitHub, and the next stage starts.
7. When all four stages are finished and approved, the app is published on Vercel. Nothing is published before that.

## When a stage is finished

- [ ] Every use case and edge case of the stage behaves as written
- [ ] Every figure matches page 3, and still adds up after sending, receiving, converting and saving
- [ ] All seven states from page 2 exist where they apply
- [ ] The main tasks work with a screen reader, with a keyboard, and with text at 200%
- [ ] It works at 320 px wide, on a recent iPhone, a recent Android phone, and in the portfolio page
- [ ] Contrast has been measured with the final colors
- [ ] The assistant answers at least 9 out of 10 test questions correctly for the stage's topics, and shows the honest message for 20 questions it shouldn't know
- [ ] No real brand, real person's data or paid service is used. The one exception is the name WhatsApp, as a way to get a code or to share, without its logo
- [ ] Someone in their 20s and someone aged 70 or over completed the main tasks without help
- [ ] "Prototype, not a real bank" is visible

## What the spec contains

| Page | Features | Use cases | Edge cases |
| --- | --- | --- | --- |
| 2. The prototype itself | 1 |  | 10 |
| 4. Stage 1 | 13 | 106 | 120 |
| 5. Stage 2 | 10 | 68 | 68 |
| 6. Stage 3 | 5 | 35 | 43 |
| 7. Stage 4 | 8 | 42 | 52 |
| 8. Assistant | 1 | 12 | 21 |
| **Total** | **38** | **263** | **314** |

Page 9 adds 302 prepared answers, plus the glossary.

**If time is short,** these features carry the portfolio story best and should be polished first: opening an account, Home, sending money with the name check, the pause and check for scams, card controls, "Before you say yes", the investor profile in the chat, and the recommendation with its reasoning.

## Situations that cross several features

These full stories are the final test of each stage.

| Story | What it goes through | From stage |
| --- | --- | --- |
| A scammer calls and pushes Helga to move her savings | SAFE-2, SEND-2, name check, SAFE-3, SAFE-5, SAFE-6 | 1 |
| Nina's card is stolen the day before her gym payment | CARD-7, CARD-E2, SAFE-E1, BILL-1 | 1 |
| Leo splits a dinner with three friends, and one declines | REQ-3, REQ-E1, REQ-E3 | 1 |
| Marek sends a large sum home, and extra documents are needed | INTL-5, INTL-E4, INTL-4 | 2 |
| Nina prepares Lisbon: saves, checks the card, pays, sees the cost | POTS-2, TRAV-1, TRAV-3, TRAV-5 | 2 |
| Nina reads the contract for a new flat in plain words, then sees what the rent does to her money | LETT-1, LETT-2, LETT-5, SEE-5, SEE-8 | 2 |
| Nina asks "What kind of investor am I?" and invests for the first time with a plan | ASK-7, INVP-1 to 5, INVR-1 to 4, INVB-1 | 3 |
| Markets fall a week later | INVM-E1, QA-78, INVB-E5 | 3 |
| Nina wants €4,000 and learns which loan fits | LOAN-2, LOAN-E1, LOAN-E2 | 4 |
| Nina breaks her phone and claims without a receipt | CLAI-1, CLAI-E1, CLAI-3 | 4 |

## European rules that shaped the spec

Plainly is fictitious, so it isn't legally bound by these rules. They make the product credible to people who know banking. This is a design reference, not legal advice.

| Rule, as checked on 29 December 2026 | Effect on Plainly | Source |
| --- | --- | --- |
| Banks in the euro area must check the name of the person being paid, free of charge, before a euro transfer (since 9 October 2025) | The name check in SEND | [European Central Bank](https://www.ecb.europa.eu/paym/retail/instant_payments/html/instant_payments_regulation.ff.html) |
| Instant transfers can't cost more than standard ones, and customers can set their own limit | No fee, and limits on page 2 | [ING leaflet](https://assets.ing.com/m/9b6d9dda704d9eb6/original/The-EU-regulation-on-Instant-Credit-Transfers-1.pdf) |
| Payments need strong confirmation, with exceptions for small amounts | Levels of confirmation on page 2 | [Technical standard, chapter III](https://www.legislation.gov.uk/eur/2018/389/chapter/III) |
| Unauthorised payments must be refunded by the end of the next working day, even if the bank suspects carelessness (EU court, 15 October 2026) | SAFE rules | [DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/10/the-duty-to-immediately-refund-unauthorised-payment-transactions) |
| New payment rules were approved on 15 December 2026. They include refunds when a scammer poses as the bank, and are expected to apply from late 2028 | SAFE-E5, and level 2 for raising limits | [Houthoff](https://www.houthoff.com/insights/news/psd3-and-psr-adopted-what-changes-for-the-payments-market/) |
| Direct debits can be returned within 8 weeks, or 13 months if never agreed to | BILL-5 and BILL-E3 | [GoCardless](https://gocardless.com/guides/sepa/protection) |
| Banking services must be accessible, with information no harder than level B2 | Words and accessibility on page 2 | [Bird & Bird](https://www.twobirds.com/en/insights/2025/european-accessibility-act-focus-on-financial-services) |
| Accessibility standard WCAG 2.2 | Touch areas, sign-in, repeated information | [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) |
| Investment questionnaires must avoid self-assessment, check for contradictions and explain automation | INVP and INVR | [ESMA guidelines](https://prod.finanssivalvonta.fi/globalassets/en/publications/supervision-releases/2023/esma35-43-3172_guidelines_on_certain_aspects_of_the_mifid_ii_suitability_requirements.pdf) |
| New consumer credit rules, with a cost warning, human review and no unrequested credit (existing contracts before 20 November 2026 are excluded) | Rules for Stage 4 | [Directive 2023/2225](https://www.skadden.com/-/media/files/publications/2025/10/eu-and-uk-drive-consumer-loan-reforms/directive_eu_2023_2225.pdf) |
| Insurance needs a short standard summary before buying | INSU-4 | [EIOPA](https://www.eiopa.europa.eu/browse/regulation-and-policy/insurance-distribution-directive-idd_en?prefLang=pl) |
| Complaints about payments are answered within 15 working days, or 35 in exceptional cases. Euro payments cost the same across the European Union as at home | HELP-4, HELP-E3, QA-194, QA-241 | [Your Europe](https://europa.eu/youreurope/citizens/consumers/financial-products-and-services/payments-transfers-cheques/index_fr.htm) |
| Deposits are guaranteed up to €100,000 per person and per bank | SAVE-6, SAVE-E4, QA-55 | [French deposit guarantee fund](https://www.garantiedesdepots.fr/en/node/22) |
| If an investment firm can't return a client's investments, schemes cover at least €20,000 per investor, but never market losses | QA-150 | [European Commission](https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/financial-markets/securities-markets/investor-compensation-schemes_en) |
| Permission to see accounts at another bank lasts at most 180 days, then the customer renews it (checked on 30 December 2026) | LINK-1 and LINK-E1 | [Regulation (EU) 2022/2360](https://eur-lex.europa.eu/eli/reg/2022/2360) |
| Everyone living legally in the European Union has a right to a basic payment account | QA-227 | [European Commission](https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/access-bank-accounts_en?prefLang=el) |
| Protection for crypto is limited, and some people who promote investments online are paid to do it | QA-137, QA-185 | [European Banking Authority](https://www.eba.europa.eu/node/18875), [ESMA](https://www.esma.europa.eu/sites/default/files/2026-01/IE_Ireland_en_-_Finfluencers_factsheet.pdf) |

**From general knowledge, not checked against a source:** the 14-day period to cancel, the 7 working days in which a guarantee fund pays, what the European health card covers, and the 1 to 7 risk scale. They are widely used, but should be confirmed if the project page quotes them as facts. Some limits, waiting times and thresholds are design choices, not legal requirements.

## Research on people and products

- [Design guidelines of mobile apps for older adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC10557006/): a review of 40 usability studies. It led to larger controls with more space, text with icons, a safe way out of every screen, simple gestures and less typing.
- [BNP Paribas, Mes Comptes](https://apps.apple.com/FR/app/id377884617), feature list in the App Store.
- [Wise features](https://www.wise.com/gb/features/) and [Wise product update, third quarter 2026](https://wise.com/campaign/mission-update-q326).
- [Nubank features](https://tecnoblog.net/responde/como-funciona-o-nubank-conheca-os-recursos-do-aplicativo-do-banco-digital/), described by Tecnoblog.
- Where people find their account information: [Wise help](https://wise.com/help/articles/2932128/how-do-i-edit-my-personal-details) and [Canaltech on Nubank](https://canaltech.com.br/apps/como-consultar-o-numero-da-agencia-e-conta-no-nubank/). Both open the profile from the top left. Nubank shows the account number just below the name. The Nubank article is from 2021, so the current screen may differ.
- Questions people ask most: the [Nubank help page](https://nubank.com.br/ajuda-e-seguranca/perguntas), Wise help, and beginner guides from justETF, Female Invest and SoFi. They shaped the list of questions on page 9. The answers were written for Plainly.
- Address formats for each country: Google's public address data, through the free google-i18n-address package.
- Towns for each postcode: [GeoNames](https://www.geonames.org/) postal codes, under the CC BY 4.0 licence, in a copy from April 2024. The credit is on the Licenses screen, in My account.
- Phone number formats of 243 countries and territories: libphonenumber-js, free under the MIT licence and made from Google's public phone data. It is built into the app and credited on the same screen.
- Example questions that taught the assistant which words people use: [BANKING77](https://github.com/PolyAI-LDN/task-specific-datasets) by PolyAI, under the CC BY 4.0 licence, and [CLINC150](https://github.com/clinc/oos-eval) by Clinc, under the CC BY 3.0 licence. The questions themselves are not in the app. Both are credited on the same screen.
- Word meanings for the assistant's very small language model: [all-MiniLM-L6-v2](https://github.com/huggingface/sentence-transformers) by sentence-transformers, under the Apache 2.0 licence, and wink-embeddings-sg-100d, under the MIT licence and made from GloVe. The small model learned from them. They are not in the app, and both are credited on the same screen.
