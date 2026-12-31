// Growth and history of the savings account (SDD page 5, SAVE-8 and SAVE-9)
import { useRef, useState } from 'preact/hooks';
import { S, go, m, useF } from '../store.js';
import { Screen, Card, Row, Rows, H2, Btn, LinkBtn, Icon, Empty, Chips, Why } from '../ui.jsx';
import { longDay, shortDate, TODAY } from '../lib.js';
import { early } from '../saving.js';
import { saveMonths, monthOf, spansFor, total, building, payDay, isInterest, earnedIn, NOW_MONTH } from '../growth.js';

// Room for every name: all of them up to six months, then every second or third
const every = (n) => (n <= 6 ? 1 : n <= 12 ? 3 : 4);
export const MonthNames = ({ list }) => { const n = list.length, k = every(n), first = ((n - 1) % k) + 1, at = []; for (let i = first - 1; i < n; i += k) at.push(i); return <div class={k > 1 ? 'monthnames few' : 'monthnames'} aria-hidden="true">{at.map((i, j) => <span key={i} style={{ flexGrow: j ? k : first }}>{k > 1 && !j && first < 3 ? '' : monthOf(list[i].ym, true)}</span>)}</div>; };
// Pressing or moving along a chart picks a month. The same figures are in the table, for people who don't see or touch the chart
export const usePick = (n) => { const [at, set] = useState(null), box = useRef(), move = (e) => { const r = box.current.getBoundingClientRect(); set(Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) / r.width) * n)))); }; return [at !== null && at < n ? at : null, { ref: box, onPointerMove: move, onPointerDown: move, onPointerLeave: (e) => e.pointerType === 'mouse' && set(null) }]; };
const W = 320, H = 150; // the drawing is this size and stretches with the screen
// A column with a round top and a flat foot
const col = (x, y, w, h, r = 4) => { const q = Math.min(r, h, w / 2); return `M${x} ${y + h}V${y + q}Q${x} ${y} ${x + q} ${y}H${x + w - q}Q${x + w} ${y} ${x + w} ${y + q}V${y + h}Z`; };

