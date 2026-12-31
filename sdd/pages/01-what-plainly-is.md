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
