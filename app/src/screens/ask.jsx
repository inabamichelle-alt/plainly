import { useEffect, useRef, useState } from 'preact/hooks';
import { S, root, act, go, toast, ask as dialog, useF, top } from '../store.js';
import { Btn, LinkBtn, Icon, TopBar, Screen, Rows, Row, H2, Field, plain, pickOne } from '../ui.jsx';
import { ALL, STAGE, byCode, answer, suggestions, dynamic } from '../assistant.js';
import { uid, plural } from '../lib.js';

// Where each prepared answer's button leads
export const TARGET = { card: ['cards'], transactions: ['transactions'], bills: ['bills'], send: ['send'], 'scam-help': ['scam-help'], 'account-details': ['account-details'], security: ['security'], documents: ['documents'], 'personal-details': ['personal-details'], request: ['request'], home: ['home'], spending: ['spending'], 'life-changes': ['life-changes'], devices: ['devices'], 'card-pin': ['card-pin'], display: ['display'], prices: ['prices'], budget: ['budget'], 'my-account': ['my-account'], 'add-money': ['add-money'], help: ['help'], questions: ['questions'], reset: ['reset'], limits: ['limits'], complaint: ['complaint'], 'close-account': ['close-account'], 'open-account': ['prototype'], alerts: ['alerts'], privacy: ['privacy'], accessibility: ['accessibility'], 'send-abroad': ['abroad'], travel: ['trip-new'], pots: ['grow'], savings: ['savings'], 'fixed-savings': ['grow'], shared: ['shared'], young: ['young'], convert: ['convert'], decide: ['decide'], explain: ['explain'] };
const FINE = { 'QA-50': ['pot-new'], 'QA-53': ['save-compare'], 'QA-262': ['save-compare'], 'QA-292': ['save-compare'], 'QA-263': ['documents'], 'QA-268': ['rate-alerts'], 'QA-271': ['lost-abroad'], 'QA-272': ['transfers'], 'QA-273': ['currency-details'], 'QA-259': ['grow'], 'QA-10': ['emergency'], 'QA-9': ['scam-help'], 'QA-22': ['card-where'], 'QA-42': ['subscriptions'], 'QA-41': ['bills'], 'QA-35': ['after-bills'], 'QA-25': ['mandates'], 'QA-13': ['debt-help'], 'QA-44': ['transactions', { q: 'Novella' }], 'QA-190': ['planned-list'], 'QA-197': ['pay-bill'], 'QA-296': ['bill-new'], 'QA-298': ['move'], 'QA-295': ['group'], 'QA-236': ['trusted'], 'QA-237': ['street'], 'QA-232': ['passcode'], 'QA-224': ['card-replace'], 'QA-242': ['life-changes', { id: 'death' }], 'QA-8': ['transactions', { from: 'month', dir: 'out' }] };
const follow = (b, code) => { const [r, p] = b.go || FINE[code] || TARGET[b.target] || ['home']; go(r, p || {}); };
export const say = (q, from) => {
  const s = S(), a = answer(q, { from }), hide = a.kind === 'secret';
  act(() => { s.chat.push({ id: uid('m'), me: true, t: hide ? 'Hidden for your safety' : q }); });
  setTimeout(() => act(() => { const misses = a.miss ? (s.misses || 0) + 1 : 0; s.misses = misses; s.chat.push({ id: uid('m'), ...a, misses }); }), root.prefs.calm ? 50 : 450);
};
const pickCode = (code, from) => say(byCode[code].question.replace('[category]', 'groceries').replace('[shop]', 'Marché Vert'), from);
export function Ask({ from = 'home', q, pushed }) {
  const s = S(), f = useF({ t: '', asked: '' }), chat = s.chat, end = useRef(), input = useRef(), last = chat[chat.length - 1], hello = `Hi ${s.first}, I can help you use Plainly and understand your money. In this prototype my answers are prepared in advance.`;
  useEffect(() => { if (q && f.asked !== q) { f.set({ asked: q }); say(q, from); } }, [q]);
  useEffect(() => { const m = document.getElementById('main'); if (chat.length && m) { const b = end.current?.previousElementSibling, me = [...(end.current?.parentElement?.querySelectorAll('.bub.me') || [])].pop(); m.scrollTop = last?.me || !me ? m.scrollHeight : Math.min(m.scrollHeight, me.offsetTop - 90); } }, [chat.length]);
  const send = (e) => { e.preventDefault(); const t = f.t.trim(); if (!t) return; if (t.length > 500) return toast('Please ask a shorter question, up to 500 characters.'); f.set({ t: '' }); say(t, from); input.current?.focus(); };
  const asked = new Set(chat.filter((m) => m.code).map((m) => m.code)), sug = suggestions(from).filter((c) => !asked.has(c));
  const menu = () => pickOne('Conversation', [['new', 'Start again', 'Keeps nothing on the screen'], ['del', 'Delete the conversation', 'It is removed from this browser']]).then((v) => v && dialog({ title: v === 'new' ? 'Start again?' : 'Delete the conversation?', ok: v === 'new' ? 'Start again' : 'Delete', cancel: 'Keep it' }).then((y) => y && act(() => { s.chat = []; s.misses = 0; toast('Done.'); })));
  const read = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en'; speechSynthesis.speak(u); } catch { toast("This browser can't read aloud."); } };
  const Q = ({ c }) => <button class="chip" onClick={() => pickCode(c, from)}>{byCode[c].question.replace('[category]', 'groceries').replace('[shop]', 'Marché Vert')}</button>;
  return <div class="screen asks"><TopBar tab={!pushed} /><header><div class="h2"><h1 tabIndex={-1}>Ask Plainly</h1><LinkBtn icon="Ellipsis" onClick={menu}>Menu</LinkBtn></div><p class="note">Prototype with prepared answers, not a real AI</p></header>
    <div class="chat" role="log" aria-live="polite" aria-label="Conversation"><div class="bub">{hello}</div>
      {chat.map((x, i) => { const isLast = i === chat.length - 1; return x.me ? <div class="bub me" key={x.id}><span class="sr">You: </span>{x.t}</div> : <div class={'bub' + (x.urgent ? ' warn' : '')} key={x.id}>
        {x.code === 'QA-7' && <Btn kind="danger" icon="Snowflake" onClick={() => go('cards')}>Freeze card</Btn>}{x.code === 'QA-8' && <Btn kind="danger" icon="Snowflake" onClick={() => go('cards')}>Freeze my card first</Btn>}
        <span>{x.text}</span>{x.card?.length > 0 && <div class="mini">{x.card.map(([k, v]) => <div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>}
        {x.button && x.code !== 'QA-7' && <Btn kind={x.urgent ? 'danger' : 'main'} onClick={() => follow(x.button, x.code)}>{x.button.label}</Btn>}{x.code === 'QA-7' && <Btn kind="second" onClick={() => go('card-replace')}>Block it and get a new one</Btn>}
        {x.options && <div class="chips">{x.options.map((c) => <Q c={c} key={c} />)}<button class="chip" onClick={() => act(() => { s.chat.push({ id: uid('m'), me: true, t: 'None of these' }, { id: uid('m'), miss: true, text: byFallback(), related: suggestions(from).slice(0, 3), misses: 1 }); })}>None of these</button></div>}
        {x.second && <div class="chips"><button class="chip" onClick={() => say(x.second, from)}>{x.second}</button></div>}{x.ask && <div class="chips"><button class="chip" onClick={() => say(x.ask, from)}>{x.ask}</button></div>}
        {isLast && x.related && !x.urgent && <div class="chips">{x.related.filter((c) => byCode[c]?.stage <= STAGE).slice(0, x.miss || x.later ? 3 : 2).map((c) => <Q c={c} key={c} />)}</div>}
        {x.misses >= 2 && isLast && <><Btn onClick={() => go('questions')}>See all questions by topic</Btn><Btn kind="second" onClick={() => go('help', { from })}>Get help another way</Btn></>}
        {isLast && !x.miss && !x.kind && !x.options && !x.urgent && x.code && <div class="fb">{x.fb ? <span class="ok">{x.fb === 'y' ? 'Thank you.' : 'Sorry about that. Try another question, or another way to get help.'}</span> : <><span>Did this help?</span><button onClick={() => act(() => { x.fb = 'y'; })}>Yes</button><button onClick={() => act(() => { x.fb = 'n'; x.misses = 2; })}>No</button></>}{'speechSynthesis' in window && <button onClick={() => read(x.text)}>Read aloud</button>}</div>}
      </div>; })}
      {last?.me && <div class="bub" aria-hidden="true">…</div>}<div ref={end} /></div>
    {!chat.length && <div class="chips">{sug.map((c) => <Q c={c} key={c} />)}</div>}
    <div class="askbar"><form onSubmit={send}><div class="inp"><input ref={input} aria-label="Your question" placeholder="Type your question" enterkeyhint="send" value={f.t} onInput={(e) => f.set({ t: e.currentTarget.value })} /></div><button type="submit" class="send" aria-label="Send question" onClick={(e) => { if (!f.t.trim()) { e.preventDefault(); toast('Type a question first, or choose one from the list.'); } }}><Icon n="Send" /></button></form>{f.t.length > 500 && <p class="err">Please ask a shorter question, up to 500 characters.</p>}<div class="two"><Btn small kind="second" onClick={() => go('questions')}>All questions</Btn><Btn small kind="second" onClick={() => go('help', { from })}>Get help another way</Btn></div></div>
  </div>;
}
import { FALLBACK } from '../assistant.js';
const byFallback = () => FALLBACK;
export function Questions() {
  const f = useF({ q: '', open: '' }), topics = [...new Set(ALL.map((a) => a.topic))].filter((t) => t !== 'Small talk'), q = plain(f.q.trim());
  const l = topics.map((t) => [t, ALL.filter((a) => a.topic === t && (!q || plain(a.question + ' ' + a.alsoAskedAs.join(' ')).includes(q)))]).filter((x) => x[1].length);
  return <Screen title="All questions" sub={`${plural(ALL.filter((a) => a.topic !== 'Small talk').length, 'question')} I can answer. No typing needed.`}><Field label="Search the questions" type="search" value={f.q} onInput={(v) => f.set({ q: v })} />{l.map(([t, a]) => <section class="sec" key={t}><div class="rows card"><button class="row" aria-expanded={!!q || f.open === t} onClick={() => f.set({ open: f.open === t ? '' : t })}><span class="txt"><strong>{t}</strong><span class="note">{plural(a.length, 'question')}</span></span><Icon n={q || f.open === t ? 'ChevronUp' : 'ChevronDown'} /></button>{(q || f.open === t) && a.map((x) => <Row key={x.code} name={x.question.replace('[category]', 'groceries').replace('[shop]', 'Marché Vert')} onClick={() => { const t = x.question.replace('[category]', 'groceries').replace('[shop]', 'Marché Vert'); go('ask', { from: 'home', q: t }); }} />)}</div></section>)}{!l.length && <p>No question matches.</p>}</Screen>;
}
