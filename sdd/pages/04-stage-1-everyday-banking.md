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
