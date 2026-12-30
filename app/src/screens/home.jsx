import { useState } from 'preact/hooks';
import { mc, inEur, fxTotal, potsTotal, savedTotal, here, elsewhere, S, root, hid, act, go, m, total, afterBills, spending, period, prevPeriod, catInfo, matchTx, upcoming, useF, toast, helpGo, allSpendCats, session, notify, done } from '../store.js';
import { TopBar, Screen, Card, Row, Rows, H2, Btn, LinkBtn, Note, Icon, TxRow, Bar, Empty, Field, Proto, eur, plain } from '../ui.jsx';
import { day, longDay, TODAY, shortDate, plural, lev } from '../lib.js';
import { FEATURES } from '../find.js';
import { bankNote } from './link.jsx';
import { list as words } from '../lib.js';

const fit = (txt) => ({ '--n': Math.max(txt.length, 7) }); // very large amounts shrink, never "…" (HOME-E6)
export const Attention = ({ all }) => {
  const s = S(), items = attention();
  const shown = all ? items : items.slice(0, 3);
  if (!items.length) return null;
  return <section class="sec"><H2>Needs attention</H2>{shown.map((n) => <Card key={n.id} tone={n.kind === 'sec' ? 'warnish' : ''}><Row plainRow icon={n.icon} name={hid(n.title)} note={hid(n.text)} /><Btn kind="second" small onClick={() => { act(() => { const x = s.notifs.find((y) => y.id === n.id); if (x) x.read = true; }); openNotif(n); }}>{n.action}</Btn></Card>)}
    {!all && items.length > 3 && <LinkBtn onClick={() => go('messages')}>See {items.length - 3} more</LinkBtn>}</section>;
};
const ORDER = { sec: 0, out: 0.5, request: 1, bills: 2, budget: 3 };
const ICON = { sec: 'ShieldAlert', request: 'HandCoins', bills: 'ReceiptText', budget: 'ChartColumn', in: 'ArrowDownLeft', out: 'ArrowUpRight', doc: 'FileText', card: 'CreditCard', save: 'PiggyBank' };
const ACT = { sec: 'Check it now', request: 'Answer', bills: 'See the bills', budget: 'See my budget', doc: 'Add money', card: 'See what to do', save: 'See it', in: 'See it', out: 'See it' };
export const notifIcon = (k) => ICON[k] || 'Bell';
export const attention = () => S().notifs.filter((n) => n.attention && !n.done).sort((a, b) => (ORDER[a.kind] ?? 5) - (ORDER[b.kind] ?? 5)).map((n) => ({ ...n, icon: ICON[n.kind] || 'Bell', action: n.action || ACT[n.kind] || 'Open' }));
export const openNotif = (n) => {
  const s = S(), [r, p = {}] = n.go || ['messages'];
  const find = (f) => { const t = s.txs.find(f); if (t) go('tx', { id: t.id }); else go('transactions', { acc: 'main' }); };
  if (r === 'tx-declined') find((t) => t.status === 'declined'); else if (r === 'tx-refund') find((t) => t.refundOf); else if (r === 'tx-name') find((t) => t.name === p.name && t.amt > 0); else go(r, p);
};

