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