// Stairs: each month adds its interest on top of what was earned before, so the picture grows as the money does
export function Stairs({ list, small, soon = 0 }) {
  const H = small ? 76 : 150, n = list.length, [at, pick] = usePick(n), slot = W / n, w = Math.min(24, slot * 0.72); let sum = 0;
  const S1 = list.map((x) => { const a = sum; sum += x.gain; return [a, x.gain]; }), top = Math.max(1, sum + soon), y = (v) => (v / top) * (H - 8), i = at ?? n - 1, x = list[i];
  const art = S1.map(([a, g], j) => { const X = (j + 0.5) * slot - w / 2, ha = y(a), hg = Math.max(0, y(g) - (a ? 2 : 0)); return <g key={j} opacity={at !== null && at !== j ? 0.55 : 1}>{a > 0 && <path d={col(X, H - ha, w, ha, g ? 0 : 4)} fill="var(--mid)" />}{g > 0 && <path d={col(X, H - y(a + g), w, hg)} fill="var(--petrol)" />}{j === n - 1 && soon > 0 && <path d={col(X + 1, H - y(a + g + soon), w - 2, Math.max(3, y(soon) - 2))} fill="none" stroke="var(--petrol)" stroke-width="1.6" stroke-dasharray="4 3" />}</g>; });
  if (small) return <svg viewBox={`0 0 ${W} ${H}`} class="stairs small" aria-hidden="true">{art}</svg>;
  return <div class="line"><p class="mini-line"><span>{monthOf(x.ym)}</span><strong>{x.ym === NOW_MONTH && soon && !x.gain ? `about ${m(soon)} so far` : m(x.gain, true)}</strong></p>
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Interest each month. ${list.filter((q) => q.gain).map((q) => `${monthOf(q.ym)}: ${m(q.gain)}`).join('. ')}`} {...pick}><line x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} stroke="var(--line)" />{art}</svg><MonthNames list={list} />
    <div class="key"><span><i />Earned that month</span><span class="b"><i />Earned before</span></div></div>;
}
export function Balances({ list }) {
  const n = list.length, [at, pick] = usePick(n), slot = W / n, w = Math.min(24, slot * 0.72), top = Math.max(1, ...list.map((x) => x.end)), x = list[at ?? n - 1];
  return <div class="line"><p class="mini-line"><span>{x.ym === NOW_MONTH ? 'Today' : `End of ${monthOf(x.ym)}`}</span><strong>{m(x.end)}</strong></p>
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Balance at the end of each month. ${list.map((q) => `${monthOf(q.ym)}: ${m(q.end)}`).join('. ')}`} {...pick}><line x1="0" x2={W} y1={H - 0.5} y2={H - 0.5} stroke="var(--line)" />{list.map((q, j) => { const h = Math.max(q.end > 0 ? 3 : 0, (q.end / top) * (H - 8)); return <path key={q.ym} d={col((j + 0.5) * slot - w / 2, H - h, w, h)} fill="var(--petrol)" opacity={at !== null && at !== j ? 0.55 : 1} />; })}</svg><MonthNames list={list} /></div>;
}
export const MonthTable = ({ list, gain, end = 'Balance', now }) => <div class="scrollx months" tabIndex={0} role="region" aria-label="Month by month"><table><thead><tr><th>Month</th><th>{gain}</th><th>{end}</th></tr></thead><tbody>{[...list].reverse().map((x) => <tr key={x.ym}><td>{now && x.ym === NOW_MONTH && !x.gain ? `${monthOf(x.ym, true)} so far` : monthOf(x.ym, 'year')}</td><td>{now && x.ym === NOW_MONTH && !x.gain ? now : m(x.gain, true)}</td><td>{m(x.end)}</td></tr>)}</tbody></table></div>;
// From the first figure to the last, so that the sum can be followed
export const Sum = ({ t, from, gain, last, first = 'Balance' }) => <Card><h2>What changed</h2>{[[`${first} on ${from}`, m(t.start)], ['Money in', t.in ? m(t.in, true) : m(0)], ['Money out', t.out ? m(-t.out) : m(0)], [gain, m(t.gain, true)]].map(([k, v]) => <div class="mini-line" key={k}><span>{k}</span><strong>{v}</strong></div>)}<div class="mini-line total"><strong>{last}</strong><strong>{m(t.end)}</strong></div></Card>;
export const startOf = (list, log) => (list[0].start === 0 ? log[log.length - 1].ts.slice(0, 10) : `${list[0].ym}-01`);

