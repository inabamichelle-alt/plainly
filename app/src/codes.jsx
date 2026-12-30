// Secret codes. Plainly never shows them: they arrive outside the app, in the phone's own Messages, WhatsApp or Email.
// A free prototype can't send real messages, so those three are simulated here, with their own look
import { useEffect, useState } from 'preact/hooks';
import { root, act, session, refresh, openModal, closeModal, toast, copy } from './store.js';
import { Btn, Choices, Field, Icon, LinkBtn, Note, Proto } from './ui.jsx';

export const VIA = { sms: { by: 'SMS', app: 'Messages', icon: 'MessageSquare' }, wa: { by: 'WhatsApp', app: 'WhatsApp', icon: 'MessageCircle' }, mail: { by: 'email', app: 'Email', icon: 'Mail' } };
const CODES = ['482913', '605174', '739028', '218465', '957306'];
const last = (to) => (root.codes || []).filter((c) => c.to === to).at(-1);
export const sendCode = (via, to) => act((s, r) => { const n = (r.codeNo = (r.codeNo || 0) + 1); r.codes = [...(r.codes || []), { n, via, to, code: CODES[(n - 1) % CODES.length] }].slice(-6); });
const spaced = (c) => c.replace(/(...)(...)/, '$1 $2');

export const ViaChoice = ({ value, onPick }) => <Choices show label="How should we send you the code?" value={value} onPick={onPick} items={[['sms', 'SMS', 'A text message'], ['wa', 'WhatsApp', 'If you use WhatsApp with this number']]} />;

// The simulated app on the phone
function Inbox({ via, to }) {
  const v = VIA[via], [done, setDone] = useState(0), list = (root.codes || []).filter((c) => c.via === via && c.to === to);
  const take = async (c) => { try { await navigator.clipboard.writeText(c.code); setDone(c.n); } catch { copy(c.code, 'Code'); } };
  return <><div class="osbar"><button type="button" class="osback" onClick={() => closeModal(true)}><Icon n="ChevronLeft" w={2.6} />Back to Plainly</button></div>
    <div class="oshead"><span class="osicon"><Icon n={v.icon} /></span><div><h2 id="mt" tabIndex={-1}>{v.app}</h2><p>Simulated for this prototype</p></div></div>
    <p class="osfrom">From Plainly, today</p>
    {list.map((c) => <div class="bubble" key={c.n}><p><strong>{spaced(c.code)}</strong> is your Plainly code. Don't share it with anyone. We never ask for it by phone.</p><button type="button" onClick={() => take(c)}><Icon n={done === c.n ? 'Check' : 'Copy'} s={20} /><span role="status">{done === c.n ? 'Copied' : 'Copy the code'}</span></button></div>)}</>;
}
const focusCode = () => setTimeout(() => document.querySelector('#main input[autocomplete=one-time-code]')?.focus(), 30);
const openInbox = (via, to) => { session.ping = null; openModal({ kind: 'phone', render: () => <Inbox via={via} to={to} /> }).then(focusCode); };

// The phone's notification. It says that a message came, not what the code is
export function Ping() {
  const c = session.ping; if (!c) return null; const v = VIA[c.via];
  return <div class="ping"><button type="button" class="open" onClick={() => openInbox(c.via, c.to)}><span class="osicon"><Icon n={v.icon} /></span><span class="txt"><span>{v.app}, now</span><strong>New message from Plainly</strong><span>Press to read it</span></span></button><button type="button" class="shut" aria-label="Close the notification" onClick={() => { session.ping = null; refresh(); }}><Icon n="X" /></button></div>;
}

// The screen where the code is typed. `to` is the number or email, `again` sends a new one, `onEdit` changes the number
export function CodeForm({ to, via, onVia, onOk, onEdit, editLabel = 'Change the number' }) {
  const [v, set] = useState(''), [e, setE] = useState(''), [n, setN] = useState(0), [wait, setW] = useState(30), now = last(to), app = VIA[via], other = via === 'sms' ? 'wa' : 'sms';
  useEffect(() => { if (!now) sendCode(via, to); }, []);
  useEffect(() => { const t = setTimeout(() => { session.ping = last(to); refresh(); }, 900); return () => { clearTimeout(t); session.ping = null; setTimeout(refresh, 0); }; }, [now?.n]);
  useEffect(() => { if (wait <= 0) return; const t = setTimeout(() => setW(wait - 1), 1000); return () => clearTimeout(t); }, [wait]);
  const wrong = (msg) => { setN(n + 1); set(''); setE(n + 1 >= 5 ? '' : msg); focusCode(); }, left = Math.max(4 - n, 0), tries = `You have ${left} more ${left === 1 ? 'try' : 'tries'}.`;
  const resend = (x) => { sendCode(x, to); setW(30); set(''); setE(''); };
  const check = () => (now && v === now.code ? onOk() : v.length < 6 ? (setE('The code has 6 digits.'), focusCode()) : wrong((root.codes || []).some((c) => c.to === to && c.code === v) ? `That's an older code. Use the newest message. ${tries}` : `That code isn't right. ${tries}`));
  if (n >= 5) return <><Note kind="warn" title="Too many wrong codes">You can try again in 15 minutes, at 10:45.</Note><Proto open title="Prototype" items={[['Skip the 15 minutes', () => { setN(0); setW(0); }]]} /><Btn kind="second" onClick={onEdit}>{editLabel}</Btn></>;
  return <><p>We sent a 6-digit code by {app.by} to <strong style="display:inline-block;max-width:100%;overflow-wrap:anywhere">{to}</strong>. Open the message, then type the code here.</p>
    <Field label="6-digit code" inputmode="numeric" autocomplete="one-time-code" max={7} value={v} error={e} onInput={(x) => { set(x.replace(/\D/g, '')); setE(''); }} /><Btn onClick={check}>Continue</Btn>
    <div class="proto osnote"><p>This prototype can't send real messages. Your code is waiting in a simulated {app.app} app.</p><Btn small kind="second" icon={app.icon} onClick={() => openInbox(via, to)}>Open {app.app}</Btn></div>
    <h2>Didn't get it?</h2>
    <Btn kind="second" why={wait > 0 ? `You can ask for a new code in ${wait} seconds.` : null} onClick={() => { resend(via); toast('We sent a new code.'); }}>Send a new code</Btn>
    {via !== 'mail' && <><LinkBtn icon={VIA[other].icon} onClick={() => { onVia(other); resend(other); toast(`We sent a new code by ${VIA[other].by}.`); }}>Send it by {VIA[other].by} instead</LinkBtn><LinkBtn icon="Phone" onClick={() => { toast('In a real app, we would call you and read the code.'); }}>Call me instead</LinkBtn></>}<LinkBtn onClick={onEdit}>{editLabel}</LinkBtn>
    <Proto items={[['A wrong code', () => wrong(`That code isn't right. ${tries}`)], ['The code expired', () => { set(''); setE('This code is too old. Ask for a new one.'); setW(0); }]]} /></>;
}
