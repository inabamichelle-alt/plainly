import { useState } from 'preact/hooks';
import { S, accName, cash, unit, act, go, back, swap, m, matchTx, catInfo, allSpendCats, isSpendCat, statement, toast, copy, confirmYou, ask, useF, addTx, notify, offlineStop, spending, period, prevPeriod, ownPart, counts, leave, later, spendParts, closeModal } from '../store.js';
import { Screen, Card, Row, Rows, H2, Btn, LinkBtn, Note, Icon, TxRow, Bar, Empty, Field, Chips, Choices, KV, Proto, Iban, Switch, Done, eur, shareText, promptFor, pickOne, statusWord, view, NoReal, Err, Why } from '../ui.jsx';
import { day, longDay, shortDate, TODAY, NOW, addDays, diffDays, monthName, showIban, plural, parseAmount, uid, addWorking, lastDay, list, localTime } from '../lib.js';
import { RATES, HISTORY_START, SHOPS } from '../data.js';
import { makePdf, saveFile } from '../pdf.js';
import { canSplit, COSTS } from '../credit.js';
import { accountLine } from '../world.js';

const groupDays = (txs) => { const g = []; for (const t of txs) { const d = t.ts.slice(0, 10); if (g.length && g[g.length - 1][0] === d) g[g.length - 1][1].push(t); else g.push([d, [t]]); } return g; };
export const DayList = ({ txs, n = 25 }) => { const [k, set] = useState(n); return <>{groupDays(txs.slice(0, k)).map(([d, l]) => <section class="sec" key={d}><h3>{day(d)}</h3><Rows>{l.map((t) => <TxRow t={t} key={t.id} />)}</Rows></section>)}{txs.length > k && <Btn kind="second" onClick={() => set(k + 40)}>Show more</Btn>}</>; };
export const shareAccount = (a) => shareText('Account details', `Account holder: ${a.holder}\nIBAN: ${showIban(a.iban)}\nBIC: PLNYBEB1`);
const IbanHelp = () => <Why label="What is an IBAN?" text="It's the full number of your account. People and companies use it to pay you. It's safe to share it with people you know." />;

