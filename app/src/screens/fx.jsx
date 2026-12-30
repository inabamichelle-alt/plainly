// Other currencies (SDD page 5, CURR)
import { useEffect, useRef, useState } from 'preact/hooks';
import { S, act, go, m, mc, cash, toast, copy, ask, useF, addTx, notify, offlineStop, rateOf, inEur, fxTotal, unit, done, leave } from '../store.js';
import { Screen, Card, Row, Rows, H2, Btn, LinkBtn, Note, Icon, Empty, Field, Select, Chips, Choices, KV, Proto, Done, eur, shareText, Why } from '../ui.jsx';
import { day, longDay, shortDate, TODAY, NOW, addDays, uid, list } from '../lib.js';
import { CUR, nm, pre, rateText, parseIn, plainAmt, quote, quoteFor, history } from '../world.js';

export const Sym = ({ c }) => <span class="disc" aria-hidden="true">{c === 'EUR' ? '€' : pre(c)}</span>;
export const CurRow = ({ c, n, note, right, sub, onClick }) => <button type="button" class="row" onClick={onClick}><Sym c={c} /><span class="txt"><strong>{n}</strong>{note && <span class="note">{note}</span>}</span>{right && <span class="amt"><strong>{right}</strong>{sub && <span class="note">{sub}</span>}</span>}<Icon n="ChevronRight" s={20} w={2.6} /></button>;
const Cap = (t) => t[0].toUpperCase() + t.slice(1);
export const held = () => Object.keys(S().cur);
export const bal = (c) => (c === 'EUR' ? S().accounts.main.bal : S().cur[c]?.bal || 0);
export const curLog = (c, name, amt, ref) => { const s = S(); s.cur[c] ||= { bal: 0, log: [] }; s.cur[c].bal += amt; s.cur[c].log = [{ id: uid('c'), ts: `${TODAY}T${NOW}`, name, amt, ref }, ...s.cur[c].log]; };
export const convertNow = (q) => act((s) => {
  if (q.from === 'EUR') addTx({ name: `Converted to ${nm(q.to, 1)}`, amt: -q.pay, cat: 'fx', type: 'internal', conv: q }); else curLog(q.from, `Converted to ${nm(q.to, 1)}`, -q.pay);
  if (q.to === 'EUR') addTx({ name: `Converted from ${nm(q.from, 1)}`, amt: q.get, cat: 'fx', type: 'internal', conv: q }); else curLog(q.to, `Converted from ${nm(q.from, 1)}`, q.get);
  s.lastConv = q;
});

