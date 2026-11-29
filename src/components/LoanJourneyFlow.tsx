"use client";
import { motion } from "framer-motion";
import {
  User, Smartphone, CreditCard, ShieldCheck, FileSearch,
  ScanFace, Settings2, ChevronRight, BrainCircuit, Gift,
  FileSignature, Landmark, CheckCircle, XCircle, MessageSquare,
  Volume2, ArrowRight, Users, ClipboardList, AlertTriangle,
  TrendingDown, BarChart3, Percent, MapPin, Link
} from "lucide-react";

/* ── Step data ── */
const steps = [
  {
    id: "s1",
    num: "01",
    icon: User,
    gradient: "from-slate-600 to-slate-800",
    bg: "bg-slate-50",
    border: "border-slate-200",
    badge: "bg-slate-100 text-slate-700",
    title: "Entry — Sales / Customer",
    sub: "2 minutes",
    desc: "Sales executive or customer enters basic details to start the application.",
    fields: [
      { icon: User,        label: "Full Name",     hint: "As per PAN card" },
      { icon: Smartphone,  label: "Mobile Number", hint: "OTP verified" },
      { icon: CreditCard,  label: "PAN Number",    hint: "10-character alphanumeric" },
    ],
  },
  {
    id: "s2",
    num: "02",
    icon: ScanFace,
    gradient: "from-blue-500 to-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    title: "AI Validates Identity",
    sub: "< 30 seconds",
    desc: "AI Agent instantly validates PAN via ITD and fetches & validates Aadhaar from DigiLocker.",
    checks: [
      { icon: CheckCircle, color: "text-emerald-500", label: "PAN validated via Income Tax Dept (ITD)" },
      { icon: ShieldCheck,  color: "text-blue-500",    label: "Aadhaar fetched from DigiLocker (eKYC)" },
      { icon: Link,         color: "text-violet-500",  label: "PAN–Aadhaar link status verified" },
      { icon: MapPin,       color: "text-amber-500",   label: "Pincode extracted & risk-mapped" },
    ],
  },
  {
    id: "s3",
    num: "03",
    icon: FileSearch,
    gradient: "from-indigo-500 to-indigo-700",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    badge: "bg-indigo-100 text-indigo-700",
    title: "Consent & Data Fetch",
    sub: "Customer action",
    desc: "Customer provides one-time consent. AI fetches bureau and bank statement in the background.",
    consents: [
      { label: "CIBIL / Bureau Pull", sub: "Score, tradelines, DPD, write-offs, enquiries", icon: CreditCard, color: "text-violet-600", bg: "bg-violet-50" },
      { label: "Bank Statement (AA)", sub: "12-month statement via Account Aggregator", icon: FileSearch, color: "text-blue-600", bg: "bg-blue-50" },
    ],
  },
  {
    id: "s4",
    num: "04",
    icon: Settings2,
    gradient: "from-amber-500 to-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    title: "BRE + Product Eligibility",
    sub: "< 5 seconds",
    desc: "Business Rules Engine runs fetched data against configured policy parameters and returns eligible products.",
    products: [
      { name: "Personal Loan",  amount: "Up to ₹10L",   tenure: "12–60m", color: "bg-blue-50 text-blue-700 border-blue-200" },
      { name: "Business Loan",  amount: "Up to ₹50L",   tenure: "12–84m", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
      { name: "Home Loan",      amount: "Up to ₹1Cr",   tenure: "60–240m",color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { name: "LAP",            amount: "Up to ₹2Cr",   tenure: "60–180m",color: "bg-violet-50 text-violet-700 border-violet-200" },
    ],
  },
  {
    id: "s5",
    num: "05",
    icon: Gift,
    gradient: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    title: "Product Selection & Submit",
    sub: "Customer chooses",
    desc: "Customer selects product, sets tenure and amount within BRE-approved limits, and submits the application.",
    selectors: ["Choose Product", "Set Loan Amount", "Choose Tenure", "Review Summary", "Submit Application"],
  },
];

const aiAnalysis = [
  { icon: MapPin,       color: "text-blue-600",    bg: "bg-blue-50",    label: "Pincode Risk Analysis",        detail: "Geographic risk mapping, area vintage, lender presence" },
  { icon: Link,         color: "text-violet-600",  bg: "bg-violet-50",  label: "PAN–Aadhaar Link Status",      detail: "Linked / Not linked — regulatory risk flag" },
  { icon: TrendingDown, color: "text-rose-600",    bg: "bg-rose-50",    label: "CIBIL Deep Analysis",          detail: "Score, write-offs, overdue, DPD history, enquiry spikes, tradelines" },
  { icon: FileSearch,   color: "text-indigo-600",  bg: "bg-indigo-50",  label: "Bank Statement Analysis",      detail: "Income, EMI obligations, bounce count, salary credits, cash flow" },
  { icon: Percent,      color: "text-amber-600",   bg: "bg-amber-50",   label: "FOIR Calculation",             detail: "Fixed Obligation to Income Ratio vs configured policy limit" },
  { icon: BrainCircuit, color: "text-emerald-600", bg: "bg-emerald-50", label: "AI Scorecard",                 detail: "Composite 0–100 score with sub-scores, risk tier, and recommendation" },
];

const cmAnalysisItems = [
  { icon: MapPin,       label: "Pincode Risk",         color: "text-blue-600"   },
  { icon: Link,         label: "PAN–Aadhaar Status",   color: "text-violet-600" },
  { icon: BarChart3,    label: "CIBIL Score & DPD",    color: "text-rose-600"   },
  { icon: TrendingDown, label: "Write-offs & Overdue", color: "text-orange-600" },
  { icon: FileSearch,   label: "BSA — Income & EMI",   color: "text-indigo-600" },
  { icon: Percent,      label: "FOIR vs Policy",        color: "text-amber-600"  },
  { icon: BrainCircuit, label: "AI Scorecard",          color: "text-emerald-600"},
];

export default function LoanJourneyFlow() {
  return (
    <section id="loan-journey" className="relative py-20 bg-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none grid-bg" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14">
          <div className="badge-blue mx-auto mb-5 w-fit">End-to-End Workflow</div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Loan Origination <span className="text-blue-600">Journey</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            From the first detail a customer enters to money in their account — every step AI-driven, every decision documented. Straight-through processing for strong profiles, human review for borderline cases.
          </p>
        </motion.div>

        {/* ── PHASE 1: Linear steps 1–5 ── */}
        <div className="mb-5">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
            <span className="w-6 h-px bg-slate-200 inline-block" />Phase 1 — Application & Data Collection<span className="flex-1 h-px bg-slate-200 inline-block" />
          </div>

          {/* Steps row — scrollable on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative rounded-2xl border ${s.border} ${s.bg} p-5 group`}>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <div className="w-6 h-6 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shadow-sm">
                      <ChevronRight className="w-3 h-3 text-slate-400" />
                    </div>
                  </div>
                )}

                {/* Step number */}
                <div className="absolute top-3 right-4 text-3xl font-black text-white/50 select-none">{s.num}</div>

                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-3 shadow-md`}>
                  <s.icon className="w-4.5 h-4.5 text-white" style={{ width: "1.1rem", height: "1.1rem" }} />
                </div>

                <div className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${s.badge} inline-block mb-2`}>{s.sub}</div>
                <h3 className="text-sm font-bold text-slate-900 mb-1 leading-snug">{s.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">{s.desc}</p>

                {/* Step-specific content */}
                {s.fields && (
                  <div className="space-y-1.5">
                    {s.fields.map((f) => (
                      <div key={f.label} className="flex items-center gap-2 bg-white rounded-lg px-2.5 py-1.5 border border-white/80 shadow-sm">
                        <f.icon className="w-3 h-3 text-slate-400 flex-shrink-0" />
                        <div>
                          <div className="text-[10px] font-semibold text-slate-700">{f.label}</div>
                          <div className="text-[9px] text-slate-400">{f.hint}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {s.checks && (
                  <div className="space-y-1.5">
                    {s.checks.map((c) => (
                      <div key={c.label} className="flex items-start gap-2">
                        <c.icon className={`w-3.5 h-3.5 ${c.color} flex-shrink-0 mt-0.5`} />
                        <span className="text-[10px] text-slate-600 leading-snug">{c.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {s.consents && (
                  <div className="space-y-2">
                    {s.consents.map((c) => (
                      <div key={c.label} className={`${c.bg} rounded-lg p-2.5 border border-white`}>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <c.icon className={`w-3 h-3 ${c.color}`} />
                          <span className={`text-[10px] font-bold ${c.color}`}>{c.label}</span>
                        </div>
                        <span className="text-[9px] text-slate-500">{c.sub}</span>
                      </div>
                    ))}
                  </div>
                )}

                {s.products && (
                  <div className="space-y-1.5">
                    {s.products.map((p) => (
                      <div key={p.name} className={`rounded-lg px-2.5 py-1.5 border text-[10px] font-medium ${p.color}`}>
                        <div className="font-bold">{p.name}</div>
                        <div className="opacity-70">{p.amount} · {p.tenure}</div>
                      </div>
                    ))}
                  </div>
                )}

                {s.selectors && (
                  <div className="space-y-1">
                    {s.selectors.map((sel, j) => (
                      <div key={sel} className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 bg-white border border-white/80 shadow-sm ${j === s.selectors!.length - 1 ? "border-emerald-200 bg-emerald-50" : ""}`}>
                        <div className={`w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold flex-shrink-0 ${j === s.selectors!.length - 1 ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500"}`}>{j + 1}</div>
                        <span className={`text-[10px] font-medium ${j === s.selectors!.length - 1 ? "text-emerald-700 font-bold" : "text-slate-600"}`}>{sel}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── PHASE 2: AI Processing ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-5">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
            <span className="w-6 h-px bg-slate-200 inline-block" />Phase 2 — AI Analysis Engine (Backend, automated)<span className="flex-1 h-px bg-slate-200 inline-block" />
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center shadow-md">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-slate-900">AI Scoring Engine</h3>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-indigo-600 text-white font-bold uppercase tracking-wider">Auto · &lt; 10 sec</span>
                </div>
                <p className="text-xs text-slate-500">Runs 6 analysis modules in parallel. Outputs a composite AI Score (0–100) with risk tier and recommendation.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-3">
              {aiAnalysis.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className={`${a.bg} rounded-xl p-3.5 border border-white`}>
                  <a.icon className={`w-5 h-5 ${a.color} mb-2`} />
                  <div className="text-[11px] font-bold text-slate-900 mb-1 leading-tight">{a.label}</div>
                  <div className="text-[10px] text-slate-500 leading-snug">{a.detail}</div>
                </motion.div>
              ))}
            </div>

            {/* Score output */}
            <div className="mt-4 bg-white rounded-xl border border-indigo-100 shadow-sm p-4 flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1 text-center md:text-left">
                <div className="text-xs text-slate-500 mb-1 font-medium">Output — AI Score + Recommendation</div>
                <div className="text-sm text-slate-700 leading-relaxed">
                  Every application receives a <strong>composite score (0–100)</strong>, a risk tier (Low / Medium / High), sub-scores for bureau, BSA, FOIR, and geography, and a final <strong>Approve / Refer / Reject</strong> recommendation with reason codes.
                </div>
              </div>
              <div className="flex-shrink-0 flex gap-3">
                <div className="text-center px-5 py-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-2xl font-black text-emerald-600">≥ 70</div>
                  <div className="text-[10px] text-emerald-700 font-semibold mt-0.5">Auto Approve</div>
                </div>
                <div className="text-center px-5 py-3 rounded-xl bg-amber-50 border border-amber-200">
                  <div className="text-2xl font-black text-amber-600">&lt; 70</div>
                  <div className="text-[10px] text-amber-700 font-semibold mt-0.5">CM Review</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── PHASE 3: Decision fork ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mb-5">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
            <span className="w-6 h-px bg-slate-200 inline-block" />Phase 3 — Decision Routing<span className="flex-1 h-px bg-slate-200 inline-block" />
          </div>

          <div className="grid lg:grid-cols-2 gap-5">

            {/* ── Path A: Score ≥ 70 ── */}
            <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 overflow-hidden">
              <div className="bg-emerald-600 px-5 py-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle className="w-4.5 h-4.5 text-white" style={{ width: "1.1rem", height: "1.1rem" }} />
                </div>
                <div>
                  <div className="text-white font-black text-sm">AI Score ≥ 70 — Straight Through Processing</div>
                  <div className="text-emerald-100 text-[10px]">No human review needed · Offer shown instantly to customer</div>
                </div>
              </div>

              <div className="p-5 space-y-3">
                {[
                  {
                    step: "A1", icon: Gift,
                    title: "Instant Offer Displayed",
                    desc: "Approved loan amount, ROI, processing fee, and EMI breakdown shown to the customer on screen immediately.",
                    tags: ["Loan Amount", "Interest Rate", "EMI", "Processing Fee"],
                    color: "emerald",
                  },
                  {
                    step: "A2", icon: Volume2,
                    title: "Audio Explanation + KFS",
                    desc: "Customer clicks 'Get My Loan'. An AI-generated audio plays, narrating the loan's key terms — interest rate, EMI, tenure, total repayment — while the Key Facts Statement (KFS) is displayed on screen.",
                    tags: ["Audio Narration", "KFS Display", "Total Cost Disclosure", "RBI Compliant"],
                    color: "blue",
                  },
                  {
                    step: "A3", icon: FileSignature,
                    title: "Digital Loan Agreement + eSign",
                    desc: "Full loan agreement is generated and customer signs digitally via Aadhaar OTP eSign / DSC. NACH mandate registered for EMI auto-debit.",
                    tags: ["Aadhaar eSign", "NACH Mandate", "Legal Agreement", "Timestamped"],
                    color: "violet",
                  },
                  {
                    step: "A4", icon: Landmark,
                    title: "Instant Disbursement",
                    desc: "As soon as the agreement is signed, disbursement is triggered via IMPS/NEFT/UPI directly to the customer's linked bank account.",
                    tags: ["IMPS / NEFT / UPI", "Real-time", "Disbursement Advice", "SMS Alert"],
                    color: "emerald",
                  },
                ].map((p) => {
                  const colors: Record<string, string> = {
                    emerald: "bg-emerald-100 text-emerald-700",
                    blue:    "bg-blue-100 text-blue-700",
                    violet:  "bg-violet-100 text-violet-700",
                  };
                  return (
                    <div key={p.step} className="bg-white rounded-xl p-4 border border-emerald-100 shadow-sm">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow flex-shrink-0">
                          <p.icon className="w-3.5 h-3.5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[9px] font-bold text-slate-400">{p.step}</span>
                            <h4 className="text-xs font-bold text-slate-900">{p.title}</h4>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed mb-2">{p.desc}</p>
                          <div className="flex flex-wrap gap-1">
                            {p.tags.map((t) => (
                              <span key={t} className={`text-[9px] px-1.5 py-0.5 rounded-full font-semibold ${colors[p.color]}`}>{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Path B: Score < 70 ── */}
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 overflow-hidden">
              <div className="bg-amber-600 px-5 py-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Users className="w-4.5 h-4.5 text-white" style={{ width: "1.1rem", height: "1.1rem" }} />
                </div>
                <div>
                  <div className="text-white font-black text-sm">AI Score &lt; 70 — Credit Manager Review</div>
                  <div className="text-amber-100 text-[10px]">Application queued · CM gets full AI analysis</div>
                </div>
              </div>

              <div className="p-5 space-y-3">
                {/* CM Queue */}
                <div className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow flex-shrink-0">
                      <ClipboardList className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-bold text-slate-400">B1</span>
                        <h4 className="text-xs font-bold text-slate-900">Credit Manager Queue</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">Application appears in the CM&apos;s dashboard with full AI analysis — no manual data gathering needed.</p>
                    </div>
                  </div>

                  {/* Analysis items grid */}
                  <div className="grid grid-cols-2 gap-1.5">
                    {cmAnalysisItems.map((a) => (
                      <div key={a.label} className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100">
                        <a.icon className={`w-3 h-3 ${a.color} flex-shrink-0`} />
                        <span className="text-[10px] text-slate-600 font-medium">{a.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CM Action */}
                <div className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center shadow flex-shrink-0">
                      <MessageSquare className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400">B2</span>
                      <h4 className="text-xs font-bold text-slate-900 ml-1 inline">CM Reviews & Decides</h4>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-3">Credit manager reviews the full AI-generated analysis, adds remarks, and takes a decision.</p>
                  <div className="flex gap-2">
                    <div className="flex-1 rounded-lg border-2 border-emerald-300 bg-emerald-50 p-2.5 text-center">
                      <CheckCircle className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                      <div className="text-[10px] font-bold text-emerald-700">Approve</div>
                      <div className="text-[9px] text-emerald-600">With remarks</div>
                    </div>
                    <div className="flex-1 rounded-lg border-2 border-rose-300 bg-rose-50 p-2.5 text-center">
                      <XCircle className="w-4 h-4 text-rose-600 mx-auto mb-1" />
                      <div className="text-[10px] font-bold text-rose-700">Reject</div>
                      <div className="text-[9px] text-rose-600">With reason code</div>
                    </div>
                  </div>
                </div>

                {/* If Approved → WhatsApp eSign → Disburse */}
                <div className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[9px] font-bold text-slate-400">B3</span>
                    <h4 className="text-xs font-bold text-emerald-700">If Approved → WhatsApp Link Sent</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                    Customer receives a WhatsApp message with a secure link to review the KFS and digitally sign the loan agreement via Aadhaar eSign.
                  </p>
                  <div className="space-y-1.5">
                    {[
                      { icon: MessageSquare, label: "WhatsApp link with KFS + agreement",          color: "text-emerald-600" },
                      { icon: Volume2,       label: "Audio narration of loan terms",               color: "text-blue-600"   },
                      { icon: FileSignature, label: "Aadhaar eSign + NACH mandate",                color: "text-violet-600" },
                      { icon: Landmark,      label: "Disbursement on signature — IMPS/NEFT/UPI",  color: "text-indigo-600" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2">
                        <item.icon className={`w-3.5 h-3.5 ${item.color} flex-shrink-0`} />
                        <span className="text-[10px] text-slate-600">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Final: Disbursement confirmation ── */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 to-indigo-700 p-7 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <Landmark className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black text-lg">Loan Disbursed to Customer Account</h3>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/20 text-white font-bold uppercase tracking-wider">End State</span>
                </div>
                <p className="text-blue-100 text-sm">As soon as the digital signature is captured, disbursement is auto-triggered in real time — IMPS/NEFT/UPI directly to the customer&apos;s bank account. Full audit trail, disbursement advice, and SMS/WhatsApp confirmation generated automatically.</p>
              </div>
            </div>
            <div className="flex-shrink-0 grid grid-cols-2 gap-3">
              {[
                { v: "< 10 min", l: "STP approval time" },
                { v: "Real-time", l: "Disbursement" },
                { v: "Zero",     l: "Manual data entry" },
                { v: "100%",     l: "Audit trail" },
              ].map((s) => (
                <div key={s.l} className="bg-white/10 rounded-xl px-4 py-3 text-center">
                  <div className="text-lg font-black text-white">{s.v}</div>
                  <div className="text-[10px] text-blue-200">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-8 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-0.5 transition-all text-sm">
            See a Live Demo of This Workflow <ArrowRight className="w-4 h-4" />
          </a>
          <p className="text-slate-400 text-xs mt-3">We&apos;ll show you a working prototype in 30 minutes — connected to real data sources.</p>
        </motion.div>
      </div>
    </section>
  );
}
