"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot, User, Users, CheckCircle, Clock, Loader2,
  ShieldCheck, FileSearch, Settings2, BrainCircuit,
  Gift, FileSignature, Landmark, Volume2, MessageSquare,
  XCircle, ChevronRight, ArrowRight, Zap
} from "lucide-react";

/* ─── Types ─── */
type MsgType = "ai" | "user";
type BubbleStatus = "done" | "processing" | "waiting" | "success" | "error";

interface AiCard {
  type: "card";
  title: string;
  items: { label: string; value: string; status?: "ok" | "warn" | "err" }[];
}
interface AiProducts {
  type: "products";
  items: { name: string; amount: string; tenure: string; color: string }[];
}
interface AiScore {
  type: "score";
  score: number;
  tier: string;
  recommendation: string;
}
interface AiOffer {
  type: "offer";
  amount: string;
  rate: string;
  emi: string;
  tenure: string;
}
interface AiAction {
  type: "action";
  label: string;
  variant: "primary" | "success" | "warning";
}

type AiExtra = AiCard | AiProducts | AiScore | AiOffer | AiAction;

interface Msg {
  id: string;
  from: MsgType;
  text: string;
  status?: BubbleStatus;
  extra?: AiExtra;
  avatar?: string;
}

/* ─── Customer / Sales conversation ─── */
const customerMsgs: Msg[] = [
  {
    id: "c0", from: "ai",
    text: "Hello! I'm your AI Loan Assistant. To get started, please share the applicant's basic details.",
    extra: { type: "card", title: "Required to begin", items: [
      { label: "Full Name", value: "As per PAN card" },
      { label: "Mobile Number", value: "OTP will be sent" },
      { label: "PAN Number", value: "10-character alphanumeric" },
    ]},
  },
  {
    id: "c1", from: "user",
    text: "Name: Rahul Sharma  |  Mobile: 9876543210  |  PAN: ABCDE1234F",
  },
  {
    id: "c2", from: "ai", status: "processing",
    text: "Got it. Verifying identity in the background — this takes a few seconds.",
    extra: { type: "card", title: "AI Agent is working…", items: [
      { label: "PAN Validation (ITD)", value: "Checking…" },
      { label: "Aadhaar via DigiLocker", value: "Fetching…" },
      { label: "PAN–Aadhaar Link", value: "Verifying…" },
      { label: "Pincode Risk Mapping", value: "Analysing…" },
    ]},
  },
  {
    id: "c3", from: "ai", status: "done",
    text: "Identity verified successfully. Here's what I found:",
    extra: { type: "card", title: "Identity Check — Complete", items: [
      { label: "PAN Status",           value: "Active · Name matched",          status: "ok"   },
      { label: "Aadhaar (DigiLocker)", value: "Fetched · DOB & address captured", status: "ok" },
      { label: "PAN–Aadhaar Link",     value: "Linked ✓",                        status: "ok"  },
      { label: "Pincode (400001)",      value: "Low risk · Tier 1 city",          status: "ok"  },
    ]},
  },
  {
    id: "c4", from: "ai",
    text: "To proceed, I need the applicant's consent to fetch their CIBIL report and bank statement. Please confirm.",
    extra: { type: "action", label: "Customer gives consent — Proceed", variant: "primary" },
  },
  {
    id: "c5", from: "user", text: "Customer has given consent for bureau pull and Account Aggregator." },
  {
    id: "c6", from: "ai", status: "processing",
    text: "Fetching bureau report and 12-month bank statement simultaneously…",
    extra: { type: "card", title: "Fetching data…", items: [
      { label: "CIBIL Report", value: "Pulling via bureau API…" },
      { label: "Bank Statement (AA)", value: "Fetching via Account Aggregator…" },
    ]},
  },
  {
    id: "c7", from: "ai", status: "done",
    text: "Data fetched. Running BRE (Business Rules Engine) to check product eligibility…",
    extra: { type: "card", title: "BRE — Eligibility Parameters", items: [
      { label: "CIBIL Score",   value: "742 · Good",        status: "ok"   },
      { label: "Income (Net)",  value: "₹68,000 / month",   status: "ok"   },
      { label: "Existing EMIs", value: "₹12,000 / month",   status: "ok"   },
      { label: "FOIR",          value: "17.6% (Limit: 50%)",status: "ok"   },
      { label: "Bounce Count",  value: "1 in 12 months",    status: "warn" },
    ]},
  },
  {
    id: "c8", from: "ai",
    text: "Based on the BRE, the applicant qualifies for the following products. Please select one:",
    extra: { type: "products", items: [
      { name: "Personal Loan",  amount: "Up to ₹8,00,000",  tenure: "12–60 months",  color: "border-blue-200 bg-blue-50 text-blue-700"    },
      { name: "Business Loan",  amount: "Up to ₹25,00,000", tenure: "12–84 months",  color: "border-indigo-200 bg-indigo-50 text-indigo-700" },
      { name: "Home Loan",      amount: "Up to ₹75,00,000", tenure: "60–240 months", color: "border-emerald-200 bg-emerald-50 text-emerald-700"},
    ]},
  },
  {
    id: "c9", from: "user", text: "Personal Loan · ₹5,00,000 · 36 months. Submitting application." },
  {
    id: "c10", from: "ai", status: "processing",
    text: "Application submitted. AI Scoring Engine is analysing all data points now…",
  },
  {
    id: "c11", from: "ai", status: "done",
    text: "Scoring complete. The applicant's AI Score is:",
    extra: { type: "score", score: 78, tier: "Low Risk", recommendation: "Approve" },
  },
  {
    id: "c12", from: "ai", status: "success",
    text: "Score is above 70 — Straight Through Processing approved! Generating offer…",
    extra: { type: "offer", amount: "₹5,00,000", rate: "12.5% p.a.", emi: "₹16,728/mo", tenure: "36 months" },
  },
  {
    id: "c13", from: "ai",
    text: "Customer clicks 'Get My Loan'. Audio narration begins — explaining tenure, interest rate, EMI, and total repayment. KFS (Key Facts Statement) is displayed on screen.",
    extra: { type: "action", label: "🔊  Audio playing · KFS displayed · Proceeding to eSign", variant: "success" },
  },
  {
    id: "c14", from: "ai", status: "success",
    text: "Loan agreement signed via Aadhaar eSign. NACH mandate registered. Disbursement triggered.",
    extra: { type: "card", title: "Disbursement — Complete ✓", items: [
      { label: "Amount Disbursed",  value: "₹5,00,000",          status: "ok" },
      { label: "Mode",              value: "IMPS — Instant",      status: "ok" },
      { label: "Reference No.",     value: "EQ2024110012345",     status: "ok" },
      { label: "Customer Notified", value: "SMS + WhatsApp sent", status: "ok" },
    ]},
  },
];

