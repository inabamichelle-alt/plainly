import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import * as Ic from './icons.js';
import { S, root, session, go, back, helpGo, m, catInfo, openModal, closeModal, copy, refresh, act, top, signOut } from './store.js';
import { eur, day, groups, showIban, plain, localTime } from './lib.js';

export const Icon = ({ n, s = 24, w = 2.1 }) => <svg aria-hidden="true" class="ic" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={w} stroke-linecap="round" stroke-linejoin="round">{(Ic[n] || Ic.Circle).map(([T, a], i) => <T key={i} {...a} />)}</svg>;
export const cx = (...a) => a.filter(Boolean).join(' ');

// A button never sits there greyed out: with `why`, pressing it explains what is missing.
export function Btn({ kind = 'main', icon, children, onClick, why, small, class: c, ...p }) {
  const [said, say] = useState(null), lock = useRef(0);
  const click = (e) => { if (why) { say(why); return; } say(null); if (Date.now() - lock.current < 400 && !window.__fast) return; lock.current = Date.now(); onClick?.(e); };
  return <>{said && why && <p class="err" role="alert"><Icon n="TriangleAlert" s={22} /><span>{said}</span></p>}<button type="button" class={cx('btn', kind, small && 'small', c)} onClick={click} {...p}>{icon && <Icon n={icon} s={22} />}<span>{children}</span></button></>;
}
export const LinkBtn = ({ children, onClick, icon, ...p }) => <button type="button" class="link" onClick={onClick} {...p}>{icon && <Icon n={icon} s={20} />}<span>{children}</span></button>;
export const Avatar = ({ name, big }) => <span aria-hidden="true" class={cx('disc', big && 'big')}>{name.split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase()}</span>;
export const Me = ({ big }) => { const s = S(); return s.photo ? <span aria-hidden="true" class={cx('disc me face', big && 'big')}><svg viewBox="0 0 48 48"><rect width="48" height="48" fill="#FF836B" /><circle cx="24" cy="19" r="9" fill="#FAF8FE" /><path d="M6 48c0-12 8-18 18-18s18 6 18 18" fill="#0B4A5C" /></svg></span> : <span aria-hidden="true" class={cx('disc me', big && 'big')}>{s.initials}</span>; };

export function TopBar({ tab, home, out, backLabel = 'Back', noHelp }) {
  const s = S(), unread = s.notifs.filter((n) => !n.read && !n.done).length;
  return <div class="topbar">
    {/* My account is on Home. On the other tabs this place holds Back, which leads to Home */}
    {tab && home ? <button type="button" class="pill" onClick={() => go('my-account')}><Me /><span>My account</span></button> : <button type="button" class="pill back" onClick={back}><Icon n="ChevronLeft" w={2.6} /><span>{backLabel}</span></button>}
    <div class="tools">
      {home && <button type="button" class="tool" onClick={() => go('search')}><Icon n="Search" /><span>Search</span></button>}
      {home && <button type="button" class="tool" onClick={() => go('messages')} aria-label={unread ? `Messages, ${unread} new` : 'Messages'}><span class="bell"><Icon n="Bell" />{unread > 0 && <i>{unread}</i>}</span><span>Messages</span></button>}
      {!noHelp && top().r !== 'ask' && <button type="button" class="tool" onClick={() => helpGo()}><Icon n="CircleQuestionMark" /><span>Help</span></button>}
      {out && <button type="button" class="tool" onClick={signOut}><Icon n="LogOut" /><span>Sign out</span></button>}
    </div>
  </div>;
}
export const Screen = ({ title, sub, tab, children, step, foot, noHelp, backLabel, tone }) => <div class={cx('screen', tone)}>
  <TopBar tab={tab} noHelp={noHelp} backLabel={backLabel} />
  <header>{step && <p class="step"><span class="dots" aria-hidden="true">{Array.from({ length: step[1] }, (_, i) => <i key={i} class={i < step[0] ? 'on' : ''} />)}</span>Step {step[0]} of {step[1]}</p>}<h1 tabIndex={-1}>{title}</h1>{sub && <p class="lead">{sub}</p>}</header>
  {children}
  {foot && <div class="foot">{foot}</div>}
</div>;

