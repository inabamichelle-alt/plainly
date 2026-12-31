import { render } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { root, S, session, useStore, load, setRoutes, top, go, act, toast, refresh, closeModal, ask, back , startAlex} from './store.js';
import { Icon, Modals, Btn } from './ui.jsx';
import { Home, HomeEdit, AddAccount, AfterBills, Search, Examples } from './screens/home.jsx';
import * as M from './screens/money.jsx';
import * as P from './screens/pay.jsx';
import * as B from './screens/bills.jsx';
import * as C from './screens/cards.jsx';
import * as F from './screens/safe.jsx';
import * as W from './screens/spend.jsx';
import * as A from './screens/profile.jsx';
import * as H from './screens/help.jsx';
import * as X from './screens/fx.jsx';
import * as I from './screens/abroad.jsx';
import * as T from './screens/travel.jsx';
import { SaveGrowth, SaveHistory } from './screens/growth.jsx';
import * as G from './screens/grow.jsx';
import * as J from './screens/together.jsx';
import * as Y from './screens/young.jsx';
import * as L from './screens/link.jsx';
import * as V from './screens/invest.jsx';
import * as N from './screens/funds.jsx';
import * as O from './screens/orders.jsx';
import * as R2 from './screens/advice.jsx';
import * as K from './screens/credit.jsx';
import * as Q from './screens/loans.jsx';
import * as U from './screens/insure.jsx';
import { Decide } from './screens/decide.jsx';
import { Explain, Letter } from './screens/letter.jsx';
import { Ask, Questions } from './screens/ask.jsx';
import { Welcome, SignIn, LogIn, RecoverIn, Brand } from './screens/sign.jsx';
import { Ping } from './codes.jsx';
import { OpenAccount } from './screens/open.jsx';
import './styles.css';

