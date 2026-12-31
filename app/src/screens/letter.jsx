import { useState } from 'preact/hooks';
import { S, act, go, m, toast, useF, hid } from '../store.js';
import { Screen, Card, Row, Rows, H2, Btn, LinkBtn, Note, Icon, Proto, Empty, cx } from '../ui.jsx';
import { longDay, plural } from '../lib.js';
import { LETTERS, letterOf } from '../letters.js';
import { shareText } from '../share.jsx';

// "Explain this letter" (LETT-1 to LETT-8): what a contract, bill or letter means, always next to the words it comes from
const BAD = { blur: ['warn', "We can't read this photo", 'Put the letter flat, in good light, and hold the phone steady.'], other: ['info', "This doesn't look like a letter", 'We see a shopping list. We can explain contracts, bills and official letters.'] };
export function Explain() {
  const s = S(), f = useF({ bad: '' }), mine = s.letters || [], open = (id, v) => go('letter', v ? { id, v } : { id });
  return <Screen title="Explain this letter" sub="Contracts, bills and official letters, in words anyone can follow.">
    <div class={cx('photo paper', f.bad === 'blur' && 'blur')} role="img" aria-label="A simulated camera view of a letter"><div class="doc"><p><i /><i /><i /><i /></p></div></div>
    {f.bad ? <Note kind={BAD[f.bad][0]} title={BAD[f.bad][1]}><p>{BAD[f.bad][2]}</p><Btn small kind="second" onClick={() => f.set({ bad: '' })}>Try again</Btn></Note> : <p>Point your phone at each page. In this prototype the camera is never used, so choose a sample.</p>}
    <H2>Choose a letter</H2><Rows>{LETTERS.map((x) => <Row key={x.id} icon={x.icon} name={x.name} note={x.note} onClick={() => open(x.id)} />)}</Rows>
    {mine.length > 0 && <><H2>Your letters</H2><Rows>{mine.map((x) => { const l = letterOf(x.id), r = (x.remind || [])[0]; return <Row key={x.id} icon="FileText" name={l.name} note={r ? `Reminder on ${longDay(r)}` : `From ${l.from}`} onClick={() => open(x.id, x.v)} />; })}</Rows></>}
    <Proto items={[["A photo that can't be read", () => f.set({ bad: 'blur' }, true)], ['Something that is not a letter', () => f.set({ bad: 'other' }, true)], ['A page is missing', () => open('phone', 'gap')], ['A contract in French', () => open('rent', 'fr')]]} />
    <Note icon="Lock" title="Your letters stay yours">Only you can see them. You can delete them at any time.</Note></Screen>;
}
// The exact words behind an explanation, one press away
function Words({ l, c, fr }) {
  const [o, set] = useState(false), t = l.text.find((x) => x[0] === c), q = fr ? l.fr[c] : t.slice(1); if (!t) return null;
  return <div class="orig"><LinkBtn icon="FileText" aria-expanded={o} onClick={() => set(!o)}>{o ? 'Hide the original words' : 'See the original words'}</LinkBtn>{o && <blockquote lang={fr ? 'fr' : 'en'}><strong>{c}. {q[0]}</strong><p>{q[1]}</p></blockquote>}</div>;
}
const Fold = ({ title, children }) => { const [o, set] = useState(false); return <div class="fold"><button type="button" class="row" aria-expanded={o} onClick={() => set(!o)}><span class="txt"><strong>{title}</strong></span><Icon n={o ? 'ChevronUp' : 'ChevronDown'} s={20} w={2.6} /></button>{o && <div class="in">{children}</div>}</div>; };
const read = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en'; speechSynthesis.speak(u); } catch { toast("This browser can't read aloud."); } };