// Round shortcuts: a picture with its name under it, never a picture alone. `main` is the one people need most
export const Rounds = ({ items, three }) => <div class={cx('rounds', three && 'three')}>{items.filter(Boolean).map(([l, i, fn, main]) => <button type="button" key={l} class={cx('round', main && 'main')} onClick={fn}><span class="ball" aria-hidden="true"><Icon n={i} s={26} /></span><span>{l}</span></button>)}</div>;
// One subject, one number. Two next to each other, or one under the other when the text is large
export const Tile = ({ label, value, note, art, icon, pic, onClick, children }) => <button type="button" class="card tile" onClick={onClick}><span class="tl"><span class="note">{label}</span>{icon && <span class="disc" aria-hidden="true"><Icon n={icon} s={20} /></span>}{pic}</span>{value && <strong style={{ '--n': Math.max(String(value).length, 7) }}>{value}</strong>}{note && <span class="note">{note}</span>}{children}{art && <span class="art">{art}</span>}</button>;

export const Card = ({ children, tone, class: c, ...p }) => <div class={cx('card', tone, c)} {...p}>{children}</div>;
export const H2 = ({ children, action, onAction }) => <div class="h2"><h2>{children}</h2>{action && <LinkBtn onClick={onAction}>{action}</LinkBtn>}</div>;
export const Row = ({ icon, disc, name, note, right, sub, onClick, tone, label, plainRow, more }) => {
  const T = onClick ? 'button' : 'div';
  return <T type={onClick ? 'button' : undefined} class={cx('row', tone, plainRow && 'plain')} onClick={onClick} aria-label={label}>
    {icon && <span class="disc" aria-hidden="true"><Icon n={icon} /></span>}{disc && <Avatar name={disc} />}
    <span class="txt"><strong>{name}</strong>{note && <span class="note">{note}</span>}{more}</span>
    {(right || sub) && <span class="amt"><strong>{right}</strong>{sub && <span class="note">{sub}</span>}</span>}
    {onClick && <Icon n="ChevronRight" s={20} w={2.6} />}
  </T>;
};
export const Rows = ({ children, card }) => <div class={card === false ? 'rows' : 'rows card'}>{children}</div>;
export const KV = ({ k, v, edit, onEdit, onCopy, big }) => <div class={cx('kv', big && 'bigv')}><span class="txt"><span class="note">{k}</span><strong>{v}</strong></span>{onEdit && <button type="button" class="chipbtn" onClick={onEdit} aria-label={`${edit || 'Edit'} ${k.toLowerCase()}`}>{edit || 'Edit'}</button>}{onCopy && <button type="button" class="chipbtn" onClick={onCopy} aria-label={`Copy ${k}`}>Copy</button>}</div>;
export const Note = ({ kind = 'info', title, children, icon, role }) => <div class={cx('note-box', kind)} role={role || (kind === 'warn' ? 'alert' : undefined)}><Icon n={icon || { warn: 'TriangleAlert', info: 'Info', good: 'CircleCheck' }[kind]} /><div>{title && <strong>{title}</strong>}{children && <div>{children}</div>}</div></div>;
export const Err = ({ children }) => (children ? <p class="err" role="alert"><Icon n="TriangleAlert" s={22} /><span>{children}</span></p> : null);