export const ROUTES = {
  home: Home, 'add-account': AddAccount, 'home-edit': HomeEdit, 'after-bills': AfterBills, search: Search, examples: Examples,
  account: M.Account, transactions: M.Transactions, tx: M.Tx, 'report-tx': M.ReportTx, 'unknown-tx': M.UnknownTx, 'not-arrived': M.NotArrived, confirmation: M.Confirmation, recall: M.Recall, divide: M.Divide, 'add-money': M.AddMoney, 'account-details': M.AccountDetails, documents: M.Documents, doc: M.Doc, statement: M.Statement, proof: M.Proof,
  payments: P.Payments, send: P.Send, 'scam-check': P.ScamCheck, held: P.Held, move: P.Move, people: P.People, 'person-new': P.PersonNew, person: P.Person, 'planned-list': P.PlannedList, planned: P.Planned, request: P.Request, requests: P.Requests, 'request-in': P.RequestIn, 'request-out': P.RequestOut, 'scam-check-req': P.RequestPay, 'pay-link': P.PayLink, split: P.SplitTx, group: P.Group,
  bills: B.Bills, 'bill-new': B.BillNew, 'bill-dd': B.BillDd, mandates: B.Mandates, mandate: B.Mandate, subscriptions: B.Subscriptions, 'dd-back': B.DdBack, 'pay-bill': B.PayBill, 'debt-help': B.DebtHelp,
  cards: C.Cards, 'card-number': C.CardNumber, 'card-pin': C.CardPin, 'card-where': C.CardWhere, 'card-wallet': C.Wallet, 'card-payments': C.CardPayments, 'card-new': C.CardNew, 'card-replace': C.CardReplace, 'card-abroad': C.CardAbroad, dispute: C.Dispute, 'dispute-status': C.DisputeStatus,
  check: F.CheckPurchase, 'fraud-tx': F.FraudTx, emergency: F.Emergency, 'scam-help': F.ScamHelp, 'report-scam': F.ReportScam, street: F.Street, trusted: F.Trusted, 'security-check': F.SecurityCheck,
  spending: W.Spending, category: W.Category, budget: W.Budget, 'category-new': W.CategoryNew, trends: W.Trends,
  'my-account': A.MyAccount, 'account-docs': A.AccountDocs, 'personal-details': A.Personal, 'new-doc': A.NewDoc, 'life-changes': A.Life, bereavement: A.Bereavement, power: A.Power, limits: A.Limits, prices: A.Prices, security: A.Security, 'was-this-you': A.WasThisYou, devices: A.Devices, passcode: A.Passcode, recover: RecoverIn, alerts: A.Alerts, display: A.Display, privacy: A.Privacy, 'close-account': A.CloseAccount, messages: A.Messages,
  currencies: X.Currencies, 'currency-open': X.CurrencyOpen, currency: X.Currency, 'currency-details': X.CurrencyDetails, convert: X.Convert, 'auto-convert': X.AutoConvert, 'rate-alerts': X.RateAlerts, rate: X.RatePage,
  abroad: I.Abroad, 'abroad-blocked': I.AbroadBlocked, transfers: I.Transfers, transfer: I.Transfer, 'abroad-plan': I.AbroadPlan, 'abroad-ask': I.AbroadAsk,
  travel: T.Travel, 'trip-new': T.TripNew, trip: T.Trip, 'trip-cost': T.TripCost, 'region-trip': T.RegionTrip, 'cash-abroad': T.CashAbroad, 'mobile-data': T.MobileData, sim: T.Sim, 'lost-abroad': T.LostAbroad,
  grow: G.Grow, 'pot-new': G.PotNew, pot: G.Pot, 'pot-move': G.PotMove, 'pot-lock': G.PotLock, 'pot-bill': G.PotBill, savings: G.Savings, 'save-growth': SaveGrowth, 'save-history': SaveHistory, 'save-move': G.SaveMove, 'save-compare': G.SaveCompare, 'fixed-new': G.FixedNew, fixed: G.Fixed, protection: G.Protection,
  shared: J.Shared, 'shared-who': J.SharedWho, 'shared-split': J.SharedSplit, 'shared-card': J.SharedCard, 'shared-alerts': J.SharedAlerts, 'shared-both': J.SharedBoth, approval: J.Approval, 'shared-leave': J.SharedLeave, 'shared-death': J.SharedDeath, 'shared-private': J.SharedPrivate, 'shared-open': J.SharedOpen,
  young: Y.Young, 'young-new': Y.YoungNew, 'young-rules': Y.YoungRules, 'young-pocket': Y.YoungPocket, 'young-task': Y.YoungTask, 'young-declined': Y.YoungDeclined,
  banks: L.Banks, 'bank-add': L.BankAdd, 'bank-hand': L.BankHand, bank: L.Bank,
  invest: V.Invest, 'invest-growth': V.InvestGrowth, 'invest-history': V.InvestHistory, 'invest-mix': V.InvestMix, rebalance: V.Rebalance, 'invest-plan': V.InvestPlan, 'invest-costs': V.InvestCosts, 'invest-docs': V.InvestDocs, 'invest-paper': V.InvestPaper, 'invest-move': V.InvestMove, 'invest-merge': V.InvestMerge,
  products: N.Products, product: N.Product, compare: N.Compare, 'product-doc': N.ProductDoc, lessons: N.Lessons, lesson: N.Lesson, knowledge: N.Knowledge, practice: N.Practice, buy: O.Buy, sell: O.Sell, order: O.Order, 'invest-check': O.InvestCheck,
  'profile-test': R2.ProfileIntro, profile: R2.Profile, recommendation: R2.Recommendation, 'loan-repay': R2.LoanRepay,
  'credit-bill': K.CreditBill, 'credit-pay': K.CreditPay, 'credit-early': K.CreditEarly, 'credit-limit': K.CreditLimit, 'credit-new': K.CreditNew, parts: K.Parts, 'part-new': K.PartNew, part: K.Part, overdraft: K.Overdraft,
  loans: Q.LoansHub, loan: Q.Loan, 'loan-end': Q.LoanEnd, 'loan-day': Q.LoanDay, 'loan-pause': Q.LoanPause, 'loan-undo': Q.LoanUndo, 'loan-help': Q.LoanHelp, 'loan-new': Q.LoanNew, 'loan-apply': Q.LoanApply, 'loan-doc': Q.LoanDoc, 'loan-check': Q.LoanCheck,
  mortgage: Q.Mortgage, 'mortgage-home': Q.MortgageHome, 'mortgage-rates': Q.MortgageRates, 'mortgage-apply': Q.MortgageApply, 'mortgage-track': Q.MortgageTrack, 'mortgage-paper': Q.MortgagePaper, 'mortgage-guide': Q.MortgageGuide,
  insurance: U.Insurance, cover: U.Cover, 'insurance-proof': U.InsuranceProof, 'insurance-needs': U.InsuranceNeeds, 'insurance-price': U.InsurancePrice, 'insurance-buy': U.InsuranceBuy, 'life-people': U.LifePeople, 'life-health': U.LifeHealth, claims: U.Claims, 'claim-new': U.ClaimNew, claim: U.Claim, cashback: U.Cashback, 'cashback-missing': U.CashbackMissing,
  decide: Decide, explain: Explain, letter: Letter,
  help: H.Help, write: H.Write, phones: H.Phones, phishing: H.Phishing, complaint: H.Complaint, 'complaint-status': H.ComplaintStatus, glossary: H.Glossary, accessibility: H.Accessible, tours: H.Tours, tour: H.Tour, situations: H.Situations, reset: H.ResetPage, prototype: H.Prototype, licenses: H.Licenses, ask: Ask, questions: Questions,
};
const TABS = [['home', 'House', 'Home'], ['payments', 'ArrowLeftRight', 'Payments'], ['cards', 'CreditCard', 'Cards'], ['grow', 'Sprout', 'Grow'], ['ask', 'MessageCircle', 'Ask']];
function App() {
  useStore();
  const p = root.prefs, inside = root.entered && root.signed && !root.open?.on, t = top(), R = ROUTES[t.r] || Home, tab = root.nav.length > 1 ? root.nav[1].r : 'home';
  const fs = p.size * (p.simple ? 1.12 : 1), body = root.open?.on ? <OpenAccount /> : !root.entered ? (root.login?.on ? <LogIn /> : <Welcome />) : !root.signed ? <SignIn key={root.newPhone ? 'n' : 'o'} /> : <R {...t.p} key={t.r + root.nav.length + (t.p.id || t.p.cat || t.p.c || t.p.bill || '')} />;
  useEffect(() => {
    // Locks after 5 minutes without activity, with a 60-second warning. Forms are kept (page 2)
    let last = Date.now(), warned = false; const hit = () => { last = Date.now(); if (warned) { warned = false; closeModal(false); } };
    const ev = ['pointerdown', 'keydown', 'scroll']; ev.forEach((e) => addEventListener(e, hit, true));
    const iv = setInterval(() => { if (!root.signed) { last = Date.now(); return; } const idle = Date.now() - last; if (idle > 36e4) { warned = false; session.modal = []; act((s, r) => { r.signed = false; }); toast('Locked to keep you safe. What you were doing is kept.'); } else if (idle > 3e5 && !warned) { warned = true; ask({ title: 'Are you still there?', text: 'Plainly locks in 60 seconds to keep you safe. What you were doing is kept.', ok: "I'm still here" }); } }, 1000);
    return () => { clearInterval(iv); ev.forEach((e) => removeEventListener(e, hit, true)); };
  }, []);
  return <div class="desk"><div class="frame"><div class={`app ${p.simple ? 'simple' : ''} ${p.contrast ? 'contrast' : ''} ${p.calm ? 'calm' : ''}`} style={{ '--fs': fs, '--tap': p.simple ? 1.2 : 1 }}>
    <div class="label">Prototype, not a real bank</div>
    {session.other ? <div class="done"><h1>Plainly is open in another tab</h1><p>To keep the numbers right, use one tab at a time.</p><Btn onClick={() => location.reload()}>Use it here</Btn></div> : <>
      {root.offline && <div class="offline" role="status"><Icon n="WifiOff" /><span>No internet. You see the last information, from today at {root.offAt || '10:30'}. Sending money is switched off.</span><button onClick={() => act((s, r) => { r.offline = false; toast('You are back online.'); })}>Try again</button></div>}
      <main id="main" inert={session.modal.length > 0}>{body}</main>
      {inside && <nav class="tabs" aria-label="Main" inert={session.modal.length > 0}>{TABS.map(([r, i, l]) => <button key={r} aria-current={(TABS.some((x) => x[0] === tab) ? tab : 'home') === r ? 'page' : undefined} onClick={() => { const leave = () => go(r); if (t.f.dirty && !t.f.done && !t.f.phase) ask({ title: 'Leave without finishing?', text: 'What you typed here will be lost.', ok: 'Leave', cancel: 'Stay here', danger: true }).then((y) => y && leave()); else leave(); }}><span><Icon n={i} /></span>{l}</button>)}</nav>}
      <div aria-live="polite" role="status">{session.toast && <div class="toast"><Icon n="Info" /><span>{session.toast}</span></div>}</div><div role="status">{!session.modal.length && <Ping />}</div><Modals /></>}
  </div></div><Side inside={inside} /></div>;
}
const Side = ({ inside }) => <aside class="side" aria-label="About the prototype"><div><Brand /><p>A fictitious bank. Everything you see is invented, and nothing is sent anywhere.</p></div>
  {inside ? <div class="card"><h2>Try a situation</h2><p class="note">See how Plainly reacts when something happens.</p><div>{H.situations().map((x) => <button key={x.id} class="sit" onClick={() => H.runSituation(x)}><Icon n={x.icon} s={22} /><span>{x.title}</span></button>)}<button class="sit" onClick={H.reset}><Icon n="RotateCcw" s={22} /><span>Reset everything</span></button></div></div>
    : <div class="card"><h2>What to try first</h2><ul class="list"><li>Send money to someone new</li><li>Freeze the card</li><li>Ask Plainly a question</li></ul><p class="note">Explore as Nina for the quickest look: any 6 digits work as the passcode. Then this panel lets you trigger situations, such as a fraud alert.</p></div>}</aside>;
setRoutes(ROUTES); load();
const link = location.hash.slice(1);
if (link && !link.includes('/') && root.signed) { if (ROUTES[link]) go(link); else setTimeout(() => { go('home'); toast("We couldn't find that page."); }, 0); }
if (!ROUTES[top()?.r]) root.nav = [{ r: 'home', p: {}, f: {} }];
render(<App />, document.getElementById('root'));
window.__plainly = { routes: Object.keys(ROUTES), get root() { return root; }, S, go, act, back, startAlex };
