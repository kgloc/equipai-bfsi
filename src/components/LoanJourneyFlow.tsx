"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot, User, Users, CheckCircle, Loader2,
  ShieldCheck, AlertTriangle, XCircle,
  ArrowRight, Zap, CreditCard, MessageCircle,
  ChevronDown, ChevronRight
} from "lucide-react";

/* ══════════════════════════════════════════════════
   TYPES
══════════════════════════════════════════════════ */
type MsgFrom = "ai" | "user";

interface ConsentBlock  { kind: "consent"; title: string; items: string[] }
interface CardBlock     { kind: "card"; title: string; rows: { label: string; value: string; flag?: "ok"|"warn"|"err"|"info" }[] }
interface ScoreBlock    { kind: "score"; score: number; tier: string; reasons: { icon: "ok"|"warn"|"err"; text: string }[] }
interface ProductsBlock { kind: "products"; items: { name: string; amount: string; tenure: string; color: string }[] }
interface OfferBlock    { kind: "offer"; amount: string; rate: string; emi: string; tenure: string }
interface CibilBlock    { kind: "cibil"; score: number; accounts: { type: string; lender: string; amount: string; status: string; dpd: string; flag: "ok"|"warn"|"err" }[]; signals: { label: string; value: string; flag: "ok"|"warn"|"err" }[] }
interface BsaBlock      { kind: "bsa"; income: string; foir: string; bounces: number; months: number; items: { label: string; value: string; flag: "ok"|"warn"|"err" }[]; history: { month: string; credit: number; debit: number }[] }
interface StatusBlock   { kind: "status"; label: string; variant: "success"|"info"|"warning" }

type BlockType = ConsentBlock | CardBlock | ScoreBlock | ProductsBlock | OfferBlock | CibilBlock | BsaBlock | StatusBlock;

interface Msg { id: string; from: MsgFrom; text?: string; block?: BlockType; status?: "processing"|"done"|"success" }