let fid = 0;
// maxLength is always a number: a field that takes the place of another one must not keep a limit of 0, which would block typing
export function Field({ label, hint, error, value, onInput, area, pre, max, why, req, ...p }) {
  const [id] = useState(() => 'f' + ++fid), T = area ? 'textarea' : 'input';
  return <div class="field"><label for={id}>{label}{req && <span aria-hidden="true"> *</span>}</label>{hint && <p class="note" id={id + 'h'}>{hint}</p>}
    <div class={cx('inp', error && 'bad')}>{pre && <span aria-hidden="true">{pre}</span>}<T id={id} value={value} onInput={(e) => onInput(e.currentTarget.value)} autocomplete="off" aria-required={req ? 'true' : undefined} aria-invalid={error ? 'true' : undefined} aria-describedby={cx(hint && id + 'h', error && id + 'e') || undefined} maxLength={max > 0 ? max : 5000} max={typeof max === 'string' ? max : ''} rows={area ? 3 : undefined} {...p} /></div>
    {why && <Why text={why} />}
    {error && <p class="err" role="alert" id={id + 'e'}><Icon n="TriangleAlert" s={22} /><span>{error}</span></p>}</div>;
}
// The phone's own list, so it opens as people know it
export function Select({ label, error, value, onChange, groups, empty, req }) {
  const [id] = useState(() => 'f' + ++fid), opts = (l) => l.map(([k, t]) => <option key={k} value={k} selected={k === value}>{t}</option>);
  return <div class="field"><label for={id}>{label}{req && <span aria-hidden="true"> *</span>}</label>
    <div class={cx('inp sel', error && 'bad')}><select id={id} onChange={(e) => onChange(e.currentTarget.value)} aria-required={req ? 'true' : undefined} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? id + 'e' : undefined}>{empty && <option value="" selected={!value}>{empty}</option>}{groups.map(([g, l]) => (g ? <optgroup key={g} label={g}>{opts(l)}</optgroup> : opts(l)))}</select><Icon n="ChevronDown" /></div>
    {error && <p class="err" role="alert" id={id + 'e'}><Icon n="TriangleAlert" s={22} /><span>{error}</span></p>}</div>;
}
export const Why = ({ text, label = 'Why we ask' }) => { const [o, set] = useState(false); return <div class="why"><LinkBtn icon="Info" onClick={() => set(!o)} aria-expanded={o}>{label}</LinkBtn>{o && <p>{text}</p>}</div>; };
export const Switch = ({ label, note, on, onChange }) => <button type="button" role="switch" aria-checked={on} class="switch" onClick={() => onChange(!on)}><span class="txt"><strong>{label}</strong>{note && <span class="note">{note}</span>}</span><span class="state">{on ? 'On' : 'Off'}</span><span class={cx('track', on && 'on')} aria-hidden="true"><i /></span></button>;
export const Choices = ({ label, value, onPick, items, show }) => <div class="choices" role="radiogroup" aria-label={label}>{show && <p class="lab">{label}</p>}{items.map(([k, t, n]) => <button key={k} type="button" role="radio" aria-checked={value === k} class={cx('choice', value === k && 'on')} onClick={() => onPick(k)}><span class="radio" aria-hidden="true" /><span class="txt"><strong>{t}</strong>{n && <span class="note">{n}</span>}</span></button>)}</div>;
export const Chips = ({ items, value, onPick, label }) => <div class="chips" role="group" aria-label={label}>{items.map(([k, t]) => <button key={k} type="button" class={cx('chip', value === k && 'on')} aria-pressed={value === k} onClick={() => onPick(k)}>{t}</button>)}</div>;
export const Bar = ({ part, label }) => <div class="bar" role="img" aria-label={label}><i style={{ width: Math.max(0, Math.min(100, part * 100)) + '%' }} /></div>;
// Everything a visitor can only meet by simulating it sits in this clearly marked box
export const Proto = ({ title = 'Prototype: try what could go wrong', items, open }) => { const [x, set] = useState(null), o = x ?? !!open; return <div class="proto"><button type="button" aria-expanded={o} onClick={() => set(!o)}><Icon n="Play" s={20} /><span>{title}</span><Icon n={o ? 'ChevronUp' : 'ChevronDown'} s={20} /></button>{o && <div class="chips">{items.filter(Boolean).map(([t, fn, on]) => <button key={t} type="button" class={cx('chip', on && 'on')} aria-pressed={on === undefined ? undefined : !!on} onClick={fn}>{t}</button>)}</div>}</div>; };
export const NoReal = () => <p class="noreal"><Icon n="Info" s={20} /><span>This is a prototype. Please don't type real personal or bank details.</span></p>;
export const Empty = ({ text, children }) => <Card tone="soft" class="empty"><span class="dot" aria-hidden="true" /><p>{text}</p>{children}</Card>;
export const Done = ({ title, children, actions, tone }) => <div class="done"><span class={cx('tick', tone)} aria-hidden="true"><Icon n={tone === 'stop' ? 'ShieldAlert' : tone === 'wait' ? 'Hourglass' : 'Check'} s={52} w={2.6} /></span><h1 tabIndex={-1}>{title}</h1>{children}<div class="stack">{actions}</div></div>;
export const Iban = ({ iban, bad = -1, extra }) => <span class="iban">{groups(iban).map((g, i) => <span key={i} class={i === bad ? 'bad' : ''}>{g}</span>)}{extra}</span>;

export const statusWord = (t) => ({ pending: 'On its way', declined: 'Declined', returned: 'Sent back', refused: 'Refused', released: 'Not taken' }[t.status]);
export function TxRow({ t, showDay, onClick }) {
  const cat = catInfo(t.cat), st = statusWord(t), money = m(t.amt, true), off = t.status === 'declined' || t.status === 'released' || t.status === 'refused';
  const note = [showDay ? day(t.ts) : localTime(t) + (t.tz ? ` in ${t.tz[0]}` : ''), st || cat[0]].join(', ');
  return <button type="button" class="row tx" onClick={onClick || (() => go('tx', { id: t.id }))}><span class="disc" aria-hidden="true"><Icon n={cat[1]} /></span><span class="txt"><strong>{t.name}</strong><span class="note">{note}</span></span><span class={cx('amt', off && 'off')}><strong>{money}</strong></span></button>;
}
export { shareText } from './share.jsx';

