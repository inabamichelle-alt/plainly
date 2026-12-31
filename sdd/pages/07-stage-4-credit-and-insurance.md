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