export function SaveGrowth() {
  const s = S(), v = s.save, all = saveMonths(), f = useF({ n: all.length > 12 ? 12 : 0, view: 'gain', table: false }), list = all.slice(-(f.n || all.length)), soon = building();
  if (!all.length) return <Screen title="How your savings grow"><Empty text={`Add money, and see here what it earns. The rate is ${v.rate.toFixed(2)}% a year.`}><Btn onClick={() => go('save-move', { dir: 'in' })}>Add money</Btn></Empty></Screen>;
  const t = total(list), from = startOf(list, v.log);
  return <Screen title="How your savings grow">{all.length > 3 && <Chips label="Period" value={f.n} onPick={(n) => f.set({ n })} items={spansFor(all)} />}
    <Card><p>You earned</p><div class="sum" style={{ '--big': '42px', '--n': 8 }}>{m(t.gain)}</div><p class="note">Interest since {shortDate(from)}, before tax</p>{t.gain === 0 && all.length === 1 && <p>Your first interest is paid on {shortDate(payDay())}.</p>}{soon > 0 && <p>About <strong>{m(soon)}</strong> more is on its way. It's paid on {shortDate(payDay())}.</p>}</Card>
    <Card>{!f.table && <Chips label="What the chart shows" value={f.view} onPick={(view) => f.set({ view })} items={[['gain', 'Interest'], ['bal', 'Balance']]} />}{f.table ? <MonthTable list={list} gain="Interest" now={soon ? m(soon) : ''} /> : f.view === 'gain' ? <Stairs list={list} soon={soon} /> : <Balances list={list} />}<LinkBtn onClick={() => f.set({ table: !f.table })}>{f.table ? 'Show the chart' : 'Show as a table'}</LinkBtn></Card>
    <Sum t={t} from={shortDate(from)} gain="Interest" last="Balance today" />
    {v.bal > 0 && <Card tone="soft"><h2>The next 12 months</h2><p style={{ overflowWrap: 'anywhere' }}>If you leave {m(v.bal)} there, you earn about <strong>{m(Math.round((v.bal * (v.next ? v.next.rate : v.rate)) / 100))}</strong> more, before tax.</p><p class="note">The rate is {v.rate.toFixed(2)}% a year{v.next ? `, and ${v.next.rate.toFixed(2)}% from ${shortDate(v.next.from)}` : ' and can change'}.</p></Card>}
    <Rows><Row icon="History" name="History" note="Every payment in and out" onClick={() => go('save-history')} />{s.fixed.map((x) => { const e = early(x); return <Row key={x.id} icon="Lock" name="Fixed savings" note={`${m(e.earned)} earned so far, paid on ${shortDate(x.end)}`} onClick={() => go('fixed', { id: x.id })} />; })}{s.invest.log.length > 0 && <Row icon="TrendingUp" name="How your investments grow" onClick={() => go('invest-growth')} />}</Rows>
    <Why label="How is interest worked out?" text={`We look at your balance at the end of each day, and add up a small part of ${v.rate.toFixed(2)}% for it. On the last day of the month we pay it into your savings, so it starts to earn interest too.`} /></Screen>;
}
// ---------- History ----------
export function Timeline({ title, log, kinds, icon, more = 12 }) {
  const f = useF({ kind: 'all', n: more }), test = kinds.find((k) => k[0] === f.kind)?.[2], l = test ? log.filter(test) : log, seen = l.slice(0, f.n), by = []; for (const x of seen) { const ym = x.ts.slice(0, 7); if (by[by.length - 1]?.[0] !== ym) by.push([ym, []]); by[by.length - 1][1].push(x); }
  if (!log.length) return <Screen title={title}><Empty text="Nothing has moved yet." /></Screen>;
  return <Screen title={title}><Chips label="Show" value={f.kind} onPick={(kind) => f.set({ kind, n: more })} items={[['all', 'Everything'], ...kinds.map(([k, n]) => [k, n])]} />
    {l.length === 0 && <Empty text="Nothing here yet." />}{by.map(([ym, xs]) => <section class="sec" key={ym}><H2>{monthOf(ym)}</H2><Rows>{xs.map((x) => <Row key={x.id} icon={icon(x)} name={x.name} note={x.ts.slice(0, 10) === TODAY ? 'Today' : longDay(x.ts.slice(0, 10)).replace(/ \d{4}$/, '')} right={m(x.amt, true)} />)}</Rows></section>)}
    {l.length > f.n ? <Btn kind="second" onClick={() => f.set({ n: f.n + more })}>Show earlier</Btn> : l.length > 0 && <p class="note">That's everything since {longDay(log[log.length - 1].ts.slice(0, 10), true)}.</p>}</Screen>;
}
export const saveIcon = (l) => (isInterest(l) ? 'Percent' : l.amt > 0 ? 'Plus' : 'Minus');
export const SaveHistory = () => <Timeline title="Savings history" log={S().save.log} icon={saveIcon} kinds={[['in', 'Money in', (l) => l.amt > 0 && !isInterest(l)], ['out', 'Money out', (l) => l.amt < 0], ['int', 'Interest', isInterest]]} />;
export const GrowthCard = () => { const l = saveMonths().slice(-12), all = saveMonths().length; return <button type="button" class="card growcard" onClick={() => go('save-growth')}><span class="mini-line"><span>{all > 12 ? 'Earned in 12 months' : 'Earned since you started'}</span><Icon n="ChevronRight" s={22} w={2.6} /></span><strong class="big">{m(earnedIn(12))}</strong><Stairs small list={l} /><span class="cue">See how it grows</span></button>; };
