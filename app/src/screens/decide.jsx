import { useState } from 'preact/hooks';
import { S, act, go, m, toast, useF, hid } from '../store.js';
import { Screen, Card, Row, Rows, H2, Btn, LinkBtn, Note, Icon, Field, Choices, Chips, Why, NoReal, promptFor } from '../ui.jsx';
import { TODAY, addDays, addMonths, longDay, shortDate, parseAmount, plural, uid, MONTHS } from '../lib.js';
import { habits, look, read, shown, waysOut, floorOf, mineOf, firstOfNext, nextPay, verdict } from '../future.js';

// "See it before you decide" (SEE-1 to SEE-9): what a choice does to the money, before it is made. Nothing moves here
const START = [
  ['once', 'ShoppingBag', 'Buy something', 'A sofa, a bike, a holiday', { kind: 'once', name: '', from: TODAY }], ['month', 'Repeat', 'A new monthly cost', 'A gym, a car, childcare', { kind: 'month', name: '', from: firstOfNext() }],
  ['rent', 'House', 'My rent goes up', 'Or another cost at home', { kind: 'month', name: 'Higher rent', from: firstOfNext(), home: true }], ['income', 'Briefcase', 'Earn more or less', 'Fewer hours, a new job, a pension', { kind: 'income', name: '', from: firstOfNext() }], ['less', 'Minus', 'Spend less', 'Stop a subscription, cook at home', { kind: 'less', name: '', from: firstOfNext() }],
];
const LIMIT = 5, WORD = { yes: 'It fits', good: 'It leaves you more', tight: 'Tight', slow: 'Not for long', no: 'Not yet', already: 'Not yet' }, ICON = { yes: 'CircleCheck', good: 'CircleCheck', tight: 'Info', slow: 'Hourglass', no: 'TriangleAlert', already: 'TriangleAlert' };
const when = (x) => (x.from <= TODAY ? 'today' : `on ${shortDate(x.from)}`), fromOn = (x) => `from ${shortDate(x.from)}${x.n ? `, for ${plural(x.n, 'month')}` : ''}`;
const tell = (x) => (x.kind === 'once' ? `${m(x.amt)}, ${when(x)}${x.src === 'save' ? ', from savings' : ''}` : x.kind === 'income' ? `${m(x.amt)} a month, ${fromOn(x)}` : `${m(x.amt)} ${x.kind === 'less' ? 'less ' : ''}a month, ${fromOn(x)}`) + (x.half ? `. Your half: ${m(mineOf(x))}` : '');
const nameOf = (x) => x.name || { once: 'One payment', month: 'Monthly cost', less: 'Spending less', income: 'A new income' }[x.kind];

export const ideaWord = (i) => WORD[look(i.items).kind];