/* ─── Credit Manager conversation ─── */
const cmMsgs: Msg[] = [
  {
    id: "m0", from: "ai",
    text: "New application assigned to your queue. The AI score is below 70 — your review is required.",
    extra: { type: "card", title: "Application — Priya Nair · PL · ₹4,00,000", items: [
      { label: "AI Score",    value: "58 / 100 · Medium Risk",  status: "warn" },
      { label: "Product",     value: "Personal Loan",           status: "ok"   },
      { label: "Amount",      value: "₹4,00,000 · 48 months",  status: "ok"   },
      { label: "Assigned to", value: "You — priority: High",   status: "warn" },
    ]},
  },
  {
    id: "m1", from: "ai",
    text: "Here is the complete AI analysis for your review:",
    extra: { type: "card", title: "Full AI Analysis", items: [
      { label: "Pincode Risk",         value: "Medium · Semi-urban (422001)",     status: "warn" },
      { label: "PAN–Aadhaar",          value: "Linked ✓",                         status: "ok"   },
      { label: "CIBIL Score",          value: "661 · Fair",                        status: "warn" },
      { label: "Write-offs",           value: "1 write-off in 2021 · Settled",     status: "warn" },
      { label: "Overdue / DPD",        value: "DPD 30 — 2 times in 24 months",    status: "warn" },
      { label: "Income (Net)",         value: "₹42,000 / month",                   status: "ok"   },
      { label: "Existing EMIs",        value: "₹14,000 / month",                   status: "warn" },
      { label: "FOIR",                 value: "33.3% · Within policy",             status: "ok"   },
      { label: "BSA — Bounces",        value: "3 bounces in 12 months",            status: "warn" },
      { label: "BSA — Avg Balance",    value: "₹8,200 · Low buffer",               status: "warn" },
      { label: "AI Scorecard",         value: "58 / 100 · Refer for review",       status: "warn" },
    ]},
  },
  {
    id: "m2", from: "ai",
    text: "Based on the analysis, there are some risk indicators. Please review and add your remarks before deciding.",
    extra: { type: "action", label: "Add remarks and approve or reject", variant: "warning" },
  },
  {
    id: "m3", from: "user",
    text: "Reviewed. Write-off is 3 years old and settled. FOIR is comfortable. Income trend is stable. Approving at ₹3,00,000 instead of ₹4,00,000 to manage risk.",
  },
  {
    id: "m4", from: "ai", status: "success",
    text: "Approved with modified amount. Generating KFS and loan agreement. Sending WhatsApp link to customer now.",
    extra: { type: "card", title: "WhatsApp link sent to customer ✓", items: [
      { label: "To",          value: "Priya Nair · +91 9XXXXXXXX0",   status: "ok" },
      { label: "Contains",    value: "KFS + Loan Agreement + eSign",  status: "ok" },
      { label: "Audio",       value: "Will play on customer device",  status: "ok" },
      { label: "Expires in",  value: "48 hours",                      status: "ok" },
    ]},
  },
  {
    id: "m5", from: "ai", status: "success",
    text: "Customer signed the agreement via Aadhaar eSign. Disbursement triggered automatically.",
    extra: { type: "card", title: "Disbursement — Complete ✓", items: [
      { label: "Amount Disbursed", value: "₹3,00,000",          status: "ok" },
      { label: "Mode",             value: "NEFT · Processed",   status: "ok" },
      { label: "CM Remarks",       value: "Saved to audit trail",status: "ok" },
      { label: "Notified",         value: "SMS + WhatsApp",      status: "ok" },
    ]},
  },
];

