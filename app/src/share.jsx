// Sharing: email, SMS, WhatsApp or copying the text. A free prototype sends nothing, so the other apps are simulated, as in src/codes.jsx
import { useState } from 'preact/hooks';
import { S, openModal, closeModal, copy, toast } from './store.js';
import { Btn, Chips, Field, Icon, Row, Rows } from './ui.jsx';
import { VIA } from './codes.jsx';

const HOW = [['mail', 'Email'], ['sms', 'SMS'], ['wa', 'WhatsApp']];
// Letters are a name from the phone's contacts. Anything else has to be a full email or phone number
const wrongTo = (via, t) => (!t ? 'Choose or type who it goes to.' : via === 'mail' ? (t.includes('@') && !/^\S+@\S+\.\S+$/.test(t) ? 'An email looks like this: name@example.com' : '') : /@/.test(t) ? 'Type a phone number or a name.' : !/\p{L}/u.test(t) && t.replace(/\D/g, '').length < 6 ? 'This number is too short.' : '');

// The simulated app, open on a new message
function Compose({ via, title, text, to }) {
  const v = VIA[via], [who, setWho] = useState(to || ''), [msg, setMsg] = useState(text), [e, setE] = useState({}), names = S().people.filter((p) => !p.company).slice(0, 4).map((p) => p.name);
  const send = () => { const t = who.trim(), x = { who: wrongTo(via, t), msg: msg.trim() ? '' : 'The message is empty.' }; if (x.who || x.msg) { setE(x); return setTimeout(() => document.querySelector('.os [aria-invalid=true]')?.focus(), 0); } closeModal({ to: t }); };
  return <><div class="osbar"><button type="button" class="osback" onClick={() => closeModal(false)}><Icon n="ChevronLeft" w={2.6} />Back to Plainly</button></div>
    <div class="oshead"><span class="osicon"><Icon n={v.icon} /></span><div><h2 id="mt" tabIndex={-1}>{v.app}</h2><p>Simulated for this prototype. Nothing is really sent.</p></div></div>
    <Field label="To" type={via === 'mail' ? 'email' : 'text'} hint={via === 'mail' ? 'An email or a name' : 'A phone number or a name'} value={who} error={e.who} max={80} onInput={(x) => { setWho(x); setE({}); }} />
    {names.length > 0 && <Chips label="People you know" value={who} onPick={(x) => { setWho(x); setE({}); }} items={names.map((n) => [n, n])} />}
    {via === 'mail' && <p><strong>Subject:</strong> {title}</p>}
    <Field area label="Message" value={msg} error={e.msg} max={1000} onInput={(x) => { setMsg(x); setE({}); }} />
    <Btn icon="Send" onClick={send}>Send</Btn></>;
}
function Sheet({ title, text, to }) {
  const via = (k) => openModal({ kind: 'phone', render: () => <Compose via={k} title={title} text={text} to={to} /> }).then((r) => { if (!r) return; closeModal(true); toast(`Shared with ${r.to} by ${VIA[k].by}. This is a prototype, so nothing was really sent.`); });
  return <><h2 id="mt" tabIndex={-1}>How do you want to share this?</h2><textarea class="copybox" readOnly rows={Math.min(7, text.split('\n').length + 1)} aria-label={title}>{text}</textarea>
    <Rows>{HOW.map(([k, l]) => <Row key={k} icon={VIA[k].icon} name={l} onClick={() => via(k)} />)}<Row icon="Copy" name="Copy the text" onClick={() => { closeModal(true); copy(text, title); }} /></Rows>
    <Btn kind="ghost" onClick={() => closeModal(false)}>Close</Btn></>;
}
// `to` is the person it is meant for, when there is one
export const shareText = (title, text, to) => openModal({ kind: 'view', render: () => <Sheet title={title} text={text} to={to} /> });