export function Currencies() {
  const s = S(), h = held();
  return <Screen title="Other currencies" sub={h.length ? `Worth ${m(fxTotal())} today.` : 'Hold and convert money without hidden costs.'}>
    {h.length ? <Rows>{h.map((c) => <CurRow key={c} c={c} n={Cap(nm(c, 1))} note={rateText('EUR', c)} right={mc(c, bal(c))} sub={m(inEur(c, bal(c)))} onClick={() => go('currency', { c })} />)}</Rows> : <Empty text="Currencies you open will appear here. Opening one has no fee." />}
    <Btn icon="ArrowLeftRight" onClick={() => go('convert')}>Convert money</Btn><Btn kind="second" icon="Plus" onClick={() => go('currency-open')}>Open a currency</Btn>
    <Rows><Row icon="Globe" name="Send money abroad" note="To 7 countries outside the euro area" onClick={() => go('abroad')} /><Row icon="Clock" name="Convert when a rate is reached" note={s.autos.length ? `${s.autos.length} set` : 'We do it for you on that day'} onClick={() => go('auto-convert')} /><Row icon="Bell" name="Rate alerts" note={s.rateAlerts.length ? `${s.rateAlerts.length} set` : 'Daily, or at a rate you choose'} onClick={() => go('rate-alerts')} /></Rows>
    <p class="note">Converting costs 0.5%, at least €0.50. The rate you see is the rate we use. All rates are examples.</p></Screen>;
}
export function CurrencyOpen() {
  const free = CUR.filter((c) => !S().cur[c]);
  return <Screen title="Open a currency" sub="It's ready at once. No fee.">{free.length ? <Rows>{free.map((c) => <CurRow key={c} c={c} n={Cap(nm(c, 1))} note={rateText('EUR', c)} onClick={() => { act((s) => { s.cur[c] = { bal: 0, log: [] }; }); toast(`${Cap(nm(c, 1))} are ready.`); leave(); go('currency', { c }); }} />)}</Rows> : <Empty text="You have every currency we offer." />}</Screen>;
}
export function Currency({ c }) {
  const s = S(), x = s.cur[c]; if (!x) return <Screen title="This currency is closed"><Btn onClick={() => go('currencies')}>See your currencies</Btn></Screen>;
  const down = s.fx?.[c] > history(c)[365].v, N = nm(c, 1);
  const close = async () => { if (x.bal > 0) { if (await ask({ title: `You still have ${cash(c, x.bal)}`, text: `Convert it to euros first. Then you can close ${N}.`, ok: 'Convert all to euros', cancel: 'Keep it open' })) go('convert', { from: c, to: 'EUR', a: plainAmt(c, x.bal) }); return; } if (await ask({ title: `Close ${N}?`, text: 'You can open it again at any time.', ok: `Close ${N}`, cancel: 'Keep it open' })) { act(() => { delete s.cur[c]; }); toast(`${Cap(N)} are closed.`); leave(); } };
  return <Screen title={Cap(N)}><Card tone="soft"><p>Available now</p><div class="sum" style={{ '--big': '42px', '--n': Math.max(mc(c, x.bal).length, 7) }}>{mc(c, x.bal)}</div><p>Worth {m(inEur(c, x.bal))} today, at {rateText('EUR', c)}.</p></Card>
    {down && <Note title={`You still have ${mc(c, x.bal)}`}><p>Its value in euros went down by {m(Math.round((x.bal / unit(c) / history(c)[365].v) * 100) - inEur(c, x.bal))}, because exchange rates move every day. You only lose or gain when you convert.</p></Note>}
    <div class="two"><Btn small icon="ArrowLeftRight" onClick={() => go('convert', x.bal ? { from: c, to: 'EUR' } : { to: c })}>Convert</Btn>{DETAILS[c] ? <Btn small kind="second" onClick={() => go('currency-details', { c })}>Get paid</Btn> : <Btn small kind="second" onClick={() => go('abroad')}>Send abroad</Btn>}</div>
    <Rows><Row icon="TrendingUp" name="How the rate has moved" note="1 week, 1 month, 1 year" onClick={() => go('rate', { c })} /><Row icon="X" name={`Close ${N}`} onClick={close} /></Rows>
    <H2>Money in and out</H2>{x.log.length ? <Rows>{x.log.map((l) => <Row key={l.id} icon={l.amt > 0 ? 'ArrowDownLeft' : 'ArrowUpRight'} name={l.name} note={[day(l.ts), l.ref].filter(Boolean).join('. ')} right={mc(c, l.amt, true)} />)}</Rows> : <Empty text={`Payments in ${N} will appear here.`} />}
    <Proto items={[DETAILS[c] && [`Receive ${cash(c, 5000)}`, () => { act(() => { curLog(c, 'Example company', 5000, 'Invoice 14'); notify({ kind: 'in', title: `You received ${cash(c, 5000)}`, text: 'From Example company. Convert it when you want.', go: ['currency', { c }] }); }); }], [s.fx?.[c] ? 'The value goes back to normal' : `The value of ${N} goes down`, () => act(() => { if (s.fx?.[c]) delete s.fx[c]; else s.fx = { ...s.fx, [c]: +(rateOf(c) * 1.04).toFixed(4) }; })]]} /></Screen>;
}
const DETAILS = { GBP: [['Sort code', '00-00-14'], ['Account number', '00204618']], USD: [['Routing number', '000000014'], ['Account number', '000000204618'], ['Account type', 'Checking']] };
export function CurrencyDetails({ c = 'GBP' }) {
  const s = S(), rows = [['Account holder', s.accounts.main.holder], ...DETAILS[c], ['Bank', 'Plainly, Brussels, Belgium'], ['BIC, for transfers from other countries', 'PLNYBEB1'], ['IBAN, for transfers from other countries', s.accounts.main.iban.match(/.{1,4}/g).join(' ')]];
  return <Screen title={`Get paid in ${nm(c, 1)}`} sub={`The money arrives in ${nm(c, 1)}. You decide when to convert it.`}><Chips label="Currency" value={c} onPick={(v) => go('currency-details', { c: v })} items={[['GBP', 'Pounds'], ['USD', 'Dollars']]} /><Card>{rows.map(([k, v]) => <KV key={k} k={k} v={v} onCopy={() => copy(v, k.replace(/,.*/, ''))} />)}</Card><Btn icon="Share2" onClick={() => shareText('Account details', rows.map((r) => r.join(': ')).join('\n'))}>Share all</Btn><p class="note">No fee to receive money. These numbers are invented and work nowhere.</p></Screen>;
}