export function Letter({ id, v }) {
  const s = S(), l = letterOf(id), f = useF({ q: null }), fr = v === 'fr', lost = v === 'gap' ? l.gap : [], has = (c) => !lost.includes(c), kept = (s.letters || []).find((x) => x.id === id), txt = (x) => (typeof x === 'function' ? x(s) : x);
  const watch = l.watch.filter((x) => has(x[2])), dates = (l.dates || []).filter((x) => has(x[2])), qa = l.qa.filter((x) => has(x[2])), q = f.q !== null && qa[f.q];
  const keep = (more = {}) => act(() => { s.letters = [{ id, v, remind: [], ...kept, ...more }, ...(s.letters || []).filter((x) => x.id !== id)]; });
  const remind = (d) => { const on = kept?.remind?.includes(d); keep({ remind: on ? kept.remind.filter((x) => x !== d) : [...(kept?.remind || []), d].sort() }); toast(on ? 'Reminder removed.' : `We remind you on ${longDay(d)}, and one week before.`); };
  const all = [l.one, ...watch.map((x) => `${x[0]}. ${x[1]}`)].join(' ');
  return <Screen title={l.name} sub={`${l.type} from ${l.from}, ${plural(l.pages, 'page')}.`}>
    {fr && <Note icon="Globe" title="The original is in French">We explain it in English. The original words stay in French, so you can compare.</Note>}
    {lost.length > 0 && <Note kind="warn" title={`Page 2 of ${l.pages} is missing`}><p>So we can't tell you how to change your mind, or what it costs to leave early.</p><Btn small kind="second" onClick={() => go('letter', { id })}>Add the missing page</Btn></Note>}
    <div class={'answer ' + (l.scam ? 'no' : 'yes')}><Icon n={l.scam ? 'ShieldAlert' : 'MessageSquare'} s={30} /><div><h2>{l.scam ? "Don't pay this" : 'In short'}</h2><p>{l.one}</p></div></div>
    {'speechSynthesis' in window && <LinkBtn icon="Volume2" onClick={() => read(all)}>Read the explanation aloud</LinkBtn>}
    {l.scam && <><Btn kind="danger" icon="Flag" onClick={() => go('report-scam', { about: 'A fake letter' })}>Report this letter</Btn></>}
    {l.cost && <section class="sec"><H2>What it costs</H2><Card>{l.cost.map(([k, a, n]) => <div class="costline" key={k}><div class="mini-line"><span>{k}</span><strong>{m(a)}</strong></div>{n && <span class="note">{hid(n)}</span>}</div>)}</Card></section>}
    <section class="sec"><H2>{l.scam ? 'How we can tell' : 'Watch out for'}</H2>{watch.map(([t, x, c]) => <Card key={t}><h3>{t}</h3><p>{hid(x)}</p><Words l={l} c={c} fr={fr} /></Card>)}</section>
    {dates.length > 0 && <section class="sec"><H2>Dates to remember</H2><Rows>{dates.map(([d, w, , r]) => { const on = kept?.remind?.includes(d); return <div class="kv" key={d}><span class="txt"><strong>{longDay(d)}</strong><span class="note">{hid(w)}</span></span>{r && <button type="button" class={cx('chipbtn', on && 'on')} aria-pressed={!!on} aria-label={`Remind me on ${longDay(d)}`} onClick={() => remind(d)}>{on ? 'Reminder set' : 'Remind me'}</button>}</div>; })}</Rows></section>}
    <section class="sec"><H2>Ask about this letter</H2><div class="chips">{qa.map((x, i) => <button type="button" key={x[0]} class={cx('chip', f.q === i && 'on')} aria-pressed={f.q === i} onClick={() => f.set({ q: f.q === i ? null : i })}>{x[0]}</button>)}</div><div aria-live="polite">{q && <Card tone="soft"><h3>{q[0]}</h3><p>{hid(txt(q[1]))}</p><Words key={f.q} l={l} c={q[2]} fr={fr} /></Card>}</div></section>
    {!l.scam && <><section class="sec"><H2>What you can do now</H2><Rows>
      {l.pay && <Row icon="QrCode" name="Pay this bill" note="You check everything first" onClick={() => go('pay-bill', l.pay)} />}
      <Row icon="ChartColumn" name="See what it does to your money" note={l.changeNote(s)} onClick={() => go('decide', { items: l.change(s) })} />
      <Row icon="Star" name={kept ? 'Kept in your letters' : 'Keep this letter'} note={kept ? 'Press to delete it' : 'With the explanation and your reminders'} onClick={() => { if (kept) { act(() => { s.letters = s.letters.filter((x) => x.id !== id); }); toast('Deleted.'); } else { keep(); toast('Kept. You find it under Explain this letter.'); } }} /></Rows></section>
    <div class="card folds">
      <Fold title={l.type === 'Bill' ? 'Questions for the company' : 'Questions to ask before you sign'}><ul class="list">{l.ask.map((x) => <li key={x}>{x}</li>)}</ul><Btn small kind="second" icon="Share2" onClick={() => shareText(`Questions about: ${l.name}`, `Hello, I have some questions about this ${l.type.toLowerCase()}:\n${l.ask.map((x) => '- ' + x).join('\n')}`)}>Send these questions</Btn></Fold>
      {(l.unclear.length > 0 || lost.length > 0) && <Fold title="What the letter doesn't say"><ul class="list">{l.unclear.map((x) => <li key={x}>{x}</li>)}{lost.length > 0 && <li>Everything on the missing page</li>}</ul></Fold>}
      <Fold title="Difficult words"><dl class="gl">{l.words.map(([w, d]) => <div key={w}><dt>{w}</dt><dd>{d}</dd></div>)}</dl></Fold>
      <Fold title="The whole letter"><div class="orig"><blockquote lang={fr ? 'fr' : 'en'}>{l.text.filter((x) => has(x[0])).map(([n, h, t]) => <div key={n}><strong>{n}. {fr ? l.fr[n][0] : h}</strong><p>{fr ? l.fr[n][1] : t}</p></div>)}</blockquote></div></Fold></div></>}
    <p class="note">{l.scam ? 'Not sure? Ask someone you trust before you pay anything.' : "This helps you understand, but the letter itself is what counts. It isn't legal advice. Before a big decision, ask a consumer or tenant organisation. Many help for free."}</p>
  </Screen>;
}