// Always near the top, so that nobody has to look for where to set a budget (HOME-7). Simple view keeps Home short, and My account opens budgets there
function BudgetCard() {
  const s = S(), sp = spending(period().from), l = Object.entries(s.budgets), plan = l.reduce((a, [, b]) => a + b, 0), used = l.reduce((a, [c]) => a + (sp.by[c] || 0), 0), left = plan - used, over = l.filter(([c, b]) => (sp.by[c] || 0) > b).length;
  return <section class="sec"><Card><h2>Your budgets</h2>{l.length ? <><p style={{ margin: 0 }}>{left >= 0 ? <><strong>{m(left)}</strong> left of the {m(plan)} you planned</> : <><strong>{m(-left)}</strong> more than the {m(plan)} you planned</>}{over > 0 ? `. You spent more than planned in ${plural(over, 'category', 'categories')}.` : '.'}</p><Bar part={used / plan} label={`${Math.round((used / plan) * 100)}% of your budgets used`} /></> : <p style={{ margin: 0 }}>Choose how much you want to spend on food, shopping and more.</p>}<Btn kind="second" small icon={l.length ? 'SlidersHorizontal' : 'Plus'} onClick={() => go('budget')}>{l.length ? 'See or change budgets' : 'Create a budget'}</Btn></Card></section>;
}
export function Home() {
  const s = S(), a = s.accounts, t = m(s.street ? a.main.bal : total()), ab = afterBills(), empty = !s.txs.length, simple = root.prefs.simple;
  const latest = s.txs.slice(0, simple ? 3 : 5), sp = spending(period().from);
  const blocks = {
    attention: <Attention key="a" />,
    bills: !empty && <section class="sec" key="b"><Card tone="soft"><h2>After your bills</h2><p class="lead" style={{ margin: 0 }}><strong>{m(ab.left)}</strong> {ab.payday ? `until payday, ${longDay(ab.payday)}` : 'for the next 30 days'}</p><p class="note">{ab.bills.length ? `${plural(ab.bills.length, 'payment')} already counted, ${m(ab.sum)} in total.` : 'No bills are due before then.'}</p><LinkBtn onClick={() => go('after-bills')}>See the bills</LinkBtn><LinkBtn onClick={() => go('bill-new')}>Set up a bill</LinkBtn></Card></section>,
    latest: <section class="sec" key="l"><H2 action={empty ? null : 'See all'} onAction={() => go('transactions', { acc: 'all' })}>Latest transactions</H2>{empty ? <Empty text="Your payments will appear here. Add money to get started."><Btn onClick={() => go('add-money')}>Add money</Btn><LinkBtn onClick={() => go('examples')}>See an example of a busy month</LinkBtn></Empty> : <Rows>{latest.map((x) => <TxRow t={x} key={x.id} showDay />)}</Rows>}</section>,
    spending: !empty && <section class="sec" key="s"><H2>Spending this month</H2><Card><p class="lead" style={{ margin: 0 }}>You spent <strong>{m(sp.total)}</strong> {period().label}.</p>{Object.entries(sp.by).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([c, v]) => <div key={c}><div class="mini-line"><span>{catInfo(c)[0]}</span><strong>{m(v)}</strong></div><Bar part={v / sp.total} label={`${catInfo(c)[0]}, ${Math.round(v / sp.total * 100)}% of your spending`} /></div>)}<Btn kind="second" small onClick={() => go('spending')}>See all spending</Btn></Card></section>,
  };
  return <div class="screen hero-top">
    <div class="hero"><TopBar tab home />
      <div><h1 class="say" tabIndex={-1}>Hello {s.details.preferred}, you have</h1><div class="sumline"><div class="sum" style={fit(t)}>{t}</div><button class="link" onClick={() => act(() => { s.hidden = !s.hidden; })} aria-pressed={s.hidden}><Icon n={s.hidden ? 'Eye' : 'EyeOff'} s={22} />{s.hidden ? 'Show amounts' : 'Hide'}</button></div>
        {a.shared && !s.street && <p>Includes {a.shared.broken ? 'no amount from your shared account, because it can\'t be loaded' : `${m(a.shared.bal)} you share with ${a.shared.with}`}.</p>}{s.banks.length > 0 && !s.street && <p>At Plainly {m(here())}, at other banks {m(elsewhere())}.</p>}</div>
      <div class="acts four">{[['Send', 'Send', 'send'], ['Request', 'HandCoins', 'request'], ['Add money', 'Plus', 'add-money'], ['Card', 'CreditCard', 'cards']].map(([l, i, r]) => <button key={r} class="act" onClick={() => go(r)}><Icon n={i} s={26} />{l}</button>)}</div>
    </div>
    {s.call && <Note kind="warn" icon="PhoneOff" title="We are not calling you right now. Hang up."><p>Plainly never asks for your passcode, or asks you to move money to keep it safe.</p><Btn kind="danger" small onClick={() => go('scam-help')}>Get help now</Btn></Note>}
    {s.manual && <Note title="We're checking your photo"><p>This takes up to 1 working day. You can already use your account.</p></Note>}
    {a.main.bal <= 0 && !empty && <Note title={a.main.bal < 0 ? `Your main account is ${eur(a.main.bal)}` : 'Your main account is at €0.00'}><p>You can add money at any time. There is no fee.</p><Btn small onClick={() => go('add-money')}>Add money</Btn>{s.id === 'nina' && <LinkBtn onClick={() => go('reset')}>Or reset the prototype</LinkBtn>}</Note>}
    {!simple && !s.homeHide.includes('budgets') && <BudgetCard />}
    <section class="sec"><h2 class={simple ? 'sr' : ''}>Your accounts</h2><Rows>{Object.values(a).filter((x) => !s.street || x.id === 'main').map((x) => <Row key={x.id} icon={x.id === 'shared' ? 'Users' : 'Wallet'} name={x.name} note={x.broken ? 'Last known amount, today at 09:15. Not in the total.' : x.id === 'shared' ? `With ${x.with}` : 'Yours only'} right={m(x.bal)} onClick={() => go('account', { acc: x.id })} />)}
        {!s.street && <>{Object.keys(s.cur).length > 0 && <Row icon="Coins" name="Other currencies" note={words(Object.entries(s.cur).map(([c, x]) => mc(c, x.bal)))} right={m(fxTotal())} onClick={() => go('currencies')} />}{(s.pots.length > 0 || s.save.open || s.fixed.length > 0) && <Row icon="PiggyBank" name="Savings and pots" note={words([s.pots.length && plural(s.pots.length, 'pot'), (s.save.open || s.fixed.length) && 'savings'].filter(Boolean))} right={m(potsTotal() + savedTotal())} onClick={() => go('grow')} />}
          {s.banks.map((b) => <Row key={b.id} icon="Building2" name={b.name} note={bankNote(b)} right={m(b.accs.reduce((x, y) => x + y.bal, 0))} onClick={() => go('bank', { id: b.id })} />)}{s.young && <Row icon="School" name={`${s.young.first}'s account`} note={s.young.st === 'wait' ? 'Waiting for the other parent' : 'Not in your total'} right={s.young.st === 'open' ? m(s.young.bal) : undefined} onClick={() => go('young')} />}<Row icon="Plus" name="Add an account" note="Currency, pot, savings, child, other bank" onClick={() => go('add-account')} /></>}</Rows>{a.shared?.broken && <Btn kind="second" small onClick={() => act(() => { a.shared.broken = false; toast('Shared account loaded.'); })}>Try again</Btn>}</section>
    {empty && <section class="sec"><H2>Three first steps</H2><Rows><Row icon="Plus" name="Add money" note="By transfer or by card" onClick={() => go('add-money')} /><Row icon="CreditCard" name="Order a card" note="Your virtual card works already" onClick={() => go('cards')} /><Row icon="BookOpen" name="Look around" note="Short tours, with practice amounts" onClick={() => go('tours')} /></Rows></section>}
    {simple ? <>{blocks.attention}{blocks.latest}</> : s.homeOrder.filter((k) => !s.homeHide.includes(k)).map((k) => blocks[k])}
    {!simple && !empty && <Btn kind="second" icon="SlidersHorizontal" onClick={() => go('home-edit')}>Arrange Home</Btn>}
    {s.id === 'alex' && <LinkBtn onClick={() => go('prototype')}>Go back to Nina's account</LinkBtn>}
  </div>;
}
const BL = { attention: 'Needs attention', bills: 'After your bills', latest: 'Latest transactions', spending: 'Spending this month' };
export function HomeEdit() {
  const s = S(), o = s.homeOrder;
  const move = (i, d) => act(() => { const n = [...o]; [n[i], n[i + d]] = [n[i + d], n[i]]; s.homeOrder = n; });
  return <Screen title="Arrange Home" sub="Move a section up or down, or hide it. Your total and accounts always stay near the top.">
    <Rows><div class="kv"><span class="txt"><strong>Your budgets</strong><span class="note">{s.homeHide.includes('budgets') ? 'Hidden' : 'Shown at the top'}</span></span><span class="chips"><button class="chipbtn" aria-label={`${s.homeHide.includes('budgets') ? 'Show' : 'Hide'} Your budgets`} onClick={() => act(() => { s.homeHide = s.homeHide.includes('budgets') ? s.homeHide.filter((x) => x !== 'budgets') : [...s.homeHide, 'budgets']; })}>{s.homeHide.includes('budgets') ? 'Show' : 'Hide'}</button></span></div></Rows>
    <Rows>{o.map((k, i) => <div class="kv" key={k}><span class="txt"><strong>{BL[k]}</strong><span class="note">{s.homeHide.includes(k) ? 'Hidden' : 'Shown'}</span></span><span class="chips"><button class="chipbtn" onClick={() => (i ? move(i, -1) : toast('It is already first.'))} aria-label={`Move ${BL[k]} up`}>Up</button><button class="chipbtn" onClick={() => (i < o.length - 1 ? move(i, 1) : toast('It is already last.'))} aria-label={`Move ${BL[k]} down`}>Down</button><button class="chipbtn" aria-label={`${s.homeHide.includes(k) ? 'Show' : 'Hide'} ${BL[k]}`} onClick={() => act(() => { s.homeHide = s.homeHide.includes(k) ? s.homeHide.filter((x) => x !== k) : [...s.homeHide, k]; })}>{s.homeHide.includes(k) ? 'Show' : 'Hide'}</button></span></div>)}</Rows>
    <Btn onClick={() => go('home')}>Done</Btn><Btn kind="second" onClick={() => act(() => { s.homeOrder = ['attention', 'bills', 'latest', 'spending']; s.homeHide = []; toast('Home is back to standard.'); })}>Back to standard</Btn>
    <Proto items={[!!s.accounts.shared && ["A balance can't be loaded", () => { act(() => { s.accounts.shared.broken = true; }); go('home'); }], ['A very large balance', () => { act(() => { s.accounts.main.bal += 98765432100; }); toast('Reset brings the normal amount back.'); go('home'); }], ['No regular payday', () => { act(() => { s.payday = null; }); go('home'); }]]} />
  </Screen>;
}
export const AddAccount = () => { const s = S(); return <Screen title="Add an account" sub="All of these have no monthly fee."><Rows><Row icon="PiggyBank" name="Pot" note="Put money aside for something" onClick={() => go('pot-new')} /><Row icon="Percent" name="Savings account" note="Earn interest, take money out at any time" onClick={() => go('savings')} /><Row icon="Lock" name="Fixed savings" note="A higher rate, for 6 to 24 months" onClick={() => go('fixed-new')} /><Row icon="Coins" name="Another currency" note="Pounds, dollars and 5 more" onClick={() => go('currency-open')} /></Rows><H2>With others</H2><Rows><Row icon="Users" name="Shared account" note={s.accounts.shared ? `You have one with ${s.accounts.shared.with}` : 'For home costs, with someone you trust'} onClick={() => go('shared-open')} /><Row icon="School" name="Account for your child" note="Ages 10 to 17" onClick={() => go('young')} /></Rows><H2>From somewhere else</H2><Rows><Row icon="Building2" name="Account at another bank" note="See it here, next to the rest" onClick={() => go('banks')} /></Rows></Screen>; };
export function AfterBills() {
  const s = S(), ab = afterBills();
  return <Screen title={`${m(ab.left)} after your bills`} sub={ab.payday ? `This is what's left in your main account until payday, ${longDay(ab.payday)}.` : 'This covers the next 30 days, because we see no regular payday.'}>
    <Card><div class="mini-line"><span>In your main account</span><strong>{m(s.accounts.main.bal)}</strong></div><div class="mini-line"><span>Bills before then</span><strong>{m(-ab.sum)}</strong></div><hr class="hr" /><div class="mini-line"><strong>Left for you</strong><strong>{m(ab.left)}</strong></div></Card>
    {ab.bills.length ? <Rows>{ab.bills.map((b) => <Row key={b.id} icon={b.kind === 'dd' ? 'ReceiptText' : 'Repeat'} name={b.name} note={longDay(b.date)} right={m(-b.amt)} onClick={() => (b.kind === 'dd' ? go('mandate', { id: b.ref }) : go('planned', { id: b.ref }))} />)}</Rows> : <Empty text="No bills are due before then." />}
    <Btn kind="second" onClick={() => go('bills')}>See the next 30 days</Btn>
    <p class="note">Payments still on their way are already taken off. Your shared account isn't included.</p>
  </Screen>;
}
export function Search() {
  const s = S(), f = useF({ q: '' }), q = f.q.trim(), words = plain(q).split(/\s+/).filter(Boolean);
  const hit = (t) => words.every((w) => plain(t).includes(w));
  const feats = q ? FEATURES.filter((x) => hit(x[0] + ' ' + x[3])) : FEATURES.slice(0, 6), people = q ? s.people.filter((p) => hit(p.name)) : [], tx = q ? s.txs.filter((t) => matchTx(t, q)) : [];
  const close = q && !feats.length && !people.length && !tx.length ? FEATURES.map((x) => [Math.min(...(x[0] + ' ' + x[3]).toLowerCase().split(/\s+/).map((w) => lev(plain(q), plain(w)))), x]).filter((x) => x[0] <= 2).slice(0, 3).map((x) => x[1]) : [];
  return <Screen title="Search"><Field label="What are you looking for?" hint="A shop, a person, an amount, or something to do" type="search" value={f.q} onInput={(v) => f.set({ q: v })} />
    <div class="sec" aria-live="polite">
      {feats.length > 0 && <><H2>{q ? 'Things you can do' : 'Often used'}</H2><Rows>{feats.slice(0, 6).map((x) => <Row key={x[0]} icon={x[4] || 'ChevronRight'} name={x[0]} onClick={() => go(x[1], x[2])} />)}</Rows></>}
      {people.length > 0 && <><H2>People</H2><Rows>{people.map((p) => <Row key={p.id} disc={p.name} name={p.name} onClick={() => go('person', { id: p.id })} />)}</Rows></>}
      {tx.length > 0 && <><H2 action={tx.length > 8 ? 'See all' : null} onAction={() => go('transactions', { acc: 'all', q })}>{plural(tx.length, 'transaction')}</H2><Rows>{tx.slice(0, 8).map((t) => <TxRow key={t.id} t={t} showDay />)}</Rows></>}
      {q && !feats.length && !people.length && !tx.length && <Empty text={`Nothing matches "${q}".`}>{close.length > 0 && <><p>Did you mean:</p>{close.map((x) => <LinkBtn key={x[0]} onClick={() => go(x[1], x[2])}>{x[0]}</LinkBtn>)}</>}<Btn onClick={() => go('ask', { q })}>Ask Plainly instead</Btn></Empty>}
      {q && (feats.length > 0 || tx.length > 0) && <LinkBtn icon="MessageCircle" onClick={() => go('ask', { q })}>Ask Plainly about "{q}"</LinkBtn>}
    </div></Screen>;
}
export function Examples() {
  const ex = [['ShoppingBasket', 'Example shop', 'Groceries', '−€32.40'], ['Briefcase', 'Example employer', 'Salary', '+€2,100.00'], ['Ticket', 'Example cinema', 'Leisure', '−€11.50']];
  return <Screen title="What a busy month looks like" sub="These are examples. They are not your payments."><Rows>{ex.map((x) => <Row key={x[1]} icon={x[0]} name={x[1]} note={`Example, ${x[2]}`} right={x[3]} />)}</Rows><Btn onClick={() => go('add-money')}>Add money</Btn></Screen>;
}