export function Decide({ q, items, id }) {
  const s = S(), h = habits(), first = q ? read(q) : null, whole = first && first.amt !== null, kept = id && (s.ideas || []).find((x) => x.id === id), given = kept?.items || items;
  const f = useF({ step: given ? 2 : first ? (whole ? 2 : 1) : 0, items: given || (whole ? [{ id: uid('c'), ...first }] : []), d: first && !whole ? first : null, q: '', err: '', said: first ? q : '', keep: id || '' }), root = given || first ? [] : [0];
  // Back from the answer goes to the start, or leaves when people came from somewhere else
  const answer = (l) => { f.set({ items: l, d: null, q: '', err: '', step: 2 }, true); f.set({ prev: root }); };
  const edit = (x) => f.set({ step: 1, d: { ...x, t: x.amt || x.amt === 0 ? (x.amt / 100).toFixed(2) : '' }, err: '' }, true);
  const ask = () => { const x = read(f.q); if (!x) return f.set({ err: 'Type what you are thinking about, for example: a sofa for €900.' }); if (x.amt === null) return f.set({ said: f.q, d: x, step: 1, err: '' }); f.set({ said: f.q }); answer([...(f.step === 3 ? f.items : []), { id: uid('c'), ...x }]); };
  if (h.left === null) return <Usual h={h} />;
  if (f.step === 1 && f.d) return <Change d={f.d} said={f.said} onChange={(x) => f.set({ d: { ...f.d, ...x } })} onDone={(x) => { const old = f.items.some((y) => y.id === x.id); answer(old ? f.items.map((y) => (y.id === x.id ? x : y)) : [...(f.prev?.slice(-1)[0] === 3 ? f.items : []), { ...x, id: uid('c') }]); }} />;
  if (f.step === 2 && f.items.length) return <Result f={f} edit={edit} root={root} />;
  const more = f.step === 3 && f.items.length > 0, ideas = s.ideas || [];
  return <Screen title={more ? 'What else would change?' : 'See it before you decide'} sub={more ? undefined : 'What would a choice do to your money? Look first, then decide. Nothing moves.'}>
    <Field label="What are you thinking about?" hint="For example: a sofa for €900, or rent goes up €80" max={120} value={f.q} error={f.err} onInput={(v) => f.set({ q: v, err: '' })} onKeyDown={(e) => e.key === 'Enter' && ask()} /><Btn onClick={ask}>Show me</Btn>
    <H2>Or start here</H2><Rows>{START.map(([k, i, n, note, d]) => <Row key={k} icon={i} name={n} note={note} onClick={() => f.set({ d: { ...d, amt: null, t: '', n: 0, half: !!d.home && !!s.accounts.shared }, said: '', step: 1 })} />)}</Rows>
    {more ? <Btn kind="ghost" onClick={() => answer(f.items)}>Back to the answer</Btn> : ideas.length > 0 && <><H2>Your ideas</H2><Rows>{ideas.map((x) => <Row key={x.id} icon="Sparkles" name={x.items.map(nameOf).join(', ')} note={ideaWord(x)} onClick={() => go('decide', { id: x.id })} />)}</Rows></>}
  </Screen>;
}
// A new account has no history, so the person says what is usual (SEE-E1, SEE-E2)
function Usual({ h }) {
  const f = useF({ inc: '', out: '', tried: false }), a = parseAmount(f.inc), b = parseAmount(f.out), need = [h.inc === null, h.use === null];
  const save = (none) => { if ((need[0] && !none && !a.cents) || (need[1] && !b.cents)) return f.set({ tried: true, none }); act((s) => { s.typical = { ...s.typical, ...(need[0] && { inc: none ? 0 : a.cents }), ...(need[1] && { out: b.cents }) }; }); f.set({ tried: false }, true); };
  return <Screen title="First, a typical month" sub={need[1] ? 'We need a few months to learn what is usual for you. Until then, your own estimate is enough.' : "We don't see a regular income, so tell us what usually comes in."}>
    {need[0] && <Field label="What comes in each month?" pre="€" inputmode="decimal" value={f.inc} error={f.tried && !f.none && a.error} onInput={(v) => f.set({ inc: v, tried: false })} />}{need[1] && <Field label="What do you usually spend each month?" hint="Food, transport, going out. Leave out bills you already set up here" pre="€" inputmode="decimal" value={f.out} error={f.tried && b.error} onInput={(v) => f.set({ out: v, tried: false })} />}
    <Btn onClick={() => save()}>Continue</Btn>{need[0] && <Btn kind="ghost" onClick={() => save(true)}>Nothing regular comes in</Btn>}<NoReal /></Screen>;
}
const KINDS = [['once', 'I pay once'], ['month', 'I pay every month'], ['less', 'I spend less every month'], ['income', 'My income changes']];
function Change({ d, said, onChange, onDone }) {
  const s = S(), [err, setErr] = useState(''), t = d.t ?? '', a = parseAmount(t), zero = d.kind === 'income' && /^0+([.,]0*)?$/.test(t.trim()), pay = nextPay(), min = addDays(TODAY, 1), max = addMonths(TODAY, 11), home = !!s.accounts.shared && (d.kind === 'once' || d.kind === 'month');
  const spots = d.kind === 'once' ? [['now', 'Today', TODAY], ['pay', `After payday, ${shortDate(pay)}`, pay]] : [['next', `From ${shortDate(firstOfNext())}`, firstOfNext()], ['later', `From ${shortDate(firstOfNext(3))}`, firstOfNext(3)]], spot = d.other ? 'other' : spots.find((x) => x[2] === d.from)?.[0] || 'other';
  const done = () => { if (!a.cents && !zero) return setErr(a.error); if (spot === 'other' && !(d.from >= TODAY && d.from <= max)) return setErr(`Choose a date until ${longDay(max)}.`); const { t: _t, other, home: _h, ...x } = d; onDone({ ...x, amt: zero ? 0 : a.cents, name: (x.name || '').trim(), n: d.kind === 'once' ? 0 : x.n || 0, half: home && x.half, src: d.kind === 'once' && x.src === 'save' && s.save.bal >= a.cents ? 'save' : undefined }); };
  return <Screen title={said && d.amt === null ? 'How much would it be?' : 'What would change?'} sub={said && d.amt === null ? `You typed "${said}".` : undefined}>
    <Field label={d.kind === 'income' ? 'Your new income each month' : d.kind === 'less' ? 'How much less each month?' : d.kind === 'month' ? 'How much each month?' : 'How much?'} hint={d.kind === 'income' ? `Now it's ${m(habits().inc)}` : d.home ? 'Only the extra amount' : undefined} pre="€" inputmode="decimal" value={t} error={/date/.test(err) ? '' : err} onInput={(v) => { setErr(''); onChange({ t: v }); }} />
    <Field label="What is it? If you want to name it" max={40} value={d.name} onInput={(v) => onChange({ name: v })} />
    <Choices show label="What kind of change is it?" value={d.kind} onPick={(k) => onChange({ kind: k, other: false, from: (k === 'once') === (d.kind === 'once') ? d.from : k === 'once' ? TODAY : firstOfNext() })} items={KINDS} />
    <div class="choices"><p class="lab">When?</p><Chips label="When?" value={spot} onPick={(k) => { setErr(''); onChange(k === 'other' ? { other: true } : { other: false, from: spots.find((x) => x[0] === k)[2] }); }} items={[...spots.map((x) => [x[0], x[1]]), ['other', 'Another date']]} />{spot === 'other' && <Field label="Date" type="date" min={min} max={max} value={d.from} error={/date/.test(err) ? err : ''} onInput={(v) => { setErr(''); onChange({ from: v, other: true }); }} />}</div>
    {d.kind !== 'once' && <div class="choices"><p class="lab">For how long?</p><Chips label="For how long?" value={d.n || 0} onPick={(n) => onChange({ n })} items={[[0, 'It stays'], ...[...new Set([3, 6, 12, ...(d.n ? [d.n] : [])])].sort((x, y) => x - y).map((n) => [n, `${n} months`])]} /></div>}
    {home && <div class="choices"><p class="lab">Who pays?</p><Chips label="Who pays?" value={d.half ? 'half' : 'me'} onPick={(k) => onChange({ half: k === 'half' })} items={[['me', 'Only me'], ['half', `Half each with ${s.accounts.shared.with}`]]} /></div>}
    <Btn onClick={done}>Show me</Btn><NoReal /></Screen>;
}
// Two bars for each payday: as it is, and with the choice. Below zero is written in words, not only drawn
function Ahead({ r, items }) {
  const [table, set] = useState(false), i = shown(items), A = r.base.slice(i, i + 6), B = r.next.slice(i, i + 6), top = Math.max(1, ...A.map((x) => x.end), ...B.map((x) => x.end)), h = (v) => (v <= 0 ? '4px' : Math.max(3, (v / top) * 100) + '%'), mon = (x) => MONTHS[+x.month.slice(5) - 1], under = B.filter((x) => x.end < 0);
  return <section class="sec"><H2>Just before each payday</H2><Card><p class="note">That's when your main account is at its lowest.</p>
    {table ? <div class="scrollx"><table><thead><tr><th>Month</th><th>As it is</th><th>With this</th></tr></thead><tbody>{B.map((x, j) => <tr key={x.month}><td>{mon(x)}</td><td>{m(A[j].end)}</td><td>{m(x.end)}</td></tr>)}</tbody></table></div>
      : <><div class="key"><span class="b"><i />As it is</span><span><i />With this</span></div><div class="cols ahead" role="img" aria-label={B.map((x, j) => `${mon(x)}: ${m(A[j].end)} as it is, ${m(x.end)} with this`).join('. ')}>{B.map((x, j) => <div key={x.month}><div class="pair"><i style={{ height: h(A[j].end) }} /><i class={x.end < 0 ? 'under' : ''} style={{ height: h(x.end) }} /></div><span>{mon(x).slice(0, 3)}</span></div>)}</div>{under.length > 0 && <p class="warntext"><Icon n="TriangleAlert" s={20} /><span>Below zero in {under.map(mon).join(', ').replace(/, ([^,]*)$/, ' and $1')}</span></p>}</>}
    <LinkBtn onClick={() => set(!table)}>{table ? 'Show the bars' : 'Show as a table'}</LinkBtn></Card></section>;
}
function Result({ f, edit, root }) {
  const s = S(), items = f.items, r = look(items), [title, text] = verdict(r, items), ways = waysOut(items, r), lost = items.some((x) => x.kind === 'income' && x.amt < r.h.inc), saved = (s.ideas || []).some((x) => x.id === f.keep), flat = r.left === r.leftBase;
  const set = (l) => { f.set(l.length ? { items: l } : { items: [], step: 0 }, true); if (!l.length) f.set({ prev: [] }); }, one = items.length === 1 && items[0], bad = ['no', 'already'].includes(r.kind);
  const keep = () => { const id = f.keep && saved ? f.keep : uid('i'); act(() => { s.ideas = [{ id, items }, ...(s.ideas || []).filter((x) => x.id !== id)].slice(0, 12); }); f.set({ keep: id }); toast('Kept. You find it under See it before you decide.'); };
  return <Screen title={title}>
    <div class={'answer ' + r.kind}><Icon n={ICON[r.kind]} s={30} /><p>{text}</p></div>
    <section class="sec"><H2>You're looking at</H2><Rows>{items.map((x) => <div class="kv wide" key={x.id}><span class="txt"><strong>{nameOf(x)}</strong><span class="note">{tell(x)}</span></span><span class="chips"><button type="button" class="chipbtn" aria-label={`Change ${nameOf(x)}`} onClick={() => edit(x)}>Change</button><button type="button" class="chipbtn" aria-label={`Remove ${nameOf(x)}`} onClick={() => set(items.filter((y) => y.id !== x.id))}>Remove</button></span></div>)}</Rows>
      <LinkBtn icon="Plus" onClick={() => (items.length >= LIMIT ? toast(`You can look at ${LIMIT} changes at once.`) : f.set({ step: 3, q: '', prev: root }))}>Add another change</LinkBtn></section>
    {ways.length > 0 && <section class="sec"><H2>Ways to make it work</H2><Rows>{ways.map((w) => <Row key={w.id} icon={w.icon} name={hid(w.name)} note={w.id === 'save' ? `${m(w.save)} would stay there. You'd earn about ${m(w.cost)} less interest a year` : hid(w.note)} onClick={() => set(w.items.map((x) => ({ id: uid('c'), ...x })))} />)}</Rows></section>}
    <Card>{[['Left over each month', r.leftBase, r.left], ['Lowest point in 12 months', r.lowBase.bal, r.low.bal]].map(([k, a, b]) => <div class="costline" key={k}><strong>{k}</strong><div class="versus"><span><span class="note">As it is</span><b>{m(a)}</b></span><span><span class="note">With this</span><b>{a === b ? 'The same' : m(b)}</b></span></div></div>)}{!flat && one && one.kind !== 'income' && <p>That's {m(Math.abs(r.left - r.leftBase) * 12)} {r.left > r.leftBase ? 'more' : 'less'} in your account after a year.</p>}</Card>
    <Ahead r={r} items={items} />
    {lost && bad && <Note icon="HeartHandshake" title="You can prepare for this"><p>See what can wait, and who can help for free.</p><Btn small kind="second" onClick={() => go('debt-help')}>When money is tight</Btn></Note>}
    <section class="sec"><H2>If you decide to do it</H2><Rows>{one?.kind === 'once' && one.src !== 'save' && <Row icon="PiggyBank" name="Put money aside for it" note="Create a pot with this goal" onClick={() => go('pot-new', { want: { name: one.name, goal: mineOf(one), by: one.from > addDays(TODAY, 20) ? one.from : '' } })} />}{one?.kind === 'month' && <Row icon="ReceiptText" name="Set up the payment" note="Paid by you or taken by the company" onClick={() => go('bill-new')} />}{one?.kind === 'less' && one.ref && <Row icon="Landmark" name={`See ${s.mandates.find((b) => b.id === one.ref)?.name || 'the direct debit'}`} note="Stop the company from taking money" onClick={() => go('mandate', { id: one.ref })} />}{one?.kind === 'less' && !one.ref && <Row icon="ChartColumn" name="Set a budget" note="See how it goes each month" onClick={() => go('budget')} />}<Row icon="Star" name={saved ? 'Keep these changes' : 'Keep this idea'} note="Come back later. The answer follows your money" onClick={keep} /></Rows>{saved && <LinkBtn onClick={() => { act(() => { s.ideas = s.ideas.filter((x) => x.id !== f.keep); }); f.set({ keep: '' }); toast('Removed from your ideas.'); }}>Remove from my ideas</LinkBtn>}</section>
    <section class="sec"><H2>How we work this out</H2><Card><p>We take your income, your bills and planned payments, and {m(r.h.use)} a month for everything else. {r.h.known ? "That's your average of the last six months." : "That's your own estimate."}</p><div class="kv"><span class="txt"><span class="note">Tight means less than</span><strong>{m(r.floor)}</strong></span><button type="button" class="chipbtn" aria-label="Change what tight means" onClick={() => promptFor({ title: 'How much do you want to keep?', text: 'We call it tight when your main account goes below this amount.', label: 'Amount in euros', inputmode: 'decimal', value: (floorOf() / 100).toFixed(2), check: (v) => (/^0+([.,]0*)?$/.test(v.trim()) ? '' : parseAmount(v).error || '') }).then((x) => x && act(() => { s.keep = parseAmount(x.v).cents || 0; }))}>Change</button></div><p class="note">It's an estimate. Prices and plans change. {s.street ? 'Only your main account is counted.' : "Savings and pots aren't counted."}</p></Card></section>
  </Screen>;
}
