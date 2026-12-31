import { useEffect, useState } from 'preact/hooks';
import { S, root, act, toast, ask, session, go, copy, scrollTop, signIn, wrongPass } from '../store.js';
import { CodeForm, sendCode } from '../codes.jsx';
import { Btn, LinkBtn, Note, Field, Rows, Row, Proto, Icon, Me, Card, Choices, NoReal, Done } from '../ui.jsx';
import { Phone } from './help.jsx';
import { ScamHelp } from './safe.jsx';
import { BereavementBody, badCode, NINA_BIRTH } from './profile.jsx';
import { addWorking, longDay, TODAY } from '../lib.js';

export const Brand = () => <span class="brand">Plainly<i aria-hidden="true" /></span>;
export const startOpen = () => { act((s, r) => { r.login = null; r.open = r.open || { v: 2, step: 0, a: {} }; r.open.on = true; }); scrollTop(); };
export const startLogin = () => { act((s, r) => { if (r.open) r.open.on = false; r.entered = false; r.signed = false; r.login = { on: true, id: '' }; }); scrollTop(); };
export function Welcome() {
  return <div class="welcome"><div class="art"><h1 tabIndex={-1}>Plainly</h1><p>Banking for all</p></div><div class="in">{session.note && <Note>{session.note}</Note>}<p>A bank app that says things simply. This is a prototype with invented people and money. For a quick look, explore it as Nina, an example customer.</p><Btn onClick={startOpen}>{root.open?.step > 0 ? 'Continue creating your account' : 'Create an account'}</Btn><Btn kind="second" onClick={startLogin}>Sign in</Btn><Btn kind="ghost" onClick={() => act((s, r) => { r.entered = true; r.active = 'nina'; r.signed = false; })}>Explore as Nina</Btn></div></div>;
}
const clock = (ms) => `${Math.floor(ms / 60000)} min ${String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')} s`;
const Back = ({ onClick }) => <button class="pill back" style={{ alignSelf: 'flex-start' }} onClick={onClick}><Icon n="ChevronLeft" w={2.6} />Back</button>;
// Help that works without signing in (SIGN-4). `mine` says whether this phone knows whose cards to freeze
function Urgent({ view, onBack, mine }) {
  const s = S(), Freeze = () => (mine ? <Btn kind="danger" icon="Snowflake" onClick={() => { act(() => { s.cards.forEach((c) => { if (c.status === 'active') c.frozen = true; }); }); toast('All your cards are frozen.'); }}>Freeze all my cards</Btn> : null), sure = mine && s.cards.every((c) => c.frozen);
  if (view === 'lost') return <div class="screen"><Back onClick={onBack} /><h1 tabIndex={-1}>Lost card or phone</h1><p>{mine ? 'You can stop everything without signing in.' : 'Call us, and we block your cards at once. You can also sign in on any phone and freeze them yourself.'}</p><Freeze />{sure && <Note kind="good" title="Your cards are frozen">Sign in later to unfreeze them.</Note>}<Phone what="Lost or stolen card, day and night" num="+32 2 555 01 11" /></div>;
  if (view === 'scam') return <div class="screen"><Back onClick={onBack} /><h1 tabIndex={-1}>Hang up now. Plainly is not calling you.</h1><Note kind="warn" title="Plainly never asks for your passcode">We never ask you to move money to keep it safe.</Note><Freeze /><Phone what="Fraud line, day and night" num="+32 2 555 01 12" /></div>;
  return <div class="screen"><Back onClick={onBack} /><h1 tabIndex={-1}>When someone dies</h1><BereavementBody /><Card><strong>care@plainly.example</strong><p class="note">Example address. You don't need an account to write.</p></Card></div>;
}
const UrgentRows = ({ onPick }) => <Rows><Row icon="CreditCard" name="Lost card or phone" onClick={() => onPick('lost')} /><Row icon="ShieldAlert" name="I think I'm being scammed" onClick={() => onPick('scam')} /><Row icon="Flower2" name="Someone died" note="What to do about their account" onClick={() => onPick('death')} /></Rows>;
const useLock = () => { const g = root.sign, locked = g.until > Date.now(), [, tick] = useState(0); useEffect(() => { if (!locked) return; const t = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(t); }, [locked]); return locked; };
const Locked = ({ onForgot }) => <><Note kind="warn" title="Too many tries">You can try again in {clock(root.sign.until - Date.now())}. This keeps your money safe.</Note><Btn kind="second" onClick={onForgot}>I forgot my passcode</Btn><Proto open title="Prototype" items={[['Skip the 15 minutes', () => act((x, r) => { r.sign = { ...r.sign, until: 0 }; })]]} /></>;