/* ══════════════════════════════════════════════════
   CUSTOMER MESSAGES
══════════════════════════════════════════════════ */
const makeCustomerMsgs = (consented: boolean): Msg[] => [
  {
    id: "c0", from: "ai",
    text: "Hi! Share the applicant's details to begin.",
    block: { kind: "card", title: "Required to start", rows: [
      { label: "Full Name",  value: "As per PAN card"      },
      { label: "Mobile",     value: "OTP verification"     },
      { label: "PAN Number", value: "10-char alphanumeric" },
    ]},
  },
  { id: "c1", from: "user", text: "Rahul Sharma  ·  9876543210  ·  ABCDE1234F" },
  {
    id: "c2", from: "ai", status: "done",
    text: "Identity verified instantly.",
    block: { kind: "card", title: "Identity — Verified ✓", rows: [
      { label: "PAN (ITD)",           value: "Active · Name matched",             flag: "ok" },
      { label: "Aadhaar (DigiLocker)",value: "Fetched · DOB & address captured",  flag: "ok" },
      { label: "PAN–Aadhaar Link",    value: "Linked",                            flag: "ok" },
      { label: "Pincode 400001",      value: "Tier 1 · Low risk",                 flag: "ok" },
    ]},
  },
  {
    id: "c3", from: "ai",
    text: "To proceed, Rahul's consent is required to fetch the bureau report and bank statement.",
    block: { kind: "consent", title: "Rahul, please tap to authorise:", items: [
      "CIBIL / Bureau pull (one-time, soft inquiry)",
      "Account Aggregator — 12-month bank statement",
    ]},
  },
  ...(!consented ? [] : ([
    { id: "c4", from: "user" as MsgFrom, text: "Consent given ✓ — CIBIL & Account Aggregator authorised" },
    {
      id: "c5", from: "ai" as MsgFrom, status: "done" as const,
      text: "Bureau report and bank statement fetched. BRE evaluated.",
      block: { kind: "card" as const, title: "BRE — Eligibility Summary", rows: [
        { label: "CIBIL Score",   value: "742 · Good",        flag: "ok"   as const },
        { label: "Net Income",    value: "₹68,000 / month",   flag: "ok"   as const },
        { label: "Active EMIs",   value: "₹12,000 / month",   flag: "ok"   as const },
        { label: "FOIR",          value: "17.6% (limit 50%)", flag: "ok"   as const },
        { label: "Bounces (12m)", value: "1 — within limit",  flag: "warn" as const },
      ]},
    },
    {
      id: "c6", from: "ai" as MsgFrom,
      text: "Qualified products:",
      block: { kind: "products" as const, items: [
        { name: "Personal Loan", amount: "Up to ₹8,00,000",  tenure: "12–60 months",  color: "border-blue-200 bg-blue-50 text-blue-700"      },
        { name: "Business Loan", amount: "Up to ₹25,00,000", tenure: "12–84 months",  color: "border-indigo-200 bg-indigo-50 text-indigo-700" },
        { name: "Home Loan",     amount: "Up to ₹75,00,000", tenure: "60–240 months", color: "border-emerald-200 bg-emerald-50 text-emerald-700"},
      ]},
    },
    { id: "c7", from: "user" as MsgFrom, text: "Personal Loan · ₹5,00,000 · 36 months — submitting." },
    {
      id: "c8", from: "ai" as MsgFrom, status: "done" as const,
      text: "AI Scoring complete.",
      block: { kind: "score" as const, score: 78, tier: "Low Risk · Auto-Approve", reasons: [
        { icon: "ok"   as const, text: "CIBIL 742 — strong payment history"     },
        { icon: "ok"   as const, text: "FOIR 17.6% — ample repayment capacity"  },
        { icon: "ok"   as const, text: "PAN & Aadhaar linked, no fraud signal"   },
        { icon: "warn" as const, text: "1 bounce in 12 months — monitored"       },
      ]},
    },
    {
      id: "c9", from: "ai" as MsgFrom, status: "success" as const,
      text: "Score ≥ 70 — Straight-Through Processing approved. Your offer:",
      block: { kind: "offer" as const, amount: "₹5,00,000", rate: "12.5% p.a.", emi: "₹16,728/mo", tenure: "36 months" },
    },
    {
      id: "c10", from: "ai" as MsgFrom, status: "success" as const,
      text: "🔊 Audio narrating EMI, tenure & total repayment. KFS displayed. Aadhaar eSign → NACH registered → Disbursed.",
      block: { kind: "status" as const, label: "₹5,00,000 disbursed via IMPS · Ref: EQ2024110012345", variant: "success" as const },
    },
  ] as Msg[])),
];

