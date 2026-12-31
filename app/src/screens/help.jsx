import { fallNow } from './invest.jsx';
import { missLoan } from './loans.jsx';
import { loans } from '../credit.js';
import { useState } from 'preact/hooks';
import { S, salaryIn, root, act, go, back, toast, useF, notify, resetAll, ask, later, addTx, top, enterNina, startAlex, copy } from '../store.js';
import { Screen, Card, Row, Rows, H2, Btn, LinkBtn, Note, Icon, Field, KV, Proto, Done, eur, Empty, plain, Chips } from '../ui.jsx';
import { day, longDay, TODAY, addWorking, uid, plural } from '../lib.js';
import { startCheck } from './safe.jsx';
import { higherBill } from './bills.jsx';

export const Phone = ({ what, num }) => <Card><p class="note">{what}</p><strong style={{ fontSize: 'calc(22px*var(--fs))' }}>{num}</strong><p class="note">Example number. The prototype doesn't call.</p><LinkBtn icon="Mail" onClick={() => go('write')}>I'd rather write</LinkBtn></Card>;
export function Write() { const f = useF({ t: '' }); return f.done ? <Done title="We have your message" actions={<Btn onClick={() => go('home')}>Go to Home</Btn>}><p>For something urgent, a person answers within 5 minutes, day and night. In this prototype nobody reads it.</p></Done> : <Screen title="Write to us" sub="For anyone who can't call, or prefers not to."><Field label="Your message" area max={800} value={f.t} onInput={(v) => f.set({ t: v, dirty: true })} /><p class="note">This is a prototype. Please don't type real personal details.</p><Btn why={f.t.trim() ? null : 'Write your message first.'} onClick={() => f.set({ done: true }, true)}>Send</Btn></Screen>; }
export const TOPICS = [
  ['Sending money', 'Send', [['How do I send money?', 'Open Payments, then Send. Choose the person, the amount and the date. Then check everything and confirm.', 'send', 'Send money'], ['Can I get money back if I made a mistake?', 'Open the payment and choose "Ask for it back". We contact the other bank. This is not guaranteed.', 'transactions', 'See my payments'], ['Why was my payment stopped for a check?', 'It looked like a common scam. The pause gives you time to check with someone you know.', 'scam-help', 'About scams']]],
  ['Cards', 'CreditCard', [['How do I freeze my card?', 'Open Cards and press Freeze card. You can undo it at any time.', 'cards', 'Go to my card'], ['Why was my card declined?', 'Usually because it is frozen, a limit was reached, or that part of the world is switched off.', 'card-where', 'See where it works'], ['My card is lost', 'Freeze it first. If you are sure it is gone, block it and get a new one.', 'card-replace', 'Replace my card']]],
  ['My account', 'UserRound', [['Where is my IBAN?', 'At the top of My account. Press Copy to share it.', 'account-details', 'See my IBAN'], ['How do I make the text bigger?', 'Open My account, then Display.', 'display', 'Change text size'], ['How do I change my address?', 'Open My account, then Personal details.', 'personal-details', 'Change my details']]],
  ['Bills', 'ReceiptText', [['How do I stop a company from taking money?', 'Open Direct debits, choose the company and press "Stop this company". Your contract with them continues.', 'mandates', 'See direct debits'], ['How do I pay a bill?', 'Open Payments, then Pay a bill. Scan the code or type the details.', 'pay-bill', 'Pay a bill']]],
  ['Other countries', 'Globe', [['How do I send money to another country?', 'Open Payments, then Send abroad. Choose the country first. You see the fee, the rate and the day it arrives before you send.', 'abroad', 'Send abroad'], ['What does it cost to convert money?', '0.5% of the amount, at least €0.50. Paying by card in another currency has no fee.', 'convert', 'Convert money'], ['What should I do before a trip?', 'Open Travel and choose the country. You get a short checklist for your card, cash, insurance and mobile data.', 'trip-new', 'Prepare a trip']]],
  ['Pots and savings', 'PiggyBank', [['What is the difference between a pot and savings?', "A pot puts money aside for a goal, and earns no interest. Savings earn interest, and you can take the money out at any time.", 'save-compare', 'Compare savings'], ['How do I save automatically?', 'Open Grow and choose a pot. You can save a fixed amount, a share of your salary, or round up card payments.', 'grow', 'Go to Grow'], ['Can I close fixed savings early?', 'Yes. It costs 90 days of interest, and never more than you earned. The amount you saved always comes back in full.', 'grow', 'See my savings']]],
  ['Shared money', 'Users', [['How do I open a shared account?', 'Send an invitation. Both of you confirm who you are, and both sign.', 'shared-open', 'Shared account'], ['Can my child have an account?', 'Yes, from 10 to 17. You set the rules, and your child has their own card.', 'young', 'Young account'], ['Can I see my other bank here?', 'Yes. You approve it on the page of the other bank, for 180 days. We can only look.', 'banks', 'Other banks']]],
  ['Loans, credit and insurance', 'Umbrella', [['Where do I see my loan?', 'Open Loans and insurance, from Home or My account. You see what is left, and can repay early.', 'loans', 'Loans and insurance'], ['What if I can\'t pay?', 'Tell us early. We can make payments smaller, pause them or give you more time. You see the cost of each.', 'loan-help', 'I need help paying'], ['How does the credit card work?', 'You pay now, and settle once a month. If you pay the whole bill, there is no interest.', 'cards', 'Go to Cards'], ['How do I make a claim?', 'Open Loans and insurance, then Something happened. Add a photo and one proof, and follow each step.', 'claims', 'Something happened']]],
];
const HERE = { loans: 7, loan: 7, 'loan-new': 7, 'loan-help': 7, mortgage: 7, insurance: 7, cover: 7, claims: 7, claim: 7, overdraft: 7, parts: 7, cashback: 7, abroad: 4, currencies: 4, convert: 4, travel: 4, trip: 4, grow: 5, pot: 5, savings: 5, fixed: 5, shared: 6, young: 6, banks: 6, cards: 1, 'card-where': 1, 'card-pin': 1, send: 0, payments: 0, bills: 3, mandates: 3, 'my-account': 2, 'personal-details': 2 };
export function Help({ from }) {
  const f = useF({ q: '', open: '' }), q = plain(f.q.trim()), order = HERE[from] !== undefined ? [TOPICS[HERE[from]], ...TOPICS.filter((_, i) => i !== HERE[from])] : TOPICS;
  const l = order.map(([t, i, a]) => [t, i, a.filter((x) => !q || q.split(/\s+/).every((w) => plain(x[0] + x[1]).includes(w)))]).filter((x) => x[2].length);
  return <Screen title="Help"><Btn icon="MessageCircle" onClick={() => go('ask')}>Ask Plainly</Btn><Btn kind="second" icon="ShieldAlert" onClick={() => go('emergency')}>Something's wrong, I need help now</Btn><Field label="Search help" type="search" value={f.q} onInput={(v) => f.set({ q: v })} />
    {l.length ? l.map(([t, i, a]) => <section class="sec" key={t}><H2>{t}</H2><div class="rows card">{a.map((x) => <div key={x[0]} class="qa"><button class="row" aria-expanded={f.open === x[0]} onClick={() => f.set({ open: f.open === x[0] ? '' : x[0] })}><span class="txt"><strong>{x[0]}</strong></span><Icon n={f.open === x[0] ? 'ChevronUp' : 'ChevronDown'} /></button>{f.open === x[0] && <div class="qa-a"><p>{x[1]}</p><Btn small kind="second" onClick={() => go(x[2])}>{x[3]}</Btn></div>}</div>)}</div></section>) : <Empty text="No help page matches."><Btn onClick={() => go('ask', { q: f.q })}>Ask Plainly</Btn><Btn kind="second" onClick={() => go('write')}>Send us a question</Btn></Empty>}
    <H2>More help</H2><Rows><Row icon="Play" name="Guided tours" note="Learn by doing, with practice amounts" onClick={() => go('tours')} /><Row icon="BookOpen" name="Word list" note={`${GLOSSARY.length} banking words in one sentence each`} onClick={() => go('glossary')} /><Row icon="Phone" name="Lost card or fraud: speak to a person" onClick={() => go('phones')} /><Row icon="Mail" name="Make a complaint" onClick={() => go('complaint')} /><Row icon="ShieldCheck" name="Is this message really from Plainly?" onClick={() => go('phishing')} /><Row icon="Accessibility" name="Accessibility" note="How easy the app is to use for everyone" onClick={() => go('accessibility')} /><Row icon="HeartHandshake" name="Money is tight" note="What can wait, and who can help" onClick={() => go('debt-help')} /></Rows></Screen>;
}
export const Phones = () => <Screen title="Speak to a person" sub="For emergencies, day and night."><Phone what="Lost or stolen card" num="+32 2 555 01 11" /><Phone what="Fraud and scams" num="+32 2 555 01 12" /><Btn kind="danger" icon="ShieldAlert" onClick={() => go('emergency')}>Stop everything now</Btn></Screen>;
export const Phishing = () => <Screen title="Is this message really from Plainly?"><Card><h2>We never</h2><ul class="list"><li>Ask for your passcode, PIN or a code</li><li>Send a link to sign in</li><li>Threaten to close your account today</li></ul></Card><Card><h2>If you're not sure</h2><p>Don't press anything in the message. Open this app and look in Messages. If it's not there, it's not from us.</p></Card><Btn onClick={() => go('report-scam')}>Report a fake message</Btn><Btn kind="second" onClick={() => go('messages')}>See my messages</Btn></Screen>;
export function Complaint({ about }) {
  const s = S(), f = useF({ t: '' }), sad = /\b(can'?t pay|debt|no money|desperate|behind on|afford|losing my home|evict|bailiff)\b/i.test(f.t);
  if (f.done) return <Done title="We have your complaint" actions={<><Btn onClick={() => go('complaint-status', { id: f.id })}>Follow it</Btn><Btn kind="second" onClick={() => go('home')}>Go to Home</Btn></>}><p>Your reference is {f.id}. You get an answer by {longDay(addWorking(TODAY, 15))}.</p></Done>;
  return <Screen title="Make a complaint" sub={about ? `About ${about}` : 'Tell us what went wrong and what would make it right.'}><Field label="Your complaint" area max={1500} value={f.t} onInput={(v) => f.set({ t: v, dirty: true })} />{sad && <Note title="There's free help with money worries"><p>Independent debt advisers can help, at no cost.</p><LinkBtn onClick={() => go('debt-help')}>See who can help</LinkBtn></Note>}<Btn why={f.t.trim().length < 5 ? 'Write a few words about what happened.' : null} onClick={() => { const id = 'CMP-' + uid('').slice(-5).toUpperCase(); act(() => { s.complaints = [{ id, t: f.t, date: TODAY }, ...s.complaints]; }); f.set({ done: true, id }, true); }}>Send the complaint</Btn>{s.complaints.length > 0 && <><H2>Your complaints</H2><Rows>{s.complaints.map((c) => <Row key={c.id} icon="Mail" name={c.id} note={c.late ? 'Taking longer' : 'In progress'} onClick={() => go('complaint-status', { id: c.id })} />)}</Rows></>}<p class="note">This is a prototype. Please don't type real personal details.</p></Screen>;
}
export function ComplaintStatus({ id }) {
  const c = S().complaints.find((x) => x.id === id);
  return <Screen title={c.late ? 'We need more time' : 'Your complaint'} sub={c.id}><Card><KV k="You wrote" v={c.t} /><KV k="Answer by" v={longDay(addWorking(TODAY, c.late ? 35 : 15))} /></Card>{c.late && <Note title="We're sorry for the delay">We're waiting for another company. You get an answer in 35 working days at most.</Note>}<Card><h2>If you don't agree with our answer</h2><p>In Belgium, you can go to Ombudsfin, the independent ombudsman for financial services. It's free.</p></Card>{!c.late && <Proto items={[['Still open after 15 working days', () => act(() => { c.late = true; })]]} />}</Screen>;
}
const G = `Account holder|The person whose name is on the account.
Account information|Letting one bank show what you have at another bank.
Accumulating fund|A fund that keeps its income and invests it again for you.
Agreement in principle|A first paper that shows what you could borrow for a home. It isn't final.
Available balance|The money you can use now, with payments on their way already taken off.
Balance|How much money is in an account.
Bank holiday|A day when banks don't process standard transfers.
Before tax|The amount you earn before the state takes its part.
Beneficiary|The person or company you're paying.
BIC|A code that identifies the bank, not the account.
Bond|A loan you make to a government or a company. It pays you interest.
Booking date|The day a payment is recorded on your account.
Budget|The amount you plan to spend in a period.
Cash withdrawal|Taking banknotes out of a cash machine.
Cashback|A small part of what you paid, given back to you.
Category|A group of similar payments, such as groceries.
Chip|The small metal square on a card that keeps its data safe.
Claim|Asking your insurance to pay after something happened.
Close match|A name that is almost the same as the real one on the account.
Complaint|Telling the bank that something went wrong, so that it must answer.
Contactless|Paying by holding a card or phone near the machine.
Conversion|Changing money from one currency to another.
Credit card|A card you use now and pay back later.
Credit limit|The most you can owe on a credit card.
Credit transfer|Another name for sending money to an account.
Crypto|Digital currencies with extreme price changes. You could lose everything.
Currency|The money of a country, such as euros or pounds.
Daily limit|The most you can spend or send in one day.
Debit card|A card that takes the money from your account at once.
Debt adviser|A person who helps you organise what you owe.
Deposit guarantee|A protection that returns your money if a bank fails, up to €100,000 in the European Union.
Digital SIM|A SIM card inside the phone, with no plastic. Also called eSIM.
Direct debit|A permission you give a company to take money from your account.
Dispute|Asking your bank to check a card payment and try to get the money back.
Diversify|To spread money over many investments, so one bad result hurts less.
Dividend|Part of the profit that a company pays to its owners.
Easy access|Savings you can take out at any time.
Emergency cash|Money you can collect abroad when your card is lost.
Emerging markets|Countries with economies that are still developing.
ETF|A fund you can buy and sell on a stock exchange, like a share.
Excess|The part of a claim you pay yourself.
Exchange rate|How much of one currency you get for another.
Fee|The price of a service.
Fixed rate|A rate that stays the same until the end.
Fixed savings|Money you leave for a set time, at a rate that doesn't change.
Fraud|Tricking someone to take their money.
Freeze|Switching a card off for a while. You can undo it.
Fund|A basket that holds many investments. You buy a small piece of it.
IBAN|The full number of your account, which people use to pay you.
Identity document|A passport, identity card or residence permit.
Income|Money that comes in, such as a salary.
Index|A list that measures a group of investments, such as large companies.
Instalment|One of several payments for the same purchase or loan.
Instant transfer|A transfer that arrives in seconds, at any time of any day.
Insurance|You pay a small amount regularly, and it pays if something bad happens.
Interest|Money you earn on savings, or pay on a loan.
Investor profile|How much risk makes sense for you, from your own answers.
Joint account|An account that belongs to two or more people.
Key information|A short page about an investment: what it is, its risks and its costs.
Late fee|A price for paying after the date.
Limit|The most you can spend, send or withdraw.
Limit price|The highest price you agree to pay for a share.
Local currency|The money used in the country where you are.
Magnetic strip|The dark line on the back of a card, read by older machines.
Mandate|The permission behind a direct debit.
Merchant|A shop or company that takes payments.
Minimum payment|The smallest part of a credit card bill you must pay.
Money market fund|A fund that makes very short loans. It moves little.
Mortgage|A loan to buy a home. The home is the guarantee.
Name check|A check that the name you typed fits the IBAN.
Notary|A legal expert who makes a sale or a contract official.
Ombudsman|An independent person who settles complaints for free.
One-time card|A virtual card that stops working after one purchase.
Overdraft|Spending more than you have in the account.
Passcode|The 6 digits that open the app.
Payday|The day your salary arrives.
Payee|Another word for the person or company you're paying.
Payment link|A web address that lets someone pay you.
Phishing|A fake message that tries to steal your codes or money.
PIN|The 4 digits you use with your card.
Pocket money|A regular amount a parent gives a child.
Portfolio|All your investments together.
Pot|Money put aside for one goal, without another account.
Power of attorney|A legal document that lets someone act for you.
Proof of account|A document that shows the account is yours.
QR code|A square pattern that a phone can read.
Rebalance|To bring your mix of investments back to your plan.
Reference|A number or text that tells a company which bill you're paying.
Refund|Money a shop gives back.
Renewal|When an insurance starts again for another year.
Repeating payment|A fixed amount you send regularly. Some banks call it a standing order.
Risk level|How much the value can move, from 1, the calmest, to 7.
Roaming|Using your phone plan in another country.
Rounding up|Paying the next whole euro and saving the difference.
Routing number|The 9 digits that identify a bank in the United States.
Sanctions|Rules that forbid payments to some people, companies or countries.
Savings rate|How much interest your savings earn in a year.
Scam|A trick to make you pay or share a code.
Security code|The 3 digits you need to pay online by card.
Sent back|A transfer that returns because the other bank couldn't use it.
SEPA|The system that makes euro payments between European countries work like payments at home.
Share|A small part of one company.
Shared costs|What people who live together pay for together.
Sort code|The 6 digits that identify a bank branch in the United Kingdom.
Standard transfer|A transfer that takes 1 working day.
Statement|A list of everything that came in and went out in a period.
Subscription|A service you pay for regularly.
Term|How long fixed savings last.
Transaction|Any movement of money in or out.
Trusted contact|A person you marked as safe to pay.
Valuation|An expert's opinion of what a home is worth.
Variable rate|A rate that can go up or down.
Virtual card|A card that exists only in the app.
Volatility|How much and how often a price goes up and down.
Withholding tax|Tax the bank takes from your interest and gives to the state.
Working day|Any day from Monday to Friday that isn't a bank holiday.
Yearly rate|What borrowing costs in one year, as a percentage.`;
export const GLOSSARY = G.split('\n').map((l) => l.split('|'));
export function Glossary() { const f = useF({ q: '' }), l = GLOSSARY.filter((x) => plain(x[0]).includes(plain(f.q.trim()))); return <Screen title="Word list" sub={`${GLOSSARY.length} words, in one sentence each.`}><Field label="Find a word" type="search" value={f.q} onInput={(v) => f.set({ q: v })} />{l.length ? <Card><dl class="gl">{l.map(([w, d]) => <div key={w}><dt>{w}</dt><dd>{d}</dd></div>)}</dl></Card> : <Empty text="This word isn't in the list."><Btn onClick={() => go('ask', { q: `What does ${f.q} mean?` })}>Ask Plainly</Btn></Empty>}</Screen>; }
export const Accessible = () => <Screen title="Accessibility" sub="Plainly should work for everyone."><Card><h2>What works</h2><ul class="list"><li>Text can grow to twice its size</li><li>Every button is large and has a clear name</li><li>Everything works with a keyboard</li><li>Colors have strong contrast, and never carry meaning alone</li><li>Movement stops if your phone asks for less of it</li></ul></Card><Card><h2>What we know isn't perfect</h2><ul class="list"><li>This is a prototype. It has not been tested with every screen reader.</li><li>It is in English only.</li></ul></Card><Btn onClick={() => go('display')}>Text size and display</Btn><Btn kind="second" onClick={() => go('write')}>Report a problem</Btn></Screen>;
// ---------- Tours (HELP-2) ----------
const TOURS = {
  send: ['Send money for the first time', [['Choose the person', 'Press the name of the person you want to pay.', 'Practice friend'], ['Type the amount', 'Press the amount to fill it in. This is practice, so nothing moves.', '€10.00'], ['Check everything', 'You always see the name, the amount and the fee before anything goes.', 'I checked it'], ['Confirm', 'The button says exactly what will happen.', 'Send €10.00 (practice)']]],
  freeze: ['Freeze and unfreeze a card', [['Open Cards', 'It is at the bottom of the screen, in the middle.', 'Cards'], ['Press Freeze card', 'Your card stops working at once. Nobody can pay with it.', 'Freeze card (practice)'], ['Undo it', 'When you find your card, press Unfreeze and confirm it is you.', 'Unfreeze card (practice)']]],
  scam: ['Spot a scam call', [['The phone rings', '"This is your bank. Your money is in danger." What do you do?', 'Hang up'], ['Check in the app', 'If we are not calling you, Home says so in red.', 'Look at Home'], ['Call someone you trust', 'Use a number you already know, never the one that called.', 'I understand']]],
  find: ['Find an old payment', [['Open Search', 'It is at the top of Home.', 'Search'], ['Type a word', 'A shop, a person or an amount.', 'Café'], ['Open the payment', 'You see the date, the place and what you can do.', 'Practice Café, €3.20']]],
};
export const Tours = () => <Screen title="Guided tours" sub="Learn by doing. All amounts are for practice."><Rows>{Object.entries(TOURS).map(([k, t]) => <Row key={k} icon="Play" name={t[0]} note={plural(t[1].length, 'step')} onClick={() => go('tour', { id: k })} />)}</Rows></Screen>;
export function Tour({ id }) { const f = useF({ step: 0 }), T = TOURS[id], s = T[1][f.step]; return s ? <Screen title={s[0]} step={[f.step + 1, T[1].length]}><Card tone="soft"><p class="note">Practice</p><p class="lead" style={{ margin: 0 }}>{s[1]}</p></Card><Btn onClick={() => f.set({ step: f.step + 1 })}>{s[2]}</Btn></Screen> : <Done title="Well done" actions={<><Btn onClick={() => go({ send: 'send', freeze: 'cards', scam: 'scam-help', find: 'search' }[id])}>Now for real</Btn><Btn kind="second" onClick={() => go('tours')}>Another tour</Btn></>}><p>That was "{T[0]}". No money moved.</p></Done>; }

// ---------- Prototype options and Try a situation ----------
const line = (id, icon, title, text, run, why) => ({ id, icon, title, text, run, why });
export const situations = () => {
  const s = S(), card = s.cards.find((c) => c.status === 'active' && !c.virtual && !c.credit) || s.cards.find((c) => c.status === 'active'), home = () => go('home'), N = s.id === 'nina';
  return [
    line(1, 'ArrowDownLeft', 'Money arrives from Amélie', '€25.00, for lunch', () => { act(() => { const t = addTx({ name: 'Amélie Laurent', amt: 2500, cat: 'transfer', type: 'transfer', person: N ? 'amelie' : undefined, ref: 'Lunch' }); notify({ kind: 'in', title: 'You received €25.00', text: 'From Amélie Laurent: Lunch', go: ['tx', { id: t.id }] }); }); home(); }),
    line(2, 'CreditCard', 'A card payment is declined', 'See why, and fix it', () => { act(() => { const c = card, frozen = c.frozen, short = !frozen && c.regions.Asia, r = frozen ? 'frozen' : short ? 'funds' : 'region', amt = short ? -(s.accounts.main.bal + 1240) : -3200; const t = addTx({ name: 'Kyoto Paper', amt, status: 'declined', reason: r, region: 'Asia', cat: 'shopping', type: 'card', card: c.last4, place: 'Online, Japan', raw: 'KYOTO PAPER CO' }); notify({ kind: 'sec', title: `${eur(-amt)} was declined`, text: `Kyoto Paper. ${{ frozen: 'Your card is frozen.', funds: "You're €12.40 short for this payment.", region: 'Your card is switched off for Asia.' }[r]} Nothing was taken.`, go: r === 'frozen' ? ['cards'] : r === 'funds' ? ['add-money'] : ['region-trip', { region: 'Asia', card: c.id }], action: { frozen: 'Unfreeze my card', funds: 'Add money', region: 'Allow Asia' }[r], attention: true, ref: 'region' }); }); home(); }, !card && 'You have no working card right now.'),
    line(3, 'ShieldAlert', 'A suspicious purchase needs checking', '€349.00 in Warsaw', () => { startCheck(); home(); }, s.check && !s.check.answer ? 'A purchase is already waiting for your answer.' : !card && 'You have no working card right now.'),
    line(4, 'PhoneOff', 'A caller claims to be from Plainly', 'See how Home warns you', () => { act(() => { s.call = true; }); home(); }, s.call && 'The warning is already on Home.'),
    line(5, 'WifiOff', root.offline ? 'The internet comes back' : 'The internet drops', root.offline ? 'Switch it back on' : 'Money actions stop, the rest works', () => { act((x, r) => { r.offline = !r.offline; r.offAt = '10:30'; if (!r.offline) toast('You are back online.'); }); }),
    line(6, 'Briefcase', 'Payday arrives', '€2,940.00 from Musée du Canal', () => { act(() => { const { t, put } = salaryIn(); s.payday = '2027-04-27'; s.paid = true; notify({ kind: 'in', title: 'Your salary arrived', text: `€2,940.00 from Musée du Canal. A week early, for this demo.${put ? ` ${eur(put)} went to your pots.` : ''}`, go: ['tx', { id: t.id }] }); }); home(); }, !N ? "Alex's employer isn't set up. Try it with Nina." : s.paid && 'The salary already arrived.'),
    line(7, 'ReceiptText', 'A bill is higher than usual', 'Energy asks for €38.00 more', () => { act(() => higherBill()); home(); }, !N ? 'Alex has no bills yet. Try it with Nina.' : s.situations.bill && 'The energy bill is already higher.'),
    line(9, 'TrendingUp', 'Share prices fall by 12%', 'See how a calm warning looks', () => { fallNow(); go('invest'); }, !s.invest.log.length ? 'There are no investments yet. Buy a fund first, or try it with Nina.' : s.invest.fell && 'Prices already fell.'),
    line(10, 'Landmark', 'A loan payment fails', 'See how Plainly helps', () => { missLoan(loans()[0]); home(); }, !loans().length ? 'There is no loan. Try it with Nina.' : loans()[0].missed && 'The payment already failed.'),
    line(8, 'Smartphone', 'The phone is lost', 'Sign in on another phone', () => { act((x, r) => { s.situations.phone = true; s.devices = [{ id: 'this', name: 'New phone', where: 'Brussels', last: 'Now' }, { id: 'lost', name: 'Lost phone', where: 'Brussels', last: 'Today, 09:50', lost: true }, ...s.devices.filter((d) => d.id === 'tablet')]; r.signed = false; r.newPhone = true; r.known = []; r.nav = [{ r: 'home', p: {}, f: {} }]; }); }, s.situations.phone && 'The phone was already lost.'),
  ];
};
export const runSituation = (x) => { if (x.why) return ask({ title: 'Not available right now', text: `${x.why} You can reset the prototype to start again.`, ok: 'Close', mid: 'Reset the prototype' }).then((y) => y === 'mid' && reset()); x.run(); };
export const reset = () => ask({ title: 'Start again?', text: 'Every change you made is removed, and Nina\'s account goes back to how it was.', ok: 'Reset the prototype', cancel: 'Keep my changes' }).then((y) => { if (y) { resetAll(true); root.signed = true; toast('The prototype is as good as new.'); } });
export const Situations = () => <Screen title="Try a situation" sub="Each one plays a scripted event, so you can see how Plainly reacts."><Rows>{situations().map((x) => <Row key={x.id} icon={x.icon} name={x.title} note={x.why || x.text} onClick={() => runSituation(x)} />)}</Rows><Btn kind="second" icon="RotateCcw" onClick={reset}>Reset everything</Btn></Screen>;
export function ResetPage() { return <Screen title="Reset the prototype" sub="Every change you made is removed, and Nina's account goes back to how it was."><Btn icon="RotateCcw" onClick={reset}>Reset the prototype</Btn><Btn kind="ghost" onClick={back}>Keep my changes</Btn></Screen>; }
// What the visitor needs to use the prototype. Nothing here describes the project itself: that belongs outside the app
export function Prototype() {
  const s = S(); return <Screen title="Prototype options" sub="Plainly is a fictitious bank. Everything here is invented, and what you do stays in this browser."><Rows><Row icon="Play" name="Try a situation" note="Fraud alert, declined card and more" onClick={() => go('situations')} /><Row icon="Plus" name={s.id === 'alex' ? 'Go back to Nina' : 'Create an account'} note={s.id === 'alex' ? 'The ready-made customer' : 'See how a new customer starts'} onClick={() => (s.id === 'alex' ? enterNina() : act((x, r) => { r.open = r.open || { v: 2, step: 0, a: {} }; r.open.on = true; }))} /><Row icon="RotateCcw" name="Reset the prototype" onClick={reset} /></Rows></Screen>;
}
// Free licenses ask for these credits (CC BY, MIT, OFL), so they stay in the app
const CREDITS = [['Postcodes', 'GeoNames, Creative Commons Attribution 4.0 (CC BY 4.0)'], ['Address formats', "Google's public address data, through google-i18n-address, BSD license"], ['Phone number formats', "libphonenumber-js, MIT license, made from Google's public phone data"], ['Typeface', 'Plainly Sans, made from Atkinson Hyperlegible Next, SIL Open Font License 1.1'], ['Icons', 'Lucide, ISC license'], ['The assistant learned word meanings from', 'all-MiniLM-L6-v2 by sentence-transformers, Apache License 2.0, and wink-embeddings-sg-100d, MIT license, made from GloVe'], ['Example questions for the assistant', 'BANKING77 by PolyAI (CC BY 4.0) and CLINC150 by Clinc (CC BY 3.0). Plainly learned from them which words people use. The questions themselves are not in the app.']];
export const Licenses = () => <Screen title="Licenses" sub="Plainly uses these free materials."><Card>{CREDITS.map(([k, v]) => <KV key={k} k={k} v={v} />)}</Card></Screen>;
