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