/* ══════════════════════════════════════════════════
   CREDIT MANAGER MESSAGES
══════════════════════════════════════════════════ */
const cmMsgs: Msg[] = [
  {
    id: "m0", from: "ai",
    text: "New application assigned — Priya Nair · PL · ₹4,00,000. AI score 58 — below threshold, needs your review.",
    block: { kind: "card", title: "Application Summary", rows: [
      { label: "AI Score",  value: "58 / 100 · Medium Risk",        flag: "warn" },
      { label: "Product",   value: "Personal Loan · ₹4L · 48m",     flag: "info" },
      { label: "PAN",       value: "BCDPN9821K · Active, Linked",   flag: "ok"   },
      { label: "Pincode",   value: "422001 · Semi-urban · Med risk", flag: "warn" },
    ]},
  },
  {
    id: "m1", from: "ai",
    text: "Bureau report — CIBIL analysis:",
    block: { kind: "cibil", score: 661,
      accounts: [
        { type: "PL", lender: "HDFC Bank",  amount: "₹2,00,000",  status: "Closed · Paid in full",   dpd: "0",       flag: "ok"   },
        { type: "HL", lender: "SBI",        amount: "₹35,00,000", status: "Active · Regular",         dpd: "0",       flag: "ok"   },
        { type: "CC", lender: "ICICI Bank", amount: "₹1,50,000",  status: "Active · Utilisation 68%", dpd: "30 (2×)", flag: "warn" },
        { type: "PL", lender: "Bajaj Fin.", amount: "₹18,000",    status: "Write-off · Settled 2021", dpd: "90+",     flag: "err"  },
      ],
      signals: [
        { label: "Closed PL (HDFC)",       value: "Paid in full — positive intent ✓", flag: "ok"   },
        { label: "Home Loan (SBI)",         value: "36 months zero DPD ✓",             flag: "ok"   },
        { label: "CC utilisation",          value: "68% — elevated",                   flag: "warn" },
        { label: "Hard enquiries (6m)",     value: "3 — slightly elevated",            flag: "warn" },
        { label: "Write-off (Bajaj 2021)",  value: "₹18K · Settled · 3 yrs ago",      flag: "err"  },
      ],
    },
  },
  {
    id: "m2", from: "ai",
    text: "Bank statement analysis — 12 months (Account Aggregator):",
    block: { kind: "bsa", income: "₹42,000", foir: "33.3%", bounces: 3, months: 12,
      items: [
        { label: "Avg Monthly Credit",    value: "₹42,000 — salary 3rd of month",        flag: "ok"   },
        { label: "Active EMIs",           value: "₹14,000/mo (SBI HL + CC min pay)",      flag: "warn" },
        { label: "FOIR (current)",        value: "33.3% — within 50% policy",             flag: "ok"   },
        { label: "FOIR (with new loan)",  value: "47.1% — tight but within limit",        flag: "warn" },
        { label: "ECS Bounces",           value: "3 (Oct, Jan, Mar) — CC ECS only",       flag: "warn" },
        { label: "Avg Closing Balance",   value: "₹8,200 — low buffer post EMIs",         flag: "warn" },
        { label: "Salary Growth",         value: "+2% over 12 months — stable",           flag: "ok"   },
        { label: "Fraud Signals",         value: "None detected",                         flag: "ok"   },
      ],
      history: [
        { month: "Dec", credit: 42000, debit: 38200 },
        { month: "Jan", credit: 42000, debit: 39800 },
        { month: "Feb", credit: 42000, debit: 37500 },
        { month: "Mar", credit: 42000, debit: 40100 },
        { month: "Apr", credit: 42500, debit: 38900 },
        { month: "May", credit: 42500, debit: 39200 },
      ],
    },
  },
  {
    id: "m3", from: "ai", status: "done",
    text: "AI Risk Scorecard:",
    block: { kind: "score", score: 58, tier: "Medium Risk · Refer", reasons: [
      { icon: "ok",   text: "FOIR 33.3% — comfortable repayment capacity"  },
      { icon: "ok",   text: "Closed PL (HDFC) paid in full — good intent"   },
      { icon: "ok",   text: "SBI Home Loan — 36 months zero DPD"            },
      { icon: "warn", text: "CC utilisation 68% — indicates cash pressure"  },
      { icon: "warn", text: "3 ECS bounces — credit card, not loan EMI"     },
      { icon: "warn", text: "Avg balance ₹8,200 — thin buffer post EMIs"    },
      { icon: "err",  text: "Write-off 2021 (₹18K) — settled, 3 yrs ago"   },
    ]},
  },
  {
    id: "m4", from: "user",
    text: "Reviewed. Write-off is 3 yrs old & settled. Home loan clean. FOIR acceptable at ₹3L. Approving reduced amount to manage risk.",
  },
  {
    id: "m5", from: "ai", status: "success",
    text: "Approved at ₹3,00,000. KFS + eSign link sent to Priya on WhatsApp.",
    block: { kind: "status", label: "₹3,00,000 disbursed via NEFT · Ref: EQ2024110014892", variant: "success" },
  },
];

/* ══════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════ */
const flagText = (f?: "ok"|"warn"|"err"|"info") =>
  f === "ok" ? "text-emerald-600" : f === "warn" ? "text-amber-600" : f === "err" ? "text-rose-600" : f === "info" ? "text-blue-600" : "text-slate-700";

const flagChip = (f: "ok"|"warn"|"err") =>
  f === "ok"   ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
  f === "warn" ? "bg-amber-50 text-amber-700 border-amber-200"       :
                 "bg-rose-50 text-rose-700 border-rose-200";

/* ══════════════════════════════════════════════════
   BLOCK RENDERERS
══════════════════════════════════════════════════ */
function CardBlock({ b }: { b: CardBlock }) {
  return (
    <div className="mt-2.5 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-100">
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{b.title}</span>
      </div>
      {b.rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between px-3 py-1.5 border-b border-slate-50 last:border-0">
          <span className="text-[10px] text-slate-400">{r.label}</span>
          <span className={`text-[10px] font-semibold ${flagText(r.flag)}`}>{r.value}</span>
        </div>
      ))}
    </div>
  );
}