// ---------- Dialogs ----------
function Level2({ what }) {
  const [v, set] = useState(''), [err, setErr] = useState(''), tries = useRef(5), s = S();
  const check = (code) => { if (code === '000000') { tries.current--; setErr(tries.current > 0 ? `That passcode isn't right. You have ${tries.current} ${tries.current === 1 ? 'try' : 'tries'} left.` : 'Too many tries. Nothing was changed.'); set(''); if (tries.current <= 0) setTimeout(() => closeModal(false), 1600); } else if (code.length === 6) closeModal(true); };
  return <><h2 id="mt" tabIndex={-1}>Confirm it's you</h2><p>{what}</p>
    {s.biometrics && <Btn icon="ScanFace" onClick={() => closeModal(true)}>Use fingerprint or face</Btn>}
    <Field label="Or type your 6-digit passcode" type="password" inputmode="numeric" autocomplete="current-password" max={6} value={v} error={err} onInput={(x) => { const c = x.replace(/\D/g, ''); set(c); setErr(''); if (c.length === 6) check(c); }} />
    <p class="note">Prototype: any 6 digits work. 000000 shows a wrong passcode.</p>
    <Btn kind="ghost" onClick={() => closeModal(false)}>Cancel</Btn></>;
}
const Ask = ({ m: q }) => <><h2 id="mt" tabIndex={-1}>{q.title}</h2>{q.text && <p>{q.text}</p>}{q.body && q.body()}{q.select && <textarea class="copybox" readOnly rows={Math.min(9, q.select.split('\n').length + 1)} aria-label={q.title} onFocus={(e) => e.currentTarget.select()}>{q.select}</textarea>}
  <Btn kind={q.danger ? 'danger' : 'main'} onClick={() => closeModal(true)}>{q.ok || 'OK'}</Btn>{q.mid && <Btn kind="second" onClick={() => closeModal('mid')}>{q.mid}</Btn>}{q.cancel && <Btn kind={q.danger ? 'second' : 'ghost'} onClick={() => closeModal(false)}>{q.cancel}</Btn>}</>;
export function Modals() {
  const q = session.modal[session.modal.length - 1], ref = useRef();
  useLayoutEffect(() => {
    if (!q) return; const el = ref.current; el.querySelector('h2')?.focus();
    const key = (e) => { if (e.key === 'Escape') closeModal(false); if (e.key === 'Tab') { const f = [...el.querySelectorAll('button,input,textarea,select,a[href]')]; if (!f.length) return; const a = document.activeElement; if (e.shiftKey && (a === f[0] || !f.includes(a))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [q]);
  if (!q) return null;
  // Another app on the phone, drawn over Plainly (src/codes.jsx)
  if (q.kind === 'phone') return <div class="veil" key="phone"><div class="sheet os" role="dialog" aria-modal="true" aria-labelledby="mt" ref={ref}>{q.render()}</div></div>;
  return <div class="veil" onClick={(e) => e.target === e.currentTarget && closeModal(false)}><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="mt" ref={ref}>{q.kind === 'level2' ? <Level2 what={q.what} key="l" /> : q.kind === 'view' ? q.render() : <Ask m={q} />}</div></div>;
}
export const view = (render) => openModal({ kind: 'view', render });
export const pickOne = (title, items, value) => openModal({ kind: 'view', render: () => <><h2 id="mt" tabIndex={-1}>{title}</h2><Choices label={title} value={value} items={items} onPick={(k) => closeModal(k)} /><Btn kind="ghost" onClick={() => closeModal(false)}>Close</Btn></> });
export function promptFor({ title, text, label, value = '', ok = 'Save', check, max, hint, inputmode, area }) {
  const Inner = () => { const [v, set] = useState(value), [e, setE] = useState(''); return <><h2 id="mt" tabIndex={-1}>{title}</h2>{text && <p>{text}</p>}<Field label={label} hint={hint} value={v} error={e} max={max} inputmode={inputmode} area={area} onInput={(x) => { set(x); setE(''); }} /><Btn onClick={() => { const bad = check?.(v); if (bad) setE(bad); else closeModal({ v: v.trim() }); }}>{ok}</Btn><Btn kind="ghost" onClick={() => closeModal(false)}>Cancel</Btn></>; };
  return openModal({ kind: 'view', render: () => <Inner /> });
}
export { eur, showIban, plain, refresh, act, root };