export function Account({ acc }) {
  const s = S(), a = s.accounts[acc] || s.accounts.main, list = s.txs.filter((t) => t.acc === a.id), pend = list.filter((t) => t.status === 'pending').reduce((x, t) => x - t.amt, 0);
  return <Screen title={a.name} sub={a.with ? `You and ${a.with} can both see and use this money.` : undefined}>
    <Card tone="soft"><p>Available now</p><div class="sum" style={{ '--big': '42px', '--n': Math.max(m(a.bal).length, 7) }}>{m(a.bal)}</div>{pend > 0 && <p>{m(pend)} is on its way and already taken off.</p>}<KV k="IBAN" v={<Iban iban={a.iban} />} onCopy={() => copy(showIban(a.iban), 'IBAN')} /></Card>
    {a.frozenByLaw && <Note kind="warn" title="Part of this account is blocked by law"><p>A court asked us to block payments out. Money can still come in, and your card pays for food and medicine up to €1,200.00 a month. Contact the court named in your letter, reference 2027-B-114.</p><LinkBtn onClick={() => act(() => { a.frozenByLaw = false; })}>End this example</LinkBtn></Note>}
    <div class="chips"><Btn small icon="Send" onClick={() => go('send', { from: a.id })}>Send</Btn><Btn small kind="second" onClick={() => go('add-money', { to: a.id })}>Add money</Btn><Btn small kind="second" onClick={() => go('move', { from: a.id })}>Move</Btn></div>
    <Rows>{a.id === 'main' && <Row icon="Minus" name="Overdraft" note={s.over.on ? `On, up to ${eur(s.over.limit)}` : 'Off. Go a little below zero, if you choose to'} onClick={() => go('overdraft')} />}{a.id === 'shared' && <Row icon="Users" name="Manage the shared account" note="Who paid what, cards, alerts, rules" onClick={() => go('shared')} />}<Row icon="IdCard" name="Account details" note="IBAN, BIC, share" onClick={() => go('account-details')} /><Row icon="FileText" name="Statements and documents" onClick={() => go('documents', { acc: a.id })} /><Row icon="Pencil" name="Rename this account" onClick={() => promptFor({ title: 'Rename this account', label: 'Name', value: a.name, max: 30, hint: 'Up to 30 characters', check: (v) => (!v.trim() ? 'Type a name.' : '') }).then((r) => r && act(() => { a.name = r.v; toast('Name saved.'); }))} /></Rows>
    <H2 action="Search and filter" onAction={() => go('transactions', { acc: a.id })}>Transactions</H2>
    {list.length ? <DayList txs={list} n={15} /> : <Empty text="Payments in and out of this account will appear here."><Btn onClick={() => go('add-money', { to: a.id })}>Add money</Btn></Empty>}
    <Proto items={[['Account blocked by law', () => act(() => { a.frozenByLaw = true; })]]} />
  </Screen>;
}
export function Transactions({ acc = 'all', q = '', cat, dir = 'all', from }) {
  const s = S(), f = useF({ q, acc, dir, when: from || 'all', cat: cat || '', more: false });
  const range = { all: null, month: ['2027-03-01', TODAY], last: ['2027-02-01', '2027-02-28'], three: ['2026-12-19', TODAY] }[f.when];
  let txs = s.txs.filter((t) => (f.acc === 'all' || t.acc === f.acc) && (f.dir === 'all' || (f.dir === 'in' ? t.amt > 0 : t.amt < 0)) && (!range || (t.ts.slice(0, 10) >= range[0] && t.ts.slice(0, 10) <= range[1])) && (!f.cat || (t.parts ? t.parts.some((p) => p.cat === f.cat) : t.cat === f.cat)) && matchTx(t, f.q));
  const on = [f.q && `"${f.q}"`, f.dir !== 'all' && (f.dir === 'in' ? 'Money in' : 'Money out'), f.when !== 'all' && { month: 'This month', last: 'February', three: 'Last three months' }[f.when], f.acc !== 'all' && accName(f.acc), f.cat && catInfo(f.cat)[0]].filter(Boolean);
  const clear = () => f.set({ q: '', dir: 'all', when: 'all', acc: 'all', cat: '' });
  const sum = txs.filter((t) => ['done', 'pending', 'returned'].includes(t.status)).reduce((a, t) => a + t.amt, 0);
  return <Screen title="Transactions">
    <Field label="Search" hint="Name, amount, note or category" type="search" value={f.q} onInput={(v) => f.set({ q: v })} />
    <Chips label="Money in or out" value={f.dir} onPick={(v) => f.set({ dir: v })} items={[['all', 'All'], ['in', 'Money in'], ['out', 'Money out']]} />
    <LinkBtn icon="SlidersHorizontal" aria-expanded={f.more} onClick={() => f.set({ more: !f.more })}>{f.more ? 'Fewer filters' : 'More filters'}</LinkBtn>
    {f.more && <><p class="lab">When</p><Chips label="When" value={f.when} onPick={(v) => f.set({ when: v })} items={[['all', 'Any time'], ['month', 'This month'], ['last', 'February'], ['three', 'Last three months']]} />{(s.accounts.shared || s.credit) && <><p class="lab">Account</p><Chips label="Account" value={f.acc} onPick={(v) => f.set({ acc: v })} items={[['all', 'All'], ['main', s.accounts.main.name], s.accounts.shared && ['shared', s.accounts.shared.name], s.credit && ['credit', 'Credit card']].filter(Boolean)} /></>}
      <Btn kind="second" small onClick={() => pickOne('Category', [['', 'All categories'], ...Object.entries(allSpendCats()).map(([k, c]) => [k, c[0]])], f.cat).then((v) => v !== false && f.set({ cat: v }))}>Category: {f.cat ? catInfo(f.cat)[0] : 'All'}</Btn></>}
    <p aria-live="polite">{plural(txs.length, 'transaction')}{on.length ? <>. Showing: {on.join(', ')}. Total {m(sum, true)}.</> : '.'}{on.length > 0 && <> <LinkBtn onClick={clear}>Clear</LinkBtn></>}</p>
    {txs.length ? <DayList txs={txs} key={on.join()} /> : <Empty text={on.length ? `Nothing found with: ${on.join(', ')}.` : 'Your payments will appear here.'}>{on.length ? <Btn onClick={clear}>Clear filters</Btn> : <Btn onClick={() => go('add-money')}>Add money</Btn>}</Empty>}
    {txs.length > 0 && s.id === 'nina' && <p class="note">Your history here starts in September 2026. For older payments, open <LinkBtn onClick={() => go('documents')}>your statements</LinkBtn></p>}
  </Screen>;
}
export function Tx({ id }) {
  const s = S(), t = s.txs.find((x) => x.id === id);
  if (!t) return <Screen title="We couldn't find that payment"><Btn onClick={() => go('home')}>Go to Home</Btn></Screen>;
  const cat = catInfo(t.cat), card = s.cards.find((c) => c.last4 === t.card), spend = isSpendCat(t.cat), out = t.amt < 0, d = t.ts.slice(0, 10), orig = t.refundOf && s.txs.find((x) => x.id === t.refundOf), refund = s.txs.find((x) => x.refundOf === t.id), wire = s.wires.find((x) => x.tx === t.id || (t.returnOf && x.tx === t.returnOf)), age = diffDays(d, TODAY);
  const set = (o, msg) => act(() => { Object.assign(t, o); msg && toast(msg); });
  const recat = async () => {
    const c = await pickOne('Choose a category', Object.entries(allSpendCats()).map(([k, v]) => [k, v[0]]), t.cat); if (!c) return;
    const same = s.txs.filter((x) => x.name === t.name && x.id !== t.id).length;
    const all = same ? await ask({ title: `Change every payment at ${t.name}?`, text: `There are ${same} others. Future ones will follow too.`, ok: 'Change all', mid: 'Only this one', cancel: 'Cancel' }) : 'mid';
    if (!all) return; act(() => { for (const x of all === true ? s.txs.filter((y) => y.name === t.name) : [t]) x.cat = c; if (all === true) s.shopRules[t.name] = c; toast(`Category changed to ${catInfo(c)[0]}.`); });
  };
  const status = { done: t.type === 'transfer' && out ? 'Arrived' : 'Completed', pending: t.type === 'transfer' ? `On its way. Arrives by ${longDay(t.arrives || addWorking(TODAY, 1))}` : "On its way. The shop hasn't taken the final amount yet.", declined: 'Declined. No money left your account.', returned: 'Sent back to you', refused: 'Refused by the other bank. The money is back in your account.', released: 'Never completed. The money is available again.' }[t.status];
  return <Screen title={t.name} sub={t.raw && t.raw !== t.name.toUpperCase() ? `Shown by the shop as ${t.raw}` : undefined}>
    <div class="sum" style={{ '--big': '46px', '--n': Math.max(m(t.amt, true).length, 7) }}>{m(t.amt, true)}</div>
    {t.status === 'pending' && t.type === 'card' && <Note icon="Clock" title="Amount may change"><p>The shop has reserved this amount. If it's never taken, you get it back after 7 days.</p></Note>}
    {t.status === 'released' && <Note icon="Info" title="This payment was never completed"><p>The shop reserved {m(-t.amt)} but didn't take it. After 7 days it became available again.</p></Note>}
    {t.status === 'declined' && <Note kind="warn" title="This payment was declined"><p>{{ contactless: 'It was above the €50.00 limit for contactless. Next time, put the card in the machine and use your PIN.', region: `Your card is switched off for ${t.region}.`, frozen: 'Your card was frozen.', funds: 'There was not enough money in the account.', limit: 'It was above your credit limit.', suspicious: 'We stopped it because it looked unusual, and you told us it wasn\'t you.', max: 'It was above the maximum you set.' }[t.reason] || 'The shop can try again.'} Nothing was taken.</p>{t.reason === 'region' && (card?.regions[t.region] ? <p>Your card works in {t.region} now. The shop can try again.</p> : <div class="chips"><Btn small onClick={() => go('region-trip', { region: t.region, card: card?.id, to: s.trips.find((x) => x.id === t.trip)?.to })}>Allow {t.region} for this trip only</Btn><Btn small kind="second" onClick={() => go('card-where', { id: card?.id })}>Allow it always</Btn></div>)}{t.reason === 'frozen' && <Btn small onClick={() => go('cards')}>Go to my card</Btn>}{t.reason === 'limit' && <div class="chips"><Btn small onClick={() => go('credit-early')}>Pay part of the bill now</Btn><Btn small kind="second" onClick={() => go('credit-limit')}>See my limit</Btn></div>}{t.reason === 'funds' && <Btn small onClick={() => go('add-money')}>Add money</Btn>}</Note>}
    {t.double && !t.doubleOk && <Note icon="Info" title="Looks like a double payment. Is it?"><p>{t.name} charged {m(-t.amt)} twice within 2 minutes.</p><div class="chips"><Btn small onClick={() => go('dispute', { id: t.id, why: 'double' })}>Yes, report it</Btn><Btn small kind="second" onClick={() => act(() => s.txs.forEach((x) => { if (x.double) x.doubleOk = true; }))}>No, it's fine</Btn></div></Note>}
    {orig && <Note icon="RotateCcw" title={`Refund for ${longDay(orig.ts)}`}><p>It lowers your {catInfo(orig.cat)[0]} total in the month it arrived.</p><LinkBtn onClick={() => go('tx', { id: orig.id })}>See the purchase</LinkBtn></Note>}
    {refund && <Note icon="RotateCcw" title={`Refunded on ${longDay(refund.ts)}`}><p>{m(refund.amt, true)} came back to your account.</p><LinkBtn onClick={() => go('tx', { id: refund.id })}>See the refund</LinkBtn></Note>}
    {t.returnOf && (wire ? <Note icon="RotateCcw" title={wire.st === 'cancelled' ? 'You cancelled this transfer' : 'Your transfer came back'}><LinkBtn onClick={() => go('transfer', { id: wire.id })}>See what happened</LinkBtn></Note> : <Note icon="RotateCcw" title="Returned: the account is closed"><p>Your transfer to {t.name} came back in full. No fee.</p><LinkBtn onClick={() => go('tx', { id: t.returnOf })}>See the original transfer</LinkBtn></Note>)}
    {t.dcc && <Note title="The shop converted this to euros"><p>It chose the rate. With the Plainly rate, {cash(t.dcc.cur, t.dcc.n)} would have cost {eur(t.dcc.fair)}. You paid {eur(-t.amt - t.dcc.fair)} more.</p><p>Next time, choose to pay in {RATES[t.dcc.cur][3]}.</p></Note>}
    {t.mix && <Note icon="Coins" title="Paid from two currencies"><p>{cash(t.mix[2], t.mix[0])} came from your {RATES[t.mix[2]][3]}. They ran out, so the other {cash(t.mix[2], t.mix[1])} came from your euros.</p></Note>}
    {t.own && <Note icon="ArrowLeftRight" title="Between your own accounts"><p>It came from your account at {t.own}, so it isn't counted as income or spending.</p></Note>}
    {t.recall && <Note icon="Clock" title="We asked for the money back"><p>The other bank has until {longDay(addWorking(TODAY, 10))} to answer. This isn't guaranteed.</p></Note>}
    <Card>
      <KV k="Date and time" v={t.paidOn ? `Paid on ${longDay(t.paidOn).split(' ')[0]}, arrived ${day(d).toLowerCase()}` : `${day(d)}, ${localTime(t)}${t.tz ? ` in ${t.tz[0]}` : ''}`} />{t.tz && <KV k="In Brussels" v={t.ts.slice(11, 16)} />}<KV k="Status" v={status} />
      {t.due && t.due !== d && <KV k="Due date" v={`${longDay(t.due)}. It was taken on the next working day.`} />}
      <KV k="Category" v={t.parts ? t.parts.map((p) => `${catInfo(p.cat)[0]} ${eur(p.amt)}`).join(', ') : cat[0]} edit="Change" onEdit={spend && !t.parts ? recat : undefined} />
      {t.fx && <><KV k={`In ${RATES[t.fx[0]][3]}`} v={cash(t.fx[0], Math.round(t.fx[1] * unit(t.fx[0])))} /><KV k="Rate and fee" v={`€1.00 = ${RATES[t.fx[0]][0]}${RATES[t.fx[0]][1]}. No fee.`} /></>}
      {t.conv && <><KV k="You converted" v={`${cash(t.conv.from, t.conv.pay)} to ${cash(t.conv.to, t.conv.get)}`} /><KV k="Fee, included" v={eur(t.conv.fee)} /></>}{t.firstAmt && <KV k="First amount" v={`${m(t.firstAmt)}. The final amount was ${m(t.amt)}.`} />}
      {t.card && <KV k="Card" v={`${card?.name || 'Card'} ending in ${t.card}`} />}{t.by && <KV k="Paid by" v={t.by} />}{t.place && <KV k="Place" v={t.place} />}{t.ref && <KV k="Message or reference" v={t.ref} />}<KV k="Account" v={accName(t.acc)} />
    </Card>
    {t.split && <SplitStatus t={t} />}
    <H2>Your notes</H2><Rows><Row icon="Pencil" name={t.note || 'Add a note'} note={t.note ? 'Your note' : 'You can search for it later'} onClick={() => promptFor({ title: 'Note', label: 'Your note', value: t.note || '', max: 140 }).then((r) => r && set({ note: r.v }, 'Note saved.'))} />
      <Row icon="Tag" name={(t.tags || []).join(', ') || 'Add tags'} note={t.tags?.length ? 'Your tags' : 'For example: gift, work'} onClick={() => promptFor({ title: 'Tags', label: 'Tags, with a comma between them', value: (t.tags || []).join(', '), max: 60 }).then((r) => r && set({ tags: r.v.split(',').map((x) => x.trim()).filter(Boolean) }, 'Tags saved.'))} />
      <Row icon="Image" name={t.receipt ? 'Receipt added' : 'Add a photo of the receipt'} note={t.receipt ? 'Tap to see it or remove it' : 'A sample photo is used here'} onClick={() => (t.receipt ? view(() => <><h2 id="mt" tabIndex={-1}>Receipt</h2><Card class="receipt"><strong>{t.name}</strong><p>{day(d)}</p><p>Total {eur(Math.abs(t.amt))}</p><p class="note">Sample photo</p></Card><Btn kind="second" onClick={() => { set({ receipt: false }, 'Receipt removed.'); closeIt(); }}>Remove</Btn><Btn kind="ghost" onClick={closeIt}>Close</Btn></>) : set({ receipt: true }, 'Sample receipt added.'))} /></Rows>
    <H2>What you can do</H2><Rows>
      {wire && !t.returnOf && <Row icon="Globe" name="Follow this transfer" note="Each step, with its time" onClick={() => go('transfer', { id: wire.id })} />}
      {out && t.type === 'transfer' && t.person && <Row icon="Send" name="Send again" onClick={() => go('send', { person: t.person })} />}
      {out && t.type === 'transfer' && ['done', 'pending'].includes(t.status) && <Row icon="Share2" name="Share confirmation" note="Proof that you paid" onClick={() => go('confirmation', { id: t.id })} />}
      {out && t.out && !t.wire && !t.recall && t.status === 'done' && <Row icon="RotateCcw" name="Ask for it back" note="Sent to the wrong person?" onClick={() => go('recall', { id: t.id })} />}
      {out && spend && !t.split && t.type === 'card' && ['done', 'pending'].includes(t.status) && s.people.length > 0 && <Row icon="Split" name="Split this purchase" note="Ask others for their part" onClick={() => go('split', { id: t.id })} />}
      {spend && t.type === 'card' && out && !t.split && <Row icon="SlidersHorizontal" name={t.parts ? 'Undo the division' : 'Divide between categories'} onClick={() => (t.parts ? set({ parts: null }, 'Back to one category.') : go('divide', { id: t.id }))} />}
      {s.credit && canSplit(t) && <Row icon="Split" name="Pay in parts" note={`3 parts cost nothing extra. ${COSTS}`} onClick={() => go('part-new', { id: t.id })} />}{t.parted && <Row icon="Split" name="You pay this in parts" onClick={() => go('part', { id: s.credit.plans.find((x) => x.tx === t.id)?.id })} />}
      {t.type === 'dd' && !t.refunded && <Row icon="RotateCcw" name="Get this money back" note={age <= 56 ? `No reason needed until ${longDay(addDays(d, 56))}` : 'More than 8 weeks ago'} onClick={() => go('dd-back', { id: t.id })} />}
      {spend && <Row icon={t.excluded ? 'Eye' : 'EyeOff'} name={t.excluded ? 'Count this again' : "Don't count this"} note={t.excluded ? 'It is left out of your spending' : 'Leave it out of your spending and budget'} onClick={() => set({ excluded: !t.excluded }, t.excluded ? 'Counted again.' : 'Left out of your spending.')} />}
      <Row icon="Flag" name="Report a problem" note="I don't recognise it, wrong amount, didn't arrive" onClick={() => go('report-tx', { id: t.id })} />
    </Rows>
  </Screen>;
}
const closeIt = () => closeModal(false);
const SplitStatus = ({ t }) => <Card><h2>Split with {plural(t.split.parts.length - 1, 'person', 'people')}</h2>{t.split.parts.map((p) => <div class="mini-line" key={p.name}><span>{p.me ? 'Your part' : p.name}</span><span><strong>{m(p.amt)}</strong> {p.me ? '' : { open: 'asked', paid: 'paid', declined: 'declined' }[p.status]}</span></div>)}<p class="note">Only your part counts in your spending.</p></Card>;

export function ReportTx({ id }) {
  const t = S().txs.find((x) => x.id === id), dd = t.type === 'dd', tr = t.type === 'transfer';
  return <Screen title="What's the problem?" sub={`${t.name}, ${eur(Math.abs(t.amt))}, ${day(t.ts).toLowerCase()}`}><Rows>
    <Row icon="ShieldAlert" name="I don't recognise this" note="Check first, then block and get your money back" onClick={() => go('unknown-tx', { id })} />
    <Row icon="ReceiptText" name="Wrong amount" onClick={() => go(dd ? 'dd-back' : tr ? 'recall' : 'dispute', { id, why: 'amount' })} />
    <Row icon="Clock" name="Didn't arrive" note={tr ? 'The person says they have no money yet' : 'An item or service never came'} onClick={() => go(tr ? 'not-arrived' : dd ? 'dd-back' : 'dispute', { id, why: 'missing' })} />
    <Row icon="MessageCircle" name="Something else" onClick={() => go(t.type === 'cash' ? 'dispute' : 'complaint', { id, why: 'cash', about: t.name })} /></Rows></Screen>;
}
export function UnknownTx({ id }) {
  const s = S(), t = s.txs.find((x) => x.id === id), card = s.cards.find((c) => c.last4 === t.card);
  const same = s.txs.filter((x) => x.name === t.name).length;
  return <Screen title="Let's check it together"><Card><KV k="The shop's own name" v={t.raw || t.name} /><KV k="What we know" v={`${t.name}${t.place ? ', ' + t.place : ''}`} /><KV k="You've paid here" v={plural(same, 'time')} /></Card>
    <Btn onClick={() => { toast('Good. Nothing was changed.'); back(); }}>I recognise it now</Btn>
    <Btn kind="danger" onClick={() => go(t.type === 'dd' ? 'dd-back' : t.type === 'transfer' ? 'emergency' : 'fraud-tx', { id })}>I didn't make this payment</Btn><p class="note">For a payment you didn't make, the money is returned by the end of the next working day. We look into any question afterwards.</p></Screen>;
}
export function NotArrived({ id }) {
  const t = S().txs.find((x) => x.id === id);
  return <Screen title={t.status === 'pending' ? 'It is still on its way' : 'The other bank has the money'}><p>{t.status === 'pending' ? `It should arrive by ${longDay(t.arrives || addWorking(TODAY, 1))}. Please don't send it again.` : `It arrived at the other bank on ${longDay(t.ts)}. Ask the person to check the account with this IBAN.`}</p><Btn onClick={() => go('confirmation', { id })}>Share the proof of payment</Btn><Btn kind="second" onClick={() => go('recall', { id })}>Ask for it back</Btn></Screen>;
}
export function Confirmation({ id }) {
  const s = S(), t = s.txs.find((x) => x.id === id), p = s.people.find((x) => x.id === t.person), w = s.wires.find((x) => x.tx === id), rows = [['From', s.accounts[t.acc]?.holder || s.accounts.main.holder], ['To', t.name], ...(p?.iban ? [['IBAN', showIban(p.iban)]] : []), ...(w ? [['Account', accountLine(w)], ['They receive', cash(w.q.to, w.q.get)]] : []), ['Amount', eur(-t.amt)], ['Date', `${longDay(t.ts, true)}, ${t.ts.slice(11, 16)}`], ['Message', t.ref || 'None'], ['Status', t.status === 'pending' ? 'On its way' : 'Arrived'], ['Reference', 'PLN-' + t.id.slice(-6).toUpperCase()]];
  return <Screen title="Proof of payment"><Card>{rows.map(([k, v]) => <KV key={k} k={k} v={v} />)}</Card><Btn icon="Share2" onClick={() => shareText('Proof of payment', rows.map((r) => r.join(': ')).join('\n') + '\nPrototype, not a real bank')}>Share</Btn><Btn kind="second" icon="Download" onClick={() => saveFile('plainly-proof-of-payment.pdf', makePdf('Proof of payment', rows.map((r) => r.join(': '))))}>Download a sample PDF</Btn></Screen>;
}
export function Recall({ id }) {
  const s = S(), t = s.txs.find((x) => x.id === id), f = useF({ step: 0 });
  if (f.done) return <Done title="We've asked for it back" tone="wait" actions={<Btn onClick={() => go('tx', { id })}>Back to the payment</Btn>}><p>{t.name}'s bank has until {longDay(addWorking(TODAY, 10))} to answer. We'll send you a message as soon as we know.</p></Done>;
  return <Screen title={`Ask for ${eur(-t.amt)} back?`}><p>We'll contact the other bank today. They have to ask {t.name}.</p><Note title="This isn't guaranteed"><p>{t.name} has to agree. It can take up to 10 working days. There's no fee.</p></Note><Btn onClick={() => { act(() => { t.recall = true; f.set({ done: true, step: 1 }); }); }}>Ask for it back</Btn><Btn kind="ghost" onClick={back}>Not now</Btn></Screen>;
}
export function Divide({ id }) {
  const t = S().txs.find((x) => x.id === id), tot = -t.amt, f = useF({ a: '', cat: 'shopping' }), p = parseAmount(f.a), rest = p.cents ? tot - p.cents : tot;
  return <Screen title="Divide between categories" sub={`${t.name}, ${eur(tot)}`}><Btn kind="second" onClick={() => pickOne('Second category', Object.entries(allSpendCats()).filter(([k]) => k !== t.cat).map(([k, v]) => [k, v[0]]), f.cat).then((c) => c && f.set({ cat: c }))}>Second category: {catInfo(f.cat)[0]}</Btn>
    <Field label={`Amount for ${catInfo(f.cat)[0]}`} pre="€" inputmode="decimal" value={f.a} onInput={(v) => f.set({ a: v })} /><Card><div class="mini-line"><span>{catInfo(t.cat)[0]}</span><strong>{eur(Math.max(rest, 0))}</strong></div><div class="mini-line"><span>{catInfo(f.cat)[0]}</span><strong>{eur(p.cents || 0)}</strong></div><div class="mini-line"><span>Together</span><strong>{eur(Math.max(rest, 0) + (p.cents || 0))}</strong></div></Card>
    <Btn why={!p.cents ? p.error : rest <= 0 ? `The parts must add up to ${eur(tot)}. Type less than that.` : null} onClick={() => { act(() => { t.parts = [{ cat: t.cat, amt: rest }, { cat: f.cat, amt: p.cents }]; }); toast('Divided.'); back(); }}>Save</Btn></Screen>;
}
// ---------- Adding money, moving, details, documents ----------
export function AddMoney({ to = 'main' }) {
  const s = S(), f = useF({ step: 0, how: '', amt: s.id === 'alex' ? '50' : '100', fail: false }), a = s.accounts[to] || s.accounts.main, p = parseAmount(f.amt);
  if (f.done) return f.failed ? <Done tone="stop" title="The other bank refused the card" actions={<><Btn onClick={() => f.set({ step: 1, how: 'transfer', done: false, failed: false })}>Use a transfer instead</Btn><Btn kind="second" onClick={() => f.set({ step: 1, done: false, failed: false, fail: false })}>Try the card again</Btn></>}><p>No money moved. The bank of that card said no, and it doesn't tell us why. They can explain it to you.</p></Done>
    : <Done title={`${eur(f.cents)} added`} actions={<Btn onClick={() => go('home')}>Go to Home</Btn>}><p>Your {a.name.toLowerCase()} now has {m(a.bal)}.</p></Done>;
  if (f.step === 1 && f.how === 'transfer') return <Screen title="Send a transfer to this account" sub="Use these details in your other bank's app."><Card><KV k="Account holder" v={a.holder} onCopy={() => copy(a.holder, 'Name')} /><KV k="IBAN" v={<Iban iban={a.iban} />} onCopy={() => copy(showIban(a.iban), 'IBAN')} /><KV k="BIC" v="PLNYBEB1" onCopy={() => copy('PLNYBEB1', 'BIC')} /></Card><IbanHelp /><Btn icon="Share2" onClick={() => shareAccount(a)}>Share all</Btn><p class="note">Usually under 10 seconds. A standard transfer takes 1 working day.</p></Screen>;
  if (f.step === 1) return <Screen title="How much do you want to add?" sub={`To your ${a.name.toLowerCase()}, from the example card ending in 0002. No fee.`}><div class="big"><Field label="Amount" pre="€" inputmode="decimal" value={f.amt} onInput={(v) => f.set({ amt: v, dirty: true })} /></div>{p.read && <p>We read this as <strong>{eur(p.cents)}</strong>.</p>}<Chips label="Quick amounts" value={f.amt} onPick={(v) => f.set({ amt: v })} items={[['50', '€50'], ['100', '€100'], ['200', '€200']]} />
    <Btn why={!p.cents ? p.error : p.cents > 200000 ? 'The most you can add by card is €2,000.00 at a time. Use a transfer for more.' : null} onClick={async () => { if (offlineStop()) return; if (f.fail) return f.set({ done: true, failed: true }, true); act(() => { addTx({ acc: a.id, name: 'Added by card', amt: p.cents, cat: 'topup', type: 'topup', ref: 'Card ending in 0002' }); s.notifs.forEach((n) => { if (n.id === 'w1') { n.done = true; n.attention = false; } }); }); f.set({ done: true, cents: p.cents }, true); }}>{p.cents ? `Add ${eur(p.cents)}` : 'Add money'}</Btn>
    <Proto items={[['The card is refused', () => f.set({ fail: !f.fail }), f.fail]]} /></Screen>;
  return <Screen title="Add money" sub={`To your ${a.name.toLowerCase()}`}><Rows><Row icon="Landmark" name="Transfer from another bank" note="Any amount. No fee." onClick={() => f.set({ how: 'transfer', step: 1 })} /><Row icon="CreditCard" name="With a card" note="Up to €2,000.00, at once. No fee." onClick={() => f.set({ how: 'card', step: 1 })} /><Row icon="HandCoins" name="Ask someone to pay you" note="With a request, a link or a QR code" onClick={() => go('request')} /></Rows><p class="note">Plainly has no branches, so cash and cheques aren't possible.</p></Screen>;
}
export function AccountDetails() {
  const s = S(), accs = Object.values(s.accounts), [all, set] = useState(false), show = all ? accs : accs.slice(0, 1);
  return <Screen title="Account details" sub="Give these to anyone who wants to pay you.">{show.map((a) => <Card key={a.id}><h2>{a.name}</h2><KV k="Account holder" v={a.holder} onCopy={() => copy(a.holder, 'Name')} /><KV k="IBAN" v={<Iban iban={a.iban} />} onCopy={() => copy(showIban(a.iban), 'IBAN')} /><KV k="BIC, the bank's own code" v="PLNYBEB1" onCopy={() => copy('PLNYBEB1', 'BIC')} /><Btn icon="Share2" onClick={() => shareAccount(a)}>Share all</Btn></Card>)}
    {accs.length > 1 && !all && <Btn kind="second" onClick={() => set(true)}>See all accounts</Btn>}<IbanHelp /><Rows><Row icon="FileText" name="Statements and documents" note="Also proof of account" onClick={() => go('documents')} /></Rows></Screen>;
}
export function Documents({ acc = 'main' }) {
  const s = S(), f = useF({ q: '' }), months = s.id === 'nina' ? ['2027-03', '2027-02', '2027-01', '2026-12', '2026-11', '2026-10', '2026-09'] : ['2027-03'];
  const hit = (x) => x.toLowerCase().includes(f.q.toLowerCase()), docs = s.docs.filter((d) => hit(d.name + d.type)), st = months.filter((x) => hit('statement ' + monthName(x)));
  return <Screen title="Statements and documents" sub="Kept here for 10 years."><Field label="Search documents" type="search" value={f.q} onInput={(v) => f.set({ q: v })} />
    <H2>Proof of account</H2><Rows><Row icon="IdCard" name="Make a proof of account" note="For an employer or a landlord" onClick={() => go('proof')} /></Rows>
    <H2 action="Choose a period" onAction={() => go('statement', { acc, custom: true })}>Statements</H2>{st.length ? <Rows>{st.map((x) => <Row key={x} icon="FileText" name={monthName(x)} note={x === '2027-03' ? 'So far, until today' : 'Statement'} onClick={() => go('statement', { acc, ym: x })} />)}</Rows> : <p>No statement matches.</p>}
    {S().invest.log.length > 0 && <><H2>Investments</H2><Rows><Row icon="FileText" name="Investment documents" note="Yearly summary, tax and orders" onClick={() => go('invest-docs')} /></Rows></>}
    <H2>Contracts and changes</H2>{docs.length ? <Rows>{docs.map((d) => <Row key={d.id} icon="FileText" name={d.name} note={`${d.type}, ${shortDate(d.date)}`} onClick={() => go('doc', { id: d.id })} />)}</Rows> : <p>No document matches.</p>}
    <p class="note">You can also find messages about price changes here.</p></Screen>;
}
export function Doc({ id }) {
  const d = S().docs.find((x) => x.id === id), body = { Contract: ['You can use your account, cards and transfers in euros.', 'The account has no monthly fee.', 'You can change your mind within 14 days, at no cost.', 'You can close the account at any time, free of charge.', 'We tell you 2 months before any change.'], 'Price change': ['No price changes for you in 2027.', 'The full price list is in My account, Limits and prices.'], Interest: ['Interest on your savings account in 2026: €187.40.', 'Interest on fixed savings in 2026: €0.00, because it is paid at the end.', 'Tax withheld: €0.00 in this example.', 'The real tax depends on your country. Keep this document for your tax declaration.'], 'Yearly summary': ['Fees you paid in 2026: €0.00.', 'Interest you paid in 2026: €128.04, on your loan.'] }[d.type] || d.lines;
  return <Screen title={d.name} sub={`${d.type}, ${longDay(d.date, true)}`}><Card><p class="lab">In short</p><ul class="list">{body.map((b) => <li key={b}>{b}</li>)}</ul></Card><Btn icon="Download" onClick={() => saveFile('plainly-document.pdf', makePdf(d.name, body))}>Download a sample PDF</Btn></Screen>;
}
export function Statement({ acc = 'main', ym = '2027-03', custom }) {
  const s = S(), f = useF({ from: ym + '-01', to: ym === '2027-03' ? TODAY : `${ym}-${lastDay(+ym.slice(0, 4), +ym.slice(5))}`, acc, all: false });
  const early = f.from < HISTORY_START && s.id === 'nina', bad = !f.from || !f.to || f.from > f.to, st = bad ? null : statement(f.acc, f.from, f.to > TODAY ? TODAY : f.to);
  const lines = st && [`${s.accounts[f.acc].holder}   ${showIban(s.accounts[f.acc].iban)}`, `Opening balance: ${eur(st.open)}`, `Money in: ${eur(st.inn)}`, `Money out: ${eur(st.out)}`, `Closing balance: ${eur(st.close)}`, '', ...st.items.map((t) => `${t.ts.slice(0, 10)}   ${t.name}   ${eur(t.amt, true)}`)];
  return <Screen title={custom ? 'Statement for a period' : monthName(ym)} sub={s.accounts[f.acc].name}>
    {custom && <><Field label="From" type="date" min="2020-01-01" max={TODAY} value={f.from} onInput={(v) => f.set({ from: v })} /><Field label="To" type="date" max={TODAY} value={f.to} onInput={(v) => f.set({ to: v })} /></>}
    {s.accounts.shared && <Chips label="Account" value={f.acc} onPick={(v) => f.set({ acc: v })} items={[['main', s.accounts.main.name], ['shared', s.accounts.shared.name]]} />}
    {bad && <Err>The first date must be before the last one.</Err>}{early && <Note title="History starts in September 2026"><p>Older payments aren't part of this prototype. The statement starts on 1 September 2026.</p></Note>}
    {st && <><Card><div class="mini-line"><span>Opening balance</span><strong>{m(st.open)}</strong></div><div class="mini-line"><span>Money in</span><strong>{m(st.inn, true)}</strong></div><div class="mini-line"><span>Money out</span><strong>{m(st.out)}</strong></div><hr class="hr" /><div class="mini-line"><strong>Closing balance</strong><strong>{m(st.close)}</strong></div></Card>
      <Btn icon="Download" onClick={() => saveFile('plainly-statement.pdf', makePdf('Account statement', lines))}>Download a sample PDF</Btn>
      {st.items.length ? <><H2>{plural(st.items.length, 'transaction')}</H2><Rows>{(f.all ? st.items : st.items.slice(0, 8)).map((t) => <TxRow key={t.id} t={t} showDay />)}</Rows>{st.items.length > 8 && !f.all && <Btn kind="second" onClick={() => f.set({ all: true })}>Show all</Btn>}</> : <p>No transactions in this period.</p>}</>}
  </Screen>;
}
export function Proof() {
  const s = S(), f = useF({ bal: false, acc: 'main' }), a = s.accounts[f.acc], rows = [`${a.holder} holds account ${showIban(a.iban)} at Plainly.`, 'BIC: PLNYBEB1', `Date: ${longDay(TODAY, true)}`, ...(f.bal ? [`Balance: ${eur(a.bal)}`] : [])];
  return <Screen title="Proof of account">{s.accounts.shared && <Chips label="Account" value={f.acc} onPick={(v) => f.set({ acc: v })} items={[['main', s.accounts.main.name], ['shared', s.accounts.shared.name]]} />}<Switch label="Show my balance" note="Off is enough for most employers and landlords" on={f.bal} onChange={(v) => f.set({ bal: v })} /><Card>{rows.map((r) => <p key={r}>{r}</p>)}<p class="note">Prototype, not a real bank</p></Card><Btn icon="Download" onClick={() => saveFile('plainly-proof-of-account.pdf', makePdf('Proof of account', rows))}>Download a sample PDF</Btn><Btn kind="second" icon="Share2" onClick={() => shareText('Proof of account', rows.join('\n'))}>Share as text</Btn></Screen>;
}