function CibilBlock({ b }: { b: CibilBlock }) {
  const [open, setOpen] = useState(false);
  const scoreColor = b.score >= 700 ? "text-emerald-600" : b.score >= 650 ? "text-amber-600" : "text-rose-600";
  const scoreBg    = b.score >= 700 ? "bg-emerald-50"    : b.score >= 650 ? "bg-amber-50"    : "bg-rose-50";
  return (
    <div className="mt-2.5 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">CIBIL Report</span>
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-black ${scoreBg} ${scoreColor} border-current/20`}>
          <CreditCard className="w-2.5 h-2.5" />{b.score}
        </div>
      </div>
      <div className="px-3 pt-2 pb-1.5">
        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Loan Account History</div>
        <div className="space-y-1">
          {b.accounts.map((a, i) => (
            <div key={i} className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 border text-[10px] ${flagChip(a.flag)}`}>
              <div className="flex items-center gap-2">
                <span className="font-black text-[9px] opacity-60">{a.type}</span>
                <span className="font-semibold">{a.lender}</span>
                <span className="opacity-60">{a.amount}</span>
              </div>
              <div className="flex items-center gap-2 text-right">
                <span>{a.status}</span>
                {a.dpd !== "0" && <span className="font-black">DPD {a.dpd}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => setOpen(!open)}
        className="w-full px-3 py-1.5 text-[9px] font-bold text-blue-600 flex items-center gap-1 border-t border-slate-100 bg-blue-50/40 hover:bg-blue-50 transition-colors">
        {open ? <ChevronDown className="w-2.5 h-2.5" /> : <ChevronRight className="w-2.5 h-2.5" />}
        {open ? "Hide" : "Show"} key signals
      </button>
      {open && (
        <div className="divide-y divide-slate-50">
          {b.signals.map((s) => (
            <div key={s.label} className="flex items-center justify-between px-3 py-1.5">
              <span className="text-[10px] text-slate-400">{s.label}</span>
              <span className={`text-[10px] font-semibold ${flagText(s.flag)}`}>{s.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BsaBlock({ b }: { b: BsaBlock }) {
  const maxCredit = Math.max(...b.history.map((h) => h.credit));
  return (
    <div className="mt-2.5 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center gap-2 flex-wrap">
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Bank Statement · {b.months}M</span>
        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 ml-auto">Income {b.income}</span>
        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border ${parseFloat(b.foir) > 45 ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}>FOIR {b.foir}</span>
        {b.bounces > 0 && <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 font-bold border border-rose-200">{b.bounces} bounces</span>}
      </div>
      {/* Mini sparkline */}
      <div className="px-3 pt-2 pb-1.5">
        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Monthly Cash Flow (last 6 months)</div>
        <div className="flex items-end gap-1 h-10">
          {b.history.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
              <div className="w-full flex flex-col-reverse gap-px">
                <div className="w-full bg-blue-300 rounded-sm" style={{ height: `${(h.credit / maxCredit) * 30}px` }} />
                <div className="w-full bg-rose-200 rounded-sm" style={{ height: `${(h.debit / maxCredit) * 30}px` }} />
              </div>
              <span className="text-[8px] text-slate-400">{h.month}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="flex items-center gap-1 text-[8px] text-slate-400"><span className="w-2 h-1.5 rounded-sm bg-blue-300 inline-block" />Credit</span>
          <span className="flex items-center gap-1 text-[8px] text-slate-400"><span className="w-2 h-1.5 rounded-sm bg-rose-200 inline-block" />Debit</span>
        </div>
      </div>
      <div className="divide-y divide-slate-50 border-t border-slate-100">
        {b.items.map((item) => (
          <div key={item.label} className="flex items-center justify-between px-3 py-1.5">
            <span className="text-[10px] text-slate-400">{item.label}</span>
            <span className={`text-[10px] font-semibold ${flagText(item.flag)}`}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScoreBlock({ b }: { b: ScoreBlock }) {
  const col = b.score >= 70
    ? { ring: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-600", bar: "bg-emerald-500" }
    : b.score >= 55
    ? { ring: "border-amber-200",   bg: "bg-amber-50",   text: "text-amber-600",   bar: "bg-amber-500"   }
    : { ring: "border-rose-200",    bg: "bg-rose-50",    text: "text-rose-600",    bar: "bg-rose-500"    };
  return (
    <div className={`mt-2.5 rounded-xl border p-3 ${col.bg} ${col.ring}`}>
      <div className="flex items-center gap-3 mb-2.5">
        <div>
          <div className={`text-3xl font-black leading-none ${col.text}`}>{b.score}</div>
          <div className={`text-[9px] font-bold mt-0.5 ${col.text}`}>{b.tier}</div>
        </div>
        <div className="flex-1">
          <div className="h-2 bg-white/60 rounded-full overflow-hidden border border-white/80">
            <div className={`h-full rounded-full ${col.bar} transition-all duration-700`} style={{ width: `${b.score}%` }} />
          </div>
          <div className="flex justify-between text-[8px] text-slate-400 mt-0.5"><span>0</span><span>50</span><span>100</span></div>
        </div>
      </div>
      <div className="space-y-1">
        {b.reasons.map((r, i) => (
          <div key={i} className="flex items-start gap-1.5">
            {r.icon === "ok"   && <CheckCircle   className="w-2.5 h-2.5 text-emerald-500 mt-0.5 flex-shrink-0" />}
            {r.icon === "warn" && <AlertTriangle  className="w-2.5 h-2.5 text-amber-500   mt-0.5 flex-shrink-0" />}
            {r.icon === "err"  && <XCircle        className="w-2.5 h-2.5 text-rose-500    mt-0.5 flex-shrink-0" />}
            <span className="text-[10px] text-slate-600">{r.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductsBlock({ b }: { b: ProductsBlock }) {
  return (
    <div className="mt-2.5 space-y-1.5">
      {b.items.map((p) => (
        <div key={p.name} className={`rounded-xl px-3 py-2 border flex items-center justify-between ${p.color}`}>
          <div>
            <div className="text-[11px] font-bold">{p.name}</div>
            <div className="text-[9px] opacity-60">{p.tenure}</div>
          </div>
          <div className="text-sm font-black">{p.amount}</div>
        </div>
      ))}
    </div>
  );
}

function OfferBlock({ b }: { b: OfferBlock }) {
  return (
    <div className="mt-2.5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 p-3">
      <div className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider mb-2">Loan Offer</div>
      <div className="grid grid-cols-2 gap-1.5">
        {[{ l: "Amount", v: b.amount }, { l: "Rate", v: b.rate }, { l: "EMI", v: b.emi }, { l: "Tenure", v: b.tenure }].map((f) => (
          <div key={f.l} className="bg-white/80 rounded-lg px-2.5 py-1.5 border border-emerald-100">
            <div className="text-[8px] text-slate-400">{f.l}</div>
            <div className="text-xs font-black text-slate-900">{f.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBlock({ b }: { b: StatusBlock }) {
  const cls = b.variant === "success" ? "bg-emerald-600 text-white" : b.variant === "warning" ? "bg-amber-500 text-white" : "bg-blue-600 text-white";
  return (
    <div className={`mt-2.5 rounded-xl px-3 py-2 text-[11px] font-semibold flex items-center gap-2 ${cls}`}>
      <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />{b.label}
    </div>
  );
}

function Block({ block, onConsent, consented }: { block: BlockType; onConsent?: () => void; consented?: boolean }) {
  if (block.kind === "consent") return (
    <div className="mt-2.5 bg-white rounded-xl border border-blue-200 overflow-hidden shadow-sm">
      <div className="px-3 py-2 bg-blue-50 border-b border-blue-100">
        <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider">{block.title}</span>
      </div>
      <div className="px-3 py-2 space-y-1.5">
        {block.items.map((item) => (
          <div key={item} className="flex items-start gap-1.5 text-[10px] text-slate-600">
            <ShieldCheck className="w-3 h-3 text-blue-500 mt-0.5 flex-shrink-0" />{item}
          </div>
        ))}
      </div>
      <div className="px-3 pb-3 pt-1 flex gap-2">
        {consented ? (
          <div className="flex-1 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700 text-center flex items-center justify-center gap-1.5">
            <CheckCircle className="w-3 h-3" />Consent given
          </div>
        ) : (
          <>
            <button onClick={onConsent}
              className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-[11px] font-bold text-white text-center transition-all active:scale-95 shadow-sm">
              I Authorise ✓
            </button>
            <button className="px-3 py-2 rounded-lg border border-slate-200 text-[11px] font-semibold text-slate-500 hover:bg-slate-50 transition-all">
              Decline
            </button>
          </>
        )}
      </div>
    </div>
  );
  if (block.kind === "card")     return <CardBlock     b={block} />;
  if (block.kind === "cibil")    return <CibilBlock    b={block} />;
  if (block.kind === "bsa")      return <BsaBlock      b={block} />;
  if (block.kind === "score")    return <ScoreBlock    b={block} />;
  if (block.kind === "products") return <ProductsBlock b={block} />;
  if (block.kind === "offer")    return <OfferBlock    b={block} />;
  if (block.kind === "status")   return <StatusBlock   b={block} />;
  return null;
}

/* ══════════════════════════════════════════════════
   CHAT BUBBLE
══════════════════════════════════════════════════ */
function Bubble({ msg, i, onConsent, consented }: { msg: Msg; i: number; onConsent?: () => void; consented?: boolean }) {
  const isAi = msg.from === "ai";
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.3 }}
      className={`flex gap-2.5 ${isAi ? "" : "flex-row-reverse"}`}>
      <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm mt-0.5 ${isAi ? "bg-blue-600" : "bg-slate-700"}`}>
        {isAi ? <Bot className="w-3.5 h-3.5 text-white" /> : <Users className="w-3 h-3 text-white" />}
      </div>
      <div className={`max-w-[82%] ${isAi ? "" : "flex flex-col items-end"}`}>
        <div className={`flex items-center gap-1.5 mb-1 ${isAi ? "" : "flex-row-reverse"}`}>
          <span className="text-[9px] font-semibold text-slate-400">{isAi ? "EquipAI" : "You"}</span>
          {msg.status === "processing" && <Loader2 className="w-2.5 h-2.5 text-blue-400 animate-spin" />}
          {msg.status === "done"       && <CheckCircle className="w-2.5 h-2.5 text-blue-400" />}
          {msg.status === "success"    && <CheckCircle className="w-2.5 h-2.5 text-emerald-500" />}
        </div>
        <div className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
          isAi ? "bg-white border border-slate-200 text-slate-700 rounded-tl-sm"
               : "bg-blue-600 text-white rounded-tr-sm"
        }`}>
          {msg.text}
          {msg.block && isAi && <Block block={msg.block} onConsent={onConsent} consented={consented} />}
        </div>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════ */
const custSteps = ["Entry", "Identity", "Consent", "BRE", "Scoring", "Offer", "eSign", "Disbursed"];
const cmSteps   = ["Assigned", "CIBIL Analysis", "BSA Analysis", "AI Scorecard", "CM Review", "Disbursed"];

export default function LoanJourneyFlow() {
  const [tab, setTab]           = useState<"customer"|"cm">("customer");
  const [consented, setConsent] = useState(false);

  const msgs  = tab === "customer" ? makeCustomerMsgs(consented) : cmMsgs;
  const steps = tab === "customer" ? custSteps : cmSteps;

  return (
    <section id="loan-journey" className="relative py-20 section-stripe overflow-hidden">
      <div className="absolute inset-0 pointer-events-none grid-bg opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <div className="badge-blue mx-auto mb-4 w-fit">
            <Zap className="w-3 h-3" />Live Demo
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-3">
            AI Powered <span className="text-blue-600">Loan Journey</span>
          </h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            A conversational AI Agent guides every step — validating identity, running bureau checks, scoring, and disbursing — while the user stays in full control through a single chat.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex gap-1 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm">
            {[
              { key: "customer", label: "Customer / Sales Exec", icon: User   },
              { key: "cm",       label: "Credit Manager",        icon: Users  },
            ].map((t) => (
              <button key={t.key} onClick={() => setTab(t.key as "customer"|"cm")}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  tab === t.key ? "bg-blue-600 text-white shadow-md shadow-blue-600/20" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`}>
                <t.icon className="w-3.5 h-3.5" />{t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/80 overflow-hidden">

            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">EquipAI Loan Agent</div>
                  <div className="flex items-center gap-1.5 text-[9px] text-emerald-600 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Online · Processing securely
                  </div>
                </div>
              </div>
              <div className="hidden md:flex items-center">
                {tab === "customer" && !consented && (
                  <span className="text-[9px] px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-semibold animate-pulse">
                    Tap "I Authorise" in the chat to continue →
                  </span>
                )}
                {tab === "customer" && consented && (
                  <span className="text-[9px] px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 font-semibold">
                    Consent received — full journey unlocked ✓
                  </span>
                )}
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_220px]">
              {/* Chat */}
              <div className="p-5 space-y-4 border-r border-slate-100 max-h-[600px] overflow-y-auto">
                {msgs.map((msg, i) => (
                  <Bubble key={msg.id} msg={msg} i={i} onConsent={() => setConsent(true)} consented={consented} />
                ))}
              </div>

              {/* Sidebar */}
              <div className="hidden lg:flex flex-col p-4 bg-slate-50/60">
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">Workflow</div>
                <div className="space-y-1">
                  {steps.map((s, i) => {
                    const done = tab === "customer" ? (consented ? i < steps.length : i < 2) : i < steps.length;
                    return (
                      <div key={s} className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl transition-all ${done ? "bg-blue-50 border border-blue-100" : "opacity-30"}`}>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[8px] font-black ${done ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-400"}`}>
                          {i + 1}
                        </div>
                        <span className={`text-[10px] font-semibold ${done ? "text-blue-700" : "text-slate-400"}`}>{s}</span>
                        {done && i === steps.length - 1 && <CheckCircle className="w-3 h-3 text-emerald-500 ml-auto" />}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200">
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">AI — Background</div>
                  {(tab === "customer" ? [
                    "PAN validated (ITD)",
                    "Aadhaar via DigiLocker",
                    "Bureau pulled & parsed",
                    "AA bank statement fetched",
                    "BRE rules evaluated",
                    "ML scorecard generated",
                    "Audit trail saved",
                  ] : [
                    "Bureau full report parsed",
                    "Loan account history mapped",
                    "BSA income confirmed",
                    "FOIR calculated",
                    "Fraud signals checked",
                    "Risk scorecard generated",
                    "CM queue updated",
                  ]).map((item) => (
                    <div key={item} className="flex items-center gap-1.5 py-0.5">
                      <CheckCircle className="w-2.5 h-2.5 text-emerald-500 flex-shrink-0" />
                      <span className="text-[9px] text-slate-500">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Input bar */}
            <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/80 flex items-center gap-3">
              <div className="flex-1 flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2 shadow-sm">
                <MessageCircle className="w-3.5 h-3.5 text-slate-300" />
                <span className="text-xs text-slate-400">Type a message or click an action…</span>
              </div>
              <button className="w-8 h-8 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center shadow-md shadow-blue-600/20 transition-all">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Metrics */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { v: "< 10 min", l: "STP approval (score ≥70)",  icon: Zap,          c: "text-blue-600",    bg: "bg-blue-50 border-blue-200"      },
            { v: "Zero",     l: "Manual data entry needed",   icon: CheckCircle,  c: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
            { v: "100%",     l: "Decisions with audit trail", icon: ShieldCheck,  c: "text-violet-600",  bg: "bg-violet-50 border-violet-200"   },
            { v: "1 screen", l: "Complete journey, one chat", icon: MessageCircle,c: "text-amber-600",   bg: "bg-amber-50 border-amber-200"     },
          ].map((s) => (
            <div key={s.l} className={`rounded-2xl border p-4 flex items-center gap-3 ${s.bg}`}>
              <s.icon className={`w-5 h-5 ${s.c} flex-shrink-0`} />
              <div>
                <div className={`text-lg font-black ${s.c}`}>{s.v}</div>
                <div className="text-[10px] text-slate-500">{s.l}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
