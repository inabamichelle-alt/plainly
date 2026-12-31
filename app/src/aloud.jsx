import { useEffect, useState } from 'preact/hooks';
import { toast } from './store.js';
import { Icon, cx } from './ui.jsx';

// Reading aloud, with the browser's own voice. The same button starts and stops it, and it goes quiet when its screen closes.
// The text goes sentence by sentence, because some browsers go silent in the middle of a long one
const quiet = () => { try { speechSynthesis.cancel(); } catch { /* no voice, nothing to stop */ } };
const parts = (t) => t.replace(/(€|£|\$|¥|CHF |PLN |SEK )?•+/g, 'a hidden amount').match(/[^.!?]+(?:[.!?]+(?!\s|$)[^.!?]+)*[.!?]*\s*/g) || [t];
let turn = 0, off = null;
const stop = () => { turn++; off?.(false); off = null; quiet(); };
if (typeof addEventListener === 'function') addEventListener('pagehide', stop);
const start = (t, set) => {
  stop(); const mine = turn, done = () => { if (mine === turn) stop(); }, l = parts(t);
  try { l.forEach((x, i) => { const u = new SpeechSynthesisUtterance(x.trim()); u.lang = 'en'; if (i === l.length - 1) u.onend = done; u.onerror = done; speechSynthesis.speak(u); }); off = set; set(true); } catch { stop(); toast("This browser can't read aloud."); }
};
export function Aloud({ text, label = 'Read aloud', chat }) {
  const [on, set] = useState(false);
  useEffect(() => () => { if (off === set) stop(); }, [text]);
  if (!('speechSynthesis' in window)) return null;
  return <button type="button" class={cx(chat ? 'say-btn' : 'link', on && 'talking')} onClick={() => (on ? stop() : start(text, set))}>{on ? <i class="sq" aria-hidden="true" /> : !chat && <Icon n="Volume2" s={20} />}<span>{on ? 'Stop reading' : label}</span></button>;
}