// ---------- Converting ----------
// Two fields that follow each other: what the customer pays, and what comes out
export function TwoAmounts({ f, from, to, r, payLabel = 'You pay', getLabel = 'You get' }) {
  const src = f.side === 'get' ? to : from, p = parseIn(src, f.a), q = p.n ? (f.side === 'get' ? quoteFor(from, to, p.n, r) : quote(from, to, p.n, r)) : null, ty = (side) => (v) => f.set({ side, a: v, dirty: true });
  return { q, p, ui: <><div class="big"><Field label={payLabel} pre={pre(from)} inputmode={unit(from) === 1 ? 'numeric' : 'decimal'} placeholder="0" value={f.side === 'get' ? (q ? plainAmt(from, q.pay) : '') : f.a} onInput={ty('pay')} /></div><div class="big"><Field label={getLabel} pre={pre(to)} inputmode={unit(to) === 1 ? 'numeric' : 'decimal'} placeholder="0" value={f.side === 'get' ? f.a : q ? plainAmt(to, q.get) : ''} onInput={ty('get')} /></div>{!p.n && !p.empty && <p class="err" role="alert"><Icon n="TriangleAlert" s={22} /><span>{p.error}</span></p>}{p.read && p.n && <p>We read this as <strong>{cash(src, p.n)}</strong>.</p>}</> };
}
export const FeeLines = ({ q, r }) => <Card><div class="mini-line"><span>Fee</span><strong>{eur(q.fee)}</strong></div>{q.from !== q.to && <div class="mini-line"><span>We convert</span><strong>{q.from === 'EUR' ? eur(q.pay - q.fee) : `${cash(q.from, q.pay)}, less the fee`}</strong></div>}{q.from !== q.to && <div class="mini-line"><span>Example rate</span><strong>{rateText(q.from === 'EUR' ? 'EUR' : q.to === 'EUR' ? 'EUR' : q.from, q.to === 'EUR' ? q.from : q.to, r)}</strong></div>}</Card>;
export const Tiny = ({ q }) => (q && q.pct > 5 ? <Note title={`The fee is ${Math.min(q.pct, 100)}% of this amount`}>The lowest fee is €0.50. It counts less when you convert more at once.</Note> : null);
// A rate is held for 2 minutes (CURR rules). After that the new rate is shown next to the old one, never used silently
export function useHold(f, cur) {
  const [, tick] = useState(0); if (!f.until) f.set({ until: Date.now() + 12e4 });
  useEffect(() => { const t = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, f.until - Date.now()), over = left <= 0;
  return { over, words: left > 9e4 ? 'about 2 minutes' : left > 6e4 ? 'a little more than 1 minute' : left > 3e4 ? 'less than 1 minute' : 'less than 30 seconds', renew: () => { f.set({ until: Date.now() + 12e4 }); toast('We hold this rate for 2 more minutes.'); }, next: { ...f.r, [cur]: +((f.r?.[cur] ?? rateOf(cur)) * (f.r?.[cur] ? 1.001 : 0.996)).toFixed(4) }, end: () => f.set({ until: 1 }) };
}
export const Held = ({ h }) => <Note icon="Clock"><p role="status">We hold this rate for {h.words}.</p><LinkBtn onClick={h.renew}>Hold it for 2 more minutes</LinkBtn></Note>;
export const RateChanged = ({ h, f, oldQ, newQ, cur, what = 'You get', verb = 'convert', onNo }) => <Screen title="The rate has changed" sub="The 2 minutes are over. Nothing has moved."><Card><div class="mini-line"><span>Old rate</span><strong>{rateText('EUR', cur, f.r)}</strong></div><div class="mini-line"><span>{what}</span><strong>{cash(oldQ.to, oldQ.get)}</strong></div>{oldQ.pay !== newQ.pay && <div class="mini-line"><span>You pay</span><strong>{cash(oldQ.from, oldQ.pay)}</strong></div>}</Card><Card tone="soft"><div class="mini-line"><span>New rate</span><strong>{rateText('EUR', cur, h.next)}</strong></div><div class="mini-line"><span>{what}</span><strong>{cash(newQ.to, newQ.get)}</strong></div>{oldQ.pay !== newQ.pay && <div class="mini-line"><span>You pay</span><strong>{cash(newQ.from, newQ.pay)}</strong></div>}</Card><Btn onClick={() => f.set({ r: h.next, until: Date.now() + 12e4 }, true)}>Use the new rate</Btn><Btn kind="second" onClick={onNo}>Don't {verb}</Btn></Screen>;

export function Convert({ from, to, a }) {
  const s = S(), f = useF({ step: 0, from: from || (to === 'EUR' ? held()[0] : 'EUR') || 'EUR', to: to || (from && from !== 'EUR' ? 'EUR' : held()[0] || 'GBP'), a: a || '', side: 'pay', r: null });
  if (f.done) { const q = f.q; return <Done title={`You have ${cash(q.to, q.get)} more`} actions={<><Btn onClick={() => go(q.to === 'EUR' ? 'home' : 'currency', { c: q.to })}>{q.to === 'EUR' ? 'Go to Home' : `See your ${nm(q.to, 1)}`}</Btn><Btn kind="second" onClick={() => go('convert')}>Convert something else</Btn></>}><p>You paid {cash(q.from, q.pay)}, including a fee of {eur(q.fee)}. Your {q.from === 'EUR' ? 'main account' : nm(q.from, 1)} now {q.from === 'EUR' ? 'has' : 'are at'} {mc(q.from, bal(q.from))}.</p></Done>; }
  const T = TwoAmounts({ f, from: f.from, to: f.to, r: f.r }), q = T.q, cur = f.from === 'EUR' ? f.to : f.from;
  if (f.step === 1 && q) return <Review f={f} q={q} cur={cur} />;
  const opts = (no) => [['', ['EUR', ...CUR].filter((c) => c !== no).map((c) => [c, `${Cap(nm(c, 1))}${c === 'EUR' || s.cur[c] ? `, you have ${mc(c, bal(c))}` : ''}`])]], short = q && q.pay > bal(f.from);
  const why = !T.p.n ? T.p.empty ? T.p.error : T.p.error : q.get < 1 || q.eurv <= q.fee ? 'This amount is too small: nothing would be left after the fee. Type a larger one.' : short ? `You're ${cash(f.from, q.pay - bal(f.from))} short. Nothing was converted.` : null;
  return <Screen title="Convert money" step={[1, 2]}><Select label="From" value={f.from} onChange={(v) => f.set({ from: v, to: v === f.to ? f.from : f.to, r: null })} groups={opts()} /><Select label="To" value={f.to} onChange={(v) => f.set({ to: v, from: v === f.from ? f.to : f.from, r: null })} groups={opts()} /><Btn small kind="second" icon="ArrowLeftRight" onClick={() => f.set({ from: f.to, to: f.from, a: '', r: null })}>Switch them</Btn>
    {T.ui}<p>You have {mc(f.from, bal(f.from))} {f.from === 'EUR' ? 'in your main account' : `in ${nm(f.from, 1)}`}.</p>{q && q.get >= 1 && <><FeeLines q={q} r={f.r} /><Tiny q={q} /></>}
    <Btn why={why} onClick={() => f.set({ step: 1, until: Date.now() + 12e4 })}>Continue</Btn><LinkBtn onClick={() => go('rate', { c: cur })}>See how this rate has moved</LinkBtn></Screen>;
}
function Review({ f, q, cur }) {
  const s = S(), h = useHold(f, cur), l = s.lastConv, backAgain = l && l.from === q.to && l.to === q.from;
  if (h.over) { const n = f.side === 'get' ? quoteFor(q.from, q.to, q.get, h.next) : quote(q.from, q.to, q.pay, h.next); return <RateChanged h={h} f={f} oldQ={q} newQ={n} cur={cur} onNo={() => go('currencies')} />; }
  return <Screen title={`Convert ${cash(q.from, q.pay)}?`} step={[2, 2]}><Card><KV k="You pay" v={cash(q.from, q.pay)} onEdit={() => f.set({ step: 0 })} /><KV k="Fee, already included" v={eur(q.fee)} /><KV k="Example rate" v={rateText('EUR', cur, f.r)} /><KV k="You get" v={cash(q.to, q.get)} onEdit={() => f.set({ step: 0 })} /><KV k="When" v="At once" /></Card>
    {backAgain && <Note title="You just converted the other way"><p>Each conversion has a fee. Both together cost you {eur(l.fee + q.fee)}.</p></Note>}<Tiny q={q} /><Held h={h} />
    <Btn onClick={() => { if (offlineStop() || f.done) return; if (Date.now() > f.until) return h.end(); if (q.pay > bal(q.from)) return toast('There is not enough money any more.'); convertNow(q); f.set({ done: true, q }, true); }}>Convert {cash(q.from, q.pay)}</Btn><Btn kind="ghost" onClick={() => go('currencies')}>Cancel</Btn><Proto items={[['The 2 minutes run out', h.end]]} /></Screen>;
}
export function AutoConvert({ id }) {
  const s = S(), x = s.autos.find((y) => y.id === id), f = useF({ c: held()[0] || 'GBP', rate: '', a: '200', end: addDays(TODAY, 90), add: false }), p = parseIn('EUR', f.a), r = parseFloat(String(f.rate).replace(',', '.'));
  if (id && !x) return <Screen title="This one is closed"><Btn onClick={() => go('auto-convert')}>See the others</Btn></Screen>;
  if (x) { const T = rateText('EUR', x.c, { [x.c]: x.rate }), fire = () => act(() => { const q = quote('EUR', x.c, x.pay, { [x.c]: x.rate }); if (s.accounts.main.bal < x.pay) { x.paused = true; notify({ kind: 'save', title: `We couldn't convert ${eur(x.pay)}`, text: `The rate was reached, but the money isn't in your main account. It stays active until ${longDay(x.end)}.`, go: ['add-money'], attention: true, ref: x.id, action: 'Add money' }); return; } convertNow(q); x.did = q; done(x.id); notify({ kind: 'save', title: `Converted ${eur(x.pay)} to ${cash(x.c, q.get)}`, text: `The rate you wanted was reached: ${T}. Fee ${eur(q.fee)}.`, go: ['currency', { c: x.c }] }); });
    return <Screen title={x.did ? 'It was converted' : x.paused ? 'Paused: not enough money' : 'Waiting for the rate'} sub={`${eur(x.pay)} to ${nm(x.c, 1)}`}><Card><KV k="When the rate is" v={T} /><KV k="Rate today" v={rateText('EUR', x.c)} /><KV k="Active until" v={longDay(x.end)} />{x.did && <KV k="You received" v={cash(x.c, x.did.get)} />}</Card>{x.paused && !x.did && <Note title={`It needs ${eur(x.pay)} in your main account`}>We try again each day the rate is reached, until {longDay(x.end)}.</Note>}<Btn kind={x.did ? 'main' : 'danger'} onClick={() => { act(() => { s.autos = s.autos.filter((y) => y.id !== id); done(id); }); toast(x.did ? 'Removed from the list.' : 'Cancelled. Nothing will be converted.'); leave(); }}>{x.did ? 'Remove from the list' : 'Cancel it'}</Btn>{!x.did && <Proto open title="Prototype" items={[['The rate is reached', fire], ['Not enough money that day', () => { const b = s.accounts.main.bal; s.accounts.main.bal = 0; fire(); act(() => { s.accounts.main.bal = b; }); }]]} />}</Screen>; }
  if (f.add || !s.autos.length) return <Screen title="Convert when a rate is reached" sub="Choose a rate you'd be happy with. We convert on the first day it is reached."><Select label="Buy" value={f.c} onChange={(v) => f.set({ c: v, rate: '' })} groups={[['', CUR.map((c) => [c, Cap(nm(c, 1))])]]} /><Field label={`Rate you want, for €1.00`} hint={`Today: ${rateText('EUR', f.c)}. Highest this year: ${pre(f.c)}${Math.max(...history(f.c).map((d) => d.v)).toFixed(unit(f.c) === 1 ? 0 : 2)}.`} pre={pre(f.c)} inputmode="decimal" value={f.rate} onInput={(v) => f.set({ rate: v, dirty: true })} /><Field label="Amount in euros" pre="€" inputmode="decimal" value={f.a} onInput={(v) => f.set({ a: v })} /><Field label="Stop trying after" type="date" min={addDays(TODAY, 1)} value={f.end} onInput={(v) => f.set({ end: v })} />
    <Btn why={!(r > 0) ? 'Type the rate you want.' : r <= rateOf(f.c) ? `Today's rate is already ${rateText('EUR', f.c)}. Type a higher one, or convert now.` : !p.n ? p.error : p.n <= 50 ? 'Type an amount above the fee of €0.50.' : !f.end || f.end <= TODAY ? 'Choose a date from tomorrow onwards.' : null} onClick={() => { const n = { id: uid('a'), c: f.c, rate: r, pay: p.n, end: f.end }; act(() => { s.autos.push(n); }); f.set({ add: false, dirty: false, rate: '' }); toast('Set. We tell you when it happens.'); go('auto-convert', { id: n.id }); }}>Set it up</Btn><p class="note">Nobody knows if a rate will be reached. The fee is 0.5%, at least €0.50, only when we convert.</p></Screen>;
  return <Screen title="Convert when a rate is reached"><Rows>{s.autos.map((y) => <CurRow key={y.id} c={y.c} n={`${eur(y.pay)} to ${nm(y.c, 1)}`} note={y.did ? 'Done' : `${y.paused ? 'Paused. ' : ''}At ${rateText('EUR', y.c, { [y.c]: y.rate })}, until ${shortDate(y.end)}`} onClick={() => go('auto-convert', { id: y.id })} />)}</Rows><Btn icon="Plus" onClick={() => f.set({ add: true })}>Add another</Btn></Screen>;
}
export function RateAlerts({ c }) {
  const s = S(), f = useF({ c: c || held()[0] || 'GBP', kind: 'day', rate: '' }), r = parseFloat(String(f.rate).replace(',', '.')), txt = (a) => (a.kind === 'day' ? 'Every day at 09:00' : `When ${rateText('EUR', a.c, { [a.c]: a.rate })}`);
  return <Screen title="Rate alerts" sub="We send a message. Nothing is converted.">{s.rateAlerts.length > 0 && <Card>{s.rateAlerts.map((a) => <KV key={a.id} k={Cap(nm(a.c, 1))} v={txt(a)} edit="Remove" onEdit={() => act(() => { s.rateAlerts = s.rateAlerts.filter((x) => x.id !== a.id); toast('Alert removed.'); })} />)}</Card>}
    <H2>New alert</H2><Select label="Currency" value={f.c} onChange={(v) => f.set({ c: v })} groups={[['', CUR.map((x) => [x, Cap(nm(x, 1))])]]} /><Choices label="When" value={f.kind} onPick={(v) => f.set({ kind: v })} items={[['day', 'Every day', 'One short message at 09:00'], ['rate', 'Only at a rate I choose']]} />{f.kind === 'rate' && <Field label="Rate, for €1.00" hint={`Today: ${rateText('EUR', f.c)}`} pre={pre(f.c)} inputmode="decimal" value={f.rate} onInput={(v) => f.set({ rate: v })} />}
    <Btn why={f.kind === 'rate' && !(r > 0) ? 'Type the rate first.' : null} onClick={() => { act(() => { s.rateAlerts.push({ id: uid('ra'), c: f.c, kind: f.kind, rate: r }); }); toast('Alert saved.'); f.set({ rate: '' }); }}>Save the alert</Btn>
    {s.rateAlerts.length > 0 && <Proto items={[['Send the alert now', () => { const a = s.rateAlerts[0]; act(() => notify({ kind: 'save', title: a.kind === 'day' ? `Today: ${rateText('EUR', a.c)}` : `The rate you wanted: ${rateText('EUR', a.c, { [a.c]: a.rate })}`, text: `Your alert for ${nm(a.c, 1)}. All rates are examples.`, go: ['rate', { c: a.c }] })); }]]} />}</Screen>;
}

// ---------- How a rate has moved (CURR-7) ----------
const SPAN = { w: [7, 'this week'], m: [30, 'this month'], y: [365, 'this year'] };
export function RatePage({ c = 'GBP' }) {
  const f = useF({ c, span: 'y', table: false }), H = history(f.c), pts = H.slice(-(SPAN[f.span][0] + 1)), d = f.c === 'JPY' ? 0 : 2, V = pts.map((p) => p.v), lo = Math.min(...V), hi = Math.max(...V), a = (v, x = d) => pre(f.c) + v.toFixed(x), rows = f.span === 'y' ? pts.filter((p, i) => p.d.endsWith('-18')) : f.span === 'm' ? pts.filter((_, i) => i % 5 === 0) : pts;
  return <Screen title={`One euro in ${nm(f.c, 1)}`} sub={`Today it buys ${a(H[365].v)}.`}><Select label="Currency" value={f.c} onChange={(v) => f.set({ c: v })} groups={[['', CUR.map((x) => [x, Cap(nm(x, 1))])]]} /><Chips label="Period" value={f.span} onPick={(v) => f.set({ span: v })} items={[['w', '1 week'], ['m', '1 month'], ['y', '1 year']]} />
    <Card><p class="lead" style={{ margin: 0 }}>One euro bought {lo.toFixed(d) === hi.toFixed(d) ? `about ${a(lo)}` : `between ${a(lo)} and ${a(hi)}`} {SPAN[f.span][1]}.</p>
      {f.table ? <div class="scrollx"><table><thead><tr><th>Day</th><th>€1.00 buys</th></tr></thead><tbody>{[...rows].reverse().map((p) => <tr key={p.d}><td>{shortDate(p.d)}</td><td>{a(p.v, d ? 3 : 1)}</td></tr>)}</tbody></table></div> : <Line pts={pts} fmt={(v) => a(v, d ? 3 : 1)} />}
      <LinkBtn onClick={() => f.set({ table: !f.table })}>{f.table ? 'Show the chart' : 'Show as a table'}</LinkBtn></Card>
    <Btn onClick={() => go('convert', { from: 'EUR', to: f.c })}>Convert money</Btn><Btn kind="second" icon="Bell" onClick={() => go('rate-alerts', { c: f.c })}>Set a rate alert</Btn><Why label="Will it go up or down?" text="Nobody can know. If you need the money on a date, you can convert in parts." /><p class="note">These rates are invented for the prototype.</p></Screen>;
}
function Line({ pts, fmt }) {
  const [at, set] = useState(null), box = useRef(), W = 320, H = 150, V = pts.map((p) => p.v), lo = Math.min(...V), hi = Math.max(...V), k = hi - lo || 1, x = (i) => 6 + (i / (pts.length - 1)) * (W - 12), y = (v) => 14 + (1 - (v - lo) / k) * (H - 28), i = at ?? pts.length - 1, p = pts[i];
  const move = (e) => { const r = box.current.getBoundingClientRect(); set(Math.max(0, Math.min(pts.length - 1, Math.round(((e.clientX - r.left) / r.width) * (pts.length - 1))))); };
  return <div class="line"><p class="mini-line" aria-live="off"><span>{p.d === TODAY ? 'Today' : longDay(p.d)}</span><strong>{fmt(p.v)}</strong></p>
    <svg ref={box} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Line chart. Lowest ${fmt(lo)}, highest ${fmt(hi)}, today ${fmt(V[V.length - 1])}.`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => set(null)}>
      {[lo, hi].map((v) => <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} stroke="var(--line)" stroke-width="1" />)}<path d={pts.map((q, j) => `${j ? 'L' : 'M'}${x(j).toFixed(1)} ${y(q.v).toFixed(1)}`).join('')} fill="none" stroke="var(--petrol)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />{at !== null && <line x1={x(i)} x2={x(i)} y1="4" y2={H - 4} stroke="var(--edge)" stroke-width="1" />}<circle cx={x(i)} cy={y(p.v)} r="6" fill="var(--petrol)" stroke="#fff" stroke-width="2" /></svg>
    <div class="ends"><span>{shortDate(pts[0].d)}</span><span>Today</span></div><p class="note">Lowest {fmt(lo)}, highest {fmt(hi)}</p></div>;
}