// Signing in on a phone that doesn't know you yet, or with another account: email and passcode, then a code (SIGN-6)
export function LogIn() {
  const l = root.login, [id, setId] = useState(l.id || ''), [pass, setP] = useState(''), [err, setE] = useState({}), [view, setV] = useState(''), locked = useLock(), all = [root.nina, root.alex].filter(Boolean);
  const find = (x) => { const k = x.trim().toLowerCase().replace(/\s/g, ''); return all.find((a) => k && (a.details.email.toLowerCase() === k || a.number.toLowerCase().replace(/\W/g, '') === k.replace(/\W/g, ''))); }, who = l.step === 'code' && all.find((a) => a.id === l.who);
  const show = (v) => { setV(v); scrollTop(); }, set = (x) => { act((s, r) => { r.login = { ...r.login, ...x }; }); scrollTop(); }, enter = (a) => { signIn(a.id); act((s, r) => { r.nav = [{ r: 'home', p: {}, f: {} }]; }); scrollTop(); };
  const submit = () => {
    const e = { id: id.trim() ? '' : 'Type your email or customer number.', pass: pass.length === 6 ? '' : 'Your passcode has 6 digits.' }; if (e.id || e.pass) { setE(e); setTimeout(() => document.querySelector('#main [aria-invalid=true]')?.focus(), 0); return; }
    const a = find(id);
    if (!a || pass === '000000') { const r = wrongPass(); setP(''); if (r.must) return show('recover'); return setE(r.left > 0 ? { all: `This email or passcode isn't right. Check both. You have ${r.left} ${r.left === 1 ? 'try' : 'tries'} left.` } : {}); }
    if ((root.known || []).includes(a.id)) return enter(a);
    sendCode('sms', a.details.phone); set({ step: 'code', who: a.id, id, via: 'sms' });
  };
  if (view === 'recover') { const a = find(id) || root.nina; return <Recover onBack={() => show('')} onDone={() => enter(a)} birth={a.id === 'nina' ? NINA_BIRTH : []} must={root.sign.rounds >= 2} who={a.id} />; }
  if (view) return <Urgent view={view} onBack={() => show('')} />;
  if (who) return <div class="screen"><Back onClick={() => set({ step: '' })} /><header><h1 tabIndex={-1}>Type the code we sent</h1><p class="lead">This is the first time you sign in on this phone, so we check that it's you.</p></header><CodeForm to={who.details.phone} via={l.via} onVia={(x) => act((s, r) => { r.login.via = x; })} onOk={() => enter(who)} onEdit={() => { set({ step: '' }); show('recover'); }} editLabel="I don't have this number anymore" /></div>;
  const example = (a) => () => { setId(a.details.email); setP('246810'); setE({}); };
  return <div class="screen signin"><Back onClick={() => { act((s, r) => { r.login = null; }); scrollTop(); }} /><header><h1 tabIndex={-1}>Sign in</h1></header>
    {locked ? <Locked onForgot={() => show('recover')} /> : <>
      <Proto open title="Prototype: use an example" items={[['Nina Keller, example customer', example(root.nina)], root.alex && [`${root.alex.details.name}, the account you created`, example(root.alex)]]} />
      {err.all && <p class="err" role="alert"><Icon n="TriangleAlert" s={22} /><span>{err.all}</span></p>}
      <Field label="Email or customer number" value={id} error={err.id} inputmode="email" autocomplete="username" autocapitalize="none" spellcheck={false} max={80} onInput={(v) => { setId(v); setE({}); }} />
      <Field label="Your 6-digit passcode" type="password" inputmode="numeric" autocomplete="current-password" max={6} value={pass} error={err.pass} onInput={(v) => { setP(v.replace(/\D/g, '')); setE({}); }} />
      <Btn onClick={submit}>Sign in</Btn><LinkBtn onClick={() => show('recover')}>I forgot my passcode</LinkBtn><p class="note">Any 6 digits work as a passcode here. Please don't type real details.</p></>}
    <h2>New to Plainly?</h2><Btn kind="second" onClick={startOpen}>Create an account</Btn>
    <h2>Need help now?</h2><UrgentRows onPick={show} /></div>;
}
export function SignIn() {
  const s = S(), g = root.sign, [v, set] = useState(''), [err, setE] = useState(''), [face, setF] = useState(0), [view, setV] = useState(''), locked = useLock();
  const enter = () => signIn();
  const check = (c) => { if (c !== '000000') return enter(); set(''); const r = wrongPass(); setE(r.left > 0 ? `That passcode isn't right. You have ${r.left} ${r.left === 1 ? 'try' : 'tries'} left.` : ''); if (r.must) setV('recover'); };
  if (view === 'recover') return <Recover onBack={() => setV('')} onDone={enter} must={g.rounds >= 2} birth={s.id === 'nina' ? NINA_BIRTH : []} />;
  if (view) return <Urgent view={view} onBack={() => setV('')} mine />;
  return <div class="screen signin"><Brand /><div class="who"><Me big /><div><h1 tabIndex={-1}>Hello {s.details.preferred}</h1><p>{root.newPhone ? "You're on a new phone. Confirm it's you." : 'Sign in to Plainly'}</p></div></div>
    {root.newPhone && <Note title="New phone">You can sign out the lost phone in the next step. For 24 hours, transfers to new people are limited to €500.00.</Note>}
    {locked ? <Locked onForgot={() => setV('recover')} />
      : <>{s.biometrics && !root.noFace && face < 2 && <Btn icon="ScanFace" onClick={enter}>Use fingerprint or face</Btn>}{face >= 2 && <Note>We couldn't recognise you this time. Please use your passcode.</Note>}{root.noFace && <Note title="A new fingerprint was added to this phone">To keep you safe, use your passcode this time. Then fingerprint works again.</Note>}
        <Field label="Your 6-digit passcode" type="password" inputmode="numeric" autocomplete="current-password" max={6} value={v} error={err} onInput={(x) => { const c = x.replace(/\D/g, ''); set(c); setE(''); if (c.length === 6) check(c); }} /><p class="note">Prototype: any 6 digits work, for example 246810. 000000 shows a wrong passcode.</p><LinkBtn onClick={() => setV('recover')}>I forgot my passcode</LinkBtn></>}
    <Btn kind="second" icon="UserRound" onClick={startLogin}>Use another account</Btn>
    <UrgentRows onPick={setV} />
    <Proto title="Prototype: try a sign-in problem" items={[["Face isn't recognised", () => { setF(face + 1); if (!face) toast('Not recognised. Try once more.'); }], ['A new fingerprint on this phone', () => act((x, r) => { r.noFace = true; })], ['This phone is too old', () => ask({ title: 'This phone is too old for the newest version', text: "You can still see your money and freeze your card. Sending money and fingerprint won't work, because this phone no longer gets safety updates. Your account and card work as usual.", ok: 'I understand' })]]} /></div>;
}
export function Recover({ onBack, onDone, must, birth = NINA_BIRTH, who }) {
  const [n, set] = useState(0), [a, setA] = useState(''), [b, setB] = useState(''), [e, setE] = useState(''), T = ['Which document do you have?', 'Now a photo of your face', 'Choose a new passcode'];
  return <div class="screen"><button class="pill back" style={{ alignSelf: 'flex-start' }} onClick={() => (n ? set(n - 1) : onBack())}><Icon n="ChevronLeft" w={2.6} />Back</button><header><p class="step">Step {n + 1} of 3</p><h1 tabIndex={-1}>{T[n]}</h1></header>{must && n === 0 && <Note title="Too many wrong tries">Confirm your identity to go on.</Note>}
    {n === 0 && <><p>We confirm it's you. You don't need your old phone number.</p><Rows>{['Identity card', 'Passport', 'Residence permit'].map((x) => <Row key={x} icon="IdCard" name={x} onClick={() => set(1)} />)}</Rows></>}
    {n === 1 && <><Selfie /><p>The camera is never used in this prototype.</p><Btn icon="Camera" onClick={() => set(2)}>Take a simulated photo</Btn></>}
    {n === 2 && <><Field label="New passcode, 6 digits" type="password" inputmode="numeric" max={6} autocomplete="new-password" value={a} onInput={(x) => { setA(x.replace(/\D/g, '')); setE(''); }} /><Field label="Type it again" type="password" inputmode="numeric" max={6} autocomplete="new-password" value={b} error={e} onInput={(x) => { setB(x.replace(/\D/g, '')); setE(''); }} /><Btn onClick={() => { const x = badCode(a, birth) || (a !== b ? 'The two passcodes are different.' : ''); if (x) return setE(x); act((s, r) => { const x = r[who] || s; x.recovered = true; x.passChanged = true; }); toast('New passcode saved.'); onDone(); }}>Save and sign in</Btn></>}</div>;
}
export const RecoverIn = () => <Recover birth={S().id === 'nina' ? NINA_BIRTH : []} onBack={() => history.length && go('security')} onDone={() => go('security')} />;
export const Selfie = ({ bad }) => <div class={'photo oval ' + (bad || '')} role="img" aria-label="A simulated photo of a face"><div class="doc"><svg viewBox="0 0 140 180"><rect width="140" height="180" fill="#DCD2F5" /><circle cx="70" cy="76" r="32" fill="#FF836B" /><path d="M14 190c0-46 26-66 56-66s56 20 56 66" fill="#0B4A5C" /></svg></div></div>;