/* ─── Render helpers ─── */
function StatusIcon({ s }: { s?: BubbleStatus }) {
  if (!s) return null;
  if (s === "processing") return <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin" />;
  if (s === "done")       return <CheckCircle className="w-3.5 h-3.5 text-blue-500" />;
  if (s === "success")    return <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />;
  if (s === "error")      return <XCircle className="w-3.5 h-3.5 text-rose-500" />;
  return <Clock className="w-3.5 h-3.5 text-slate-400" />;
}

function ExtraBlock({ extra }: { extra: AiExtra }) {
  if (extra.type === "card") return (
    <div className="mt-3 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-100">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{extra.title}</span>
      </div>
      <div className="divide-y divide-slate-100">
        {extra.items.map((item) => (
          <div key={item.label} className="flex items-center justify-between px-3.5 py-2">
            <span className="text-xs text-slate-500">{item.label}</span>
            <span className={`text-xs font-semibold ${
              item.status === "ok"   ? "text-emerald-600" :
              item.status === "warn" ? "text-amber-600"   :
              item.status === "err"  ? "text-rose-600"    : "text-slate-700"
            }`}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );

  if (extra.type === "products") return (
    <div className="mt-3 space-y-2">
      {extra.items.map((p) => (
        <div key={p.name} className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between ${p.color}`}>
          <div>
            <div className="text-xs font-bold">{p.name}</div>
            <div className="text-[10px] opacity-70">{p.tenure}</div>
          </div>
          <div className="text-sm font-black">{p.amount}</div>
        </div>
      ))}
    </div>
  );

  if (extra.type === "score") {
    const color = extra.score >= 70 ? "text-emerald-600" : extra.score >= 55 ? "text-amber-600" : "text-rose-600";
    const bg    = extra.score >= 70 ? "bg-emerald-50 border-emerald-200" : extra.score >= 55 ? "bg-amber-50 border-amber-200" : "bg-rose-50 border-rose-200";
    return (
      <div className={`mt-3 rounded-xl border p-4 flex items-center gap-4 ${bg}`}>
        <div className={`text-5xl font-black ${color}`}>{extra.score}</div>
        <div>
          <div className={`text-sm font-bold ${color}`}>{extra.tier}</div>
          <div className="text-xs text-slate-500">Recommendation: <strong>{extra.recommendation}</strong></div>
          <div className="mt-1.5 w-40 h-2 bg-white rounded-full overflow-hidden border border-slate-200">
            <div className={`h-full rounded-full ${extra.score >= 70 ? "bg-emerald-500" : extra.score >= 55 ? "bg-amber-500" : "bg-rose-500"}`}
              style={{ width: `${extra.score}%` }} />
          </div>
        </div>
      </div>
    );
  }

  if (extra.type === "offer") return (
    <div className="mt-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 p-4">
      <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-2">Loan Offer</div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { l: "Loan Amount",    v: extra.amount },
          { l: "Interest Rate",  v: extra.rate   },
          { l: "Monthly EMI",    v: extra.emi    },
          { l: "Tenure",         v: extra.tenure },
        ].map((f) => (
          <div key={f.l} className="bg-white/80 rounded-lg px-3 py-2 border border-emerald-100">
            <div className="text-[9px] text-slate-500">{f.l}</div>
            <div className="text-sm font-black text-slate-900">{f.v}</div>
          </div>
        ))}
      </div>
    </div>
  );

  if (extra.type === "action") {
    const cls =
      extra.variant === "primary" ? "bg-blue-600 text-white hover:bg-blue-700" :
      extra.variant === "success" ? "bg-emerald-600 text-white hover:bg-emerald-700" :
      "bg-amber-500 text-white hover:bg-amber-600";
    return (
      <div className={`mt-3 rounded-xl px-4 py-3 text-xs font-semibold cursor-default text-center ${cls}`}>
        {extra.label}
      </div>
    );
  }

  return null;
}

function ChatBubble({ msg, i }: { msg: Msg; i: number }) {
  const isAi = msg.from === "ai";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.06, duration: 0.35 }}
      className={`flex gap-3 ${isAi ? "" : "flex-row-reverse"}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center shadow-sm ${
        isAi ? "bg-blue-600" : "bg-slate-700"
      }`}>
        {isAi ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
      </div>

      {/* Bubble */}
      <div className={`max-w-[78%] ${isAi ? "" : "items-end flex flex-col"}`}>
        {/* Name + status */}
        <div className={`flex items-center gap-1.5 mb-1 ${isAi ? "" : "flex-row-reverse"}`}>
          <span className="text-[10px] font-semibold text-slate-400">{isAi ? "EquipAI Agent" : "You"}</span>
          <StatusIcon s={msg.status} />
        </div>

        <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
          isAi
            ? "bg-white border border-slate-200 text-slate-700 rounded-tl-sm"
            : "bg-blue-600 text-white rounded-tr-sm"
        }`}>
          {msg.text}
          {msg.extra && isAi && <ExtraBlock extra={msg.extra} />}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Workflow progress sidebar ─── */
const workflowSteps = [
  { label: "Entry",           icon: User          },
  { label: "Identity Check",  icon: ShieldCheck   },
  { label: "Consent & Fetch", icon: FileSearch    },
  { label: "BRE Engine",      icon: Settings2     },
  { label: "AI Scoring",      icon: BrainCircuit  },
  { label: "Offer / Review",  icon: Gift          },
  { label: "eSign",           icon: FileSignature },
  { label: "Disbursement",    icon: Landmark      },
];

const cmWorkflowSteps = [
  { label: "Application Assigned", icon: MessageSquare },
  { label: "Full AI Analysis",     icon: BrainCircuit  },
  { label: "CM Review",            icon: Users         },
  { label: "Approve / Reject",     icon: CheckCircle   },
  { label: "WhatsApp eSign Link",  icon: Volume2       },
  { label: "Disbursement",         icon: Landmark      },
];

/* ─── Main component ─── */
export default function LoanJourneyFlow() {
  const [tab, setTab] = useState<"customer" | "cm">("customer");
  const msgs = tab === "customer" ? customerMsgs : cmMsgs;
  const steps = tab === "customer" ? workflowSteps : cmWorkflowSteps;
  const totalSteps = steps.length;

  return (
    <section id="loan-journey" className="relative py-20 section-stripe overflow-hidden">
      <div className="absolute inset-0 pointer-events-none grid-bg opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <div className="badge-blue mx-auto mb-5 w-fit">
            <Zap className="w-3 h-3" />AI Chat Interface
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Loan Origination <span className="text-blue-600">Journey</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            The AI Agent guides every step through a natural chat interface — validating identity, running bureau checks, scoring, and disbursing in the background while the user stays in control.
          </p>
        </motion.div>

        {/* Persona tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex gap-1 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm">
            {[
              { key: "customer", label: "Customer / Sales Executive", icon: User   },
              { key: "cm",       label: "Credit Manager",              icon: Users  },
            ].map((t) => (
              <button key={t.key} onClick={() => setTab(t.key as "customer" | "cm")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === t.key
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`}>
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden">

            {/* Top bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
                  <Bot className="w-4.5 h-4.5 text-white" style={{ width: "1.1rem", height: "1.1rem" }} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">EquipAI Loan Agent</div>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Online · Processing in background
                  </div>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                <div className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">
                  {tab === "customer" ? "Customer / Sales View" : "Credit Manager View"}
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_260px]">
              {/* Chat area */}
              <div className="p-6 space-y-5 border-r border-slate-100 max-h-[640px] overflow-y-auto">
                {msgs.map((msg, i) => (
                  <ChatBubble key={msg.id} msg={msg} i={i} />
                ))}
              </div>

              {/* Workflow sidebar */}
              <div className="hidden lg:flex flex-col p-5 bg-slate-50">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                  Workflow Progress
                </div>
                <div className="flex-1 space-y-1">
                  {steps.map((s, i) => {
                    const done = tab === "customer" ? i < totalSteps : i <= 5;
                    return (
                      <div key={s.label} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                        done ? "bg-blue-50 border border-blue-100" : "opacity-35"
                      }`}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                          done ? "bg-blue-600 shadow-md shadow-blue-500/20" : "bg-slate-200"
                        }`}>
                          <s.icon className={`w-3.5 h-3.5 ${done ? "text-white" : "text-slate-400"}`} />
                        </div>
                        <span className={`text-xs font-semibold ${done ? "text-blue-700" : "text-slate-400"}`}>
                          {s.label}
                        </span>
                        {done && i === steps.length - 1 && (
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 ml-auto" />
                        )}
                        {done && i < steps.length - 1 && (
                          <ChevronRight className="w-3 h-3 text-blue-400 ml-auto" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Background activity */}
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                    AI Activity (background)
                  </div>
                  {[
                    { label: "PAN + Aadhaar verified",   done: true  },
                    { label: "Bureau pulled & parsed",   done: true  },
                    { label: "BSA — income detected",    done: true  },
                    { label: "BRE rules evaluated",      done: true  },
                    { label: "AI scorecard generated",   done: true  },
                    { label: "Audit trail saved",        done: true  },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 py-1">
                      <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                      <span className="text-[10px] text-slate-500">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-4">
              <div className="flex-1 flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-sm">
                <span className="text-sm text-slate-400">Type a message or confirm an action…</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-[10px] text-slate-400 hidden sm:block">AI processes every input securely</div>
                <button className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 flex items-center justify-center shadow-md shadow-blue-600/20 transition-all">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom metrics strip */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { v: "< 10 min", l: "STP approval (score ≥70)",   icon: Zap,         c: "text-blue-600",   bg: "bg-blue-50 border-blue-200"    },
            { v: "Zero",     l: "Manual data entry needed",    icon: CheckCircle, c: "text-emerald-600",bg: "bg-emerald-50 border-emerald-200"},
            { v: "100%",     l: "Decisions with audit trail",  icon: ShieldCheck, c: "text-violet-600", bg: "bg-violet-50 border-violet-200" },
            { v: "1 screen", l: "Complete journey, one chat",  icon: MessageSquare,c:"text-amber-600",  bg: "bg-amber-50 border-amber-200"   },
          ].map((s) => (
            <div key={s.l} className={`rounded-2xl border p-5 flex items-center gap-4 ${s.bg}`}>
              <s.icon className={`w-6 h-6 ${s.c} flex-shrink-0`} />
              <div>
                <div className={`text-xl font-black ${s.c}`}>{s.v}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.l}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
