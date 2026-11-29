"use client";
import { motion } from "framer-motion";
import {
  AppWindow, Bot, Zap, BarChart3, LayoutDashboard, Rocket, Map,
  ScanFace, FileSearch, CreditCard, BrainCircuit, Settings2,
  Gift, FileSignature, Landmark, PhoneCall, Shield, Users
} from "lucide-react";

/* ── Platform capabilities ── */
const platforms = [
  {
    icon: AppWindow,
    gradient: "from-blue-500 to-blue-700",
    border: "border-blue-100",
    tag: "bg-blue-50 text-blue-700",
    title: "BFSI Applications",
    desc: "Custom web & mobile apps for banking, lending, wealth management and insurance — built for Indian regulatory scale.",
    tags: ["Loan Origination", "Wealth Portal", "Claims App"],
  },
  {
    icon: Bot,
    gradient: "from-violet-500 to-violet-700",
    border: "border-violet-100",
    tag: "bg-violet-50 text-violet-700",
    title: "AI Agents",
    desc: "Autonomous agents handling credit assessments, compliance checks, and customer queries 24/7 — zero human intervention.",
    tags: ["Credit Agent", "Compliance Bot", "Risk Monitor"],
  },
  {
    icon: Zap,
    gradient: "from-amber-500 to-orange-600",
    border: "border-amber-100",
    tag: "bg-amber-50 text-amber-700",
    title: "Process Automation",
    desc: "End-to-end automation of KYC, loan disbursement, reconciliation, and regulatory reporting — 80% less manual effort.",
    tags: ["KYC Automation", "Reconciliation", "RBI Reporting"],
  },
  {
    icon: BarChart3,
    gradient: "from-cyan-500 to-blue-600",
    border: "border-cyan-100",
    tag: "bg-cyan-50 text-cyan-700",
    title: "Advanced Analytics",
    desc: "NPA prediction, portfolio attribution, customer segmentation, and macro-economic scenario analysis on your data.",
    tags: ["NPA Prediction", "Churn Model", "Scenario Analysis"],
  },
  {
    icon: LayoutDashboard,
    gradient: "from-emerald-500 to-teal-600",
    border: "border-emerald-100",
    tag: "bg-emerald-50 text-emerald-700",
    title: "Real-Time Dashboards",
    desc: "Live C-suite, risk, and ops dashboards replacing Excel and costly BI tools with purpose-built BFSI intelligence.",
    tags: ["Treasury Board", "Risk Dashboard", "Branch Analytics"],
  },
  {
    icon: Rocket,
    gradient: "from-rose-500 to-pink-600",
    border: "border-rose-100",
    tag: "bg-rose-50 text-rose-700",
    title: "Digital Transformation",
    desc: "Full-spectrum transformation — legacy core banking integration, cloud migration, API-first architecture and AI-ready data infrastructure.",
    tags: ["Core Banking API", "Cloud Migration", "Data Platform"],
  },
  {
    icon: Bot,
    gradient: "from-teal-500 to-cyan-600",
    border: "border-teal-100",
    tag: "bg-teal-50 text-teal-700",
    title: "Customer Service Bot",
    desc: "AI-powered conversational bot handling loan status, EMI queries, KYC updates, and complaints across WhatsApp, web chat, and IVR — 24/7, in 10+ Indian languages.",
    tags: ["WhatsApp Bot", "IVR Integration", "Multilingual", "Loan Query", "Complaint Mgmt"],
  },
  {
    icon: Users,
    gradient: "from-indigo-500 to-indigo-700",
    border: "border-indigo-100",
    tag: "bg-indigo-50 text-indigo-700",
    title: "CRM for BFSI",
    desc: "Purpose-built CRM for lenders and insurers — lead management, borrower lifecycle tracking, relationship manager dashboards, follow-up automation, and 360° customer view.",
    tags: ["Lead Pipeline", "Borrower 360°", "RM Dashboard", "Follow-up AI", "Policy Tracking"],
  },
];

/* ── Full lending journey ── */
const lendingJourney = [
  {
    step: "01",
    icon: AppWindow,
    gradient: "from-slate-600 to-slate-800",
    color: "blue",
    title: "Customer Login & Identity",
    desc: "Mobile OTP, SSO, and device fingerprinting for secure, frictionless borrower authentication with dedup & blacklist screening.",
    badges: ["Mobile OTP", "SSO", "Device Fingerprint", "Dedup Check"],
  },
  {
    step: "02",
    icon: ScanFace,
    gradient: "from-blue-500 to-blue-700",
    color: "blue",
    title: "eKYC & Digital Onboarding",
    desc: "PAN verification via ITD, Aadhaar OTP / Offline XML, Video KYC (VKYC), CKYC registry fetch, DigiLocker document pull, and OCR-based form prefill.",
    badges: ["PAN Verify", "Aadhaar OTP / Offline", "Video KYC", "CKYC Registry", "DigiLocker", "OCR Prefill"],
    highlight: true,
  },
  {
    step: "03",
    icon: FileSearch,
    gradient: "from-indigo-500 to-indigo-700",
    color: "indigo",
    title: "Bank Statement Analyzer",
    desc: "Parse PDF statements or fetch via Account Aggregator (AA) — extract income, EMI obligations, bounce patterns, salary credits, irregular cash flows, and fraudulent manipulation signals.",
    badges: ["AA Integration", "PDF Parsing", "Income Detection", "EMI Obligation", "Bounce Analysis", "Fraud Signals"],
    highlight: true,
  },
  {
    step: "04",
    icon: CreditCard,
    gradient: "from-violet-500 to-violet-700",
    color: "violet",
    title: "Bureau Integration",
    desc: "One-click pulls from CIBIL, Experian, CRIF, and Equifax. Score parsing, tradeline analysis, DPD history, written-off accounts, and enquiry spike detection.",
    badges: ["CIBIL", "Experian", "CRIF", "Equifax", "Score Parse", "DPD Analysis"],
  },
  {
    step: "05",
    icon: BrainCircuit,
    gradient: "from-blue-600 to-indigo-700",
    color: "blue",
    title: "Credit Underwriting Engine",
    desc: "AI analyses every loan application end-to-end — bureau data, bank statements, GST returns, and ITR — and generates a comprehensive risk scorecard with score, tier, reason codes, and approve/refer/reject decision. Fully customisable per product: HL, PL, BL, LAP, BNPL, MFI.",
    badges: ["AI Scorecard per Application", "GST + ITR Analysis", "Risk Tiering", "Approve / Refer / Reject", "Reason Codes", "HL / PL / BL / LAP / BNPL"],
    highlight: true,
  },
  {
    step: "06",
    icon: Settings2,
    gradient: "from-amber-500 to-amber-700",
    color: "amber",
    title: "BRE — Business Rules Engine",
    desc: "No-code rules studio for eligibility, policy, and pricing rules. Configure FOIR caps, LTV limits, bureau cutoffs, geographic restrictions, and product-specific criteria without engineering.",
    badges: ["FOIR / LTV Rules", "Bureau Cutoffs", "Policy Engine", "Pricing Rules", "No-Code Studio", "Instant Updates"],
    highlight: true,
  },
  {
    step: "07",
    icon: Gift,
    gradient: "from-emerald-500 to-teal-600",
    color: "emerald",
    title: "Loan Offer Generation",
    desc: "Personalised offer engine — amount, tenure, ROI, and processing fee — based on risk tier, product eligibility, and lender policy. Multi-offer comparison for the borrower.",
    badges: ["Risk-Based Pricing", "Multi-Product Offers", "Offer Comparison", "Tenure Optimiser"],
  },
  {
    step: "08",
    icon: FileSignature,
    gradient: "from-teal-500 to-cyan-600",
    color: "teal",
    title: "eSign & Loan Agreement",
    desc: "Legally valid eSign via Aadhaar eSign / DSC / OTP-based e-stamping. Auto-generate sanction letters, loan agreements, NACH mandates, and ECS setup.",
    badges: ["Aadhaar eSign", "e-Stamp", "NACH Mandate", "ECS Setup", "Auto Agreement"],
  },
  {
    step: "09",
    icon: Landmark,
    gradient: "from-cyan-500 to-blue-600",
    color: "cyan",
    title: "Disbursement Engine",
    desc: "IMPS / NEFT / UPI disbursement with maker-checker workflows, limit controls, escrow management, and real-time disbursement tracking dashboard.",
    badges: ["IMPS / NEFT / UPI", "Maker-Checker", "Escrow Mgmt", "Live Tracking"],
  },
  {
    step: "10",
    icon: PhoneCall,
    gradient: "from-rose-500 to-rose-700",
    color: "rose",
    title: "AI-Powered Collections Suite",
    desc: "Full-stack collections platform driven by an AI Agent that autonomously manages the entire recovery lifecycle — from early bucket to NPA — without manual supervision.",
    badges: ["DPD 0→30→60→90", "AI Agent Dispatch", "Smart Allocation", "WhatsApp / IVR / SMS", "Field Agent App", "NPA Recovery", "Settlement Engine", "Legal Automation"],
    highlight: true,
  },
];

const colorBadge: Record<string, string> = {
  blue:   "bg-blue-50 text-blue-700 border-blue-200",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
  violet: "bg-violet-50 text-violet-700 border-violet-200",
  amber:  "bg-amber-50 text-amber-700 border-amber-200",
  emerald:"bg-emerald-50 text-emerald-700 border-emerald-200",
  teal:   "bg-teal-50 text-teal-700 border-teal-200",
  cyan:   "bg-cyan-50 text-cyan-700 border-cyan-200",
  rose:   "bg-rose-50 text-rose-700 border-rose-200",
  slate:  "bg-slate-50 text-slate-700 border-slate-200",
};

export default function Services() {
  return (
    <section id="services" className="relative bg-white">

      {/* ── Part 1: Platform capabilities ── */}
      <div className="py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16">
            <div className="badge-blue mx-auto mb-5 w-fit">Platform Capabilities</div>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              What We Build for <span className="text-blue-600">BFSI</span>
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto">
              Every capability is purpose-engineered for the complexity of Indian financial services — not generic tools adapted for finance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`card p-7 group border ${s.border}`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span key={tag} className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${s.tag}`}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* DIY Journey featured card */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.42 }}
            className="mt-6 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-blue-50 p-8 group hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                  <Map className="w-7 h-7 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-slate-900">DIY Journey — Build AI Yourself</h3>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700 font-bold uppercase tracking-wider">New</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
                  Your internal teams don&apos;t need to wait. Use our pre-built BFSI AI templates, no-code workflow builder, and sandbox environment to build and ship AI solutions independently — with our architects on standby.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {["No-Code Workflow Builder", "BFSI Model Library", "AI Sandbox", "Expert Hotline", "Deployment Accelerator"].map((tag) => (
                    <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-white border border-indigo-200 text-indigo-600 font-medium">{tag}</span>
                  ))}
                </div>
              </div>
              <a href="#contact" className="flex-shrink-0 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl text-sm hover:bg-indigo-700 transition-all shadow-md hover:-translate-y-0.5 whitespace-nowrap">
                Start Your Journey →
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Part 2: Full Indian lending journey ── */}
      <div className="py-24 section-stripe">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-16">
            <div className="badge-blue mx-auto mb-5 w-fit">Lending Technology Suite</div>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              End-to-End <span className="text-blue-600">Loan Origination Stack</span>
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto">
              From customer login to disbursement — every module of the Indian lending journey, built, integrated, and compliant. Plug in the pieces you need or take the full stack.
            </p>
          </motion.div>

          {/* Journey flow — 2 column grid with step numbers */}
          <div className="grid md:grid-cols-2 gap-5">
            {lendingJourney.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`bg-white rounded-2xl border p-6 group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${
                  step.highlight ? "border-blue-200 shadow-md shadow-blue-50 ring-1 ring-blue-100" : "border-slate-200 shadow-sm hover:shadow-md"
                }`}>
                {/* Step watermark */}
                <div className="absolute top-3 right-5 text-4xl font-black text-slate-100 select-none">{step.step}</div>

                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                      {step.highlight && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-600 text-white font-bold uppercase tracking-wider flex-shrink-0">Core</span>
                      )}
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed mb-3">{step.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {step.badges.map((b) => (
                        <span key={b} className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${colorBadge[step.color]}`}>{b}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Collection Suite spotlight ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 overflow-hidden">
            {/* Header */}
            <div className="px-8 py-6 border-b border-rose-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center shadow-md flex-shrink-0">
                  <PhoneCall className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-base font-black text-slate-900">AI-Powered Collections Suite</h3>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-rose-600 text-white font-bold uppercase tracking-wider">Full Stack</span>
                  </div>
                  <p className="text-slate-500 text-xs">One AI Agent manages the entire collections lifecycle — zero manual supervision required</p>
                </div>
              </div>
              <a href="#contact" className="flex-shrink-0 px-5 py-2.5 bg-rose-600 text-white font-semibold rounded-xl text-sm hover:bg-rose-700 transition-all shadow-md hover:-translate-y-0.5 whitespace-nowrap">
                See a Demo →
              </a>
            </div>

            {/* Features grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-rose-100">
              {[
                {
                  title: "Intelligent Account Allocation",
                  desc: "AI Agent auto-assigns overdue accounts to field agents based on geo-proximity, agent capacity, case complexity, language match, and historical recovery rates — no manager intervention needed.",
                  icon: "🎯",
                },
                {
                  title: "Bucket-wise Strategy Engine",
                  desc: "Different collection playbooks for DPD 0–30 (soft reminders), 31–60 (escalation), 61–90 (legal notice trigger), 90+ (NPA legal / settlement). Fully automated transitions.",
                  icon: "📊",
                },
                {
                  title: "Omnichannel Outreach",
                  desc: "AI Agent fires WhatsApp messages, SMS, automated IVR calls, and email at the optimal time-of-day per borrower — personalised tone based on payment history and risk profile.",
                  icon: "📲",
                },
                {
                  title: "Field Agent Mobile App",
                  desc: "Agent app with live route optimisation, borrower profile, payment collection (UPI / cash), geo-tagged visit log, outcome capture, and real-time supervisor dashboard.",
                  icon: "📍",
                },
                {
                  title: "Settlement & Waiver Engine",
                  desc: "Rules-based settlement offer generation (OTS / part-payment) for NPA accounts. Approvals routed automatically within defined authority limits — no manual escalation chain.",
                  icon: "🤝",
                },
                {
                  title: "Legal & Arbitration Automation",
                  desc: "Auto-generate SARFAESI notices, Section 138 (cheque bounce) filings, demand letters, and arbitration triggers for 90+ DPD accounts — with document management and tracking.",
                  icon: "⚖️",
                },
              ].map((f, i) => (
                <div key={i} className="bg-white px-6 py-5">
                  <div className="text-2xl mb-3">{f.icon}</div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2">{f.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-rose-100 border-t border-rose-100 bg-white">
              {[
                { v: "40%",  l: "Higher recovery rate vs manual" },
                { v: "< 2h", l: "Account-to-agent allocation time" },
                { v: "80%",  l: "Reduction in collection ops cost" },
                { v: "Zero", l: "Manual allocation decisions needed" },
              ].map((s, i) => (
                <div key={i} className="text-center py-5 px-4">
                  <div className="text-xl font-black text-rose-600 mb-0.5">{s.v}</div>
                  <div className="text-xs text-slate-500">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Compliance footer */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Built for Indian Regulatory Compliance</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">
                  Every module is compliant with RBI Master Directions, SEBI guidelines, IRDAI regulations, and DPDP Act 2023. Data residency within India, end-to-end encryption, and full audit trails as standard.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "RBI Master Directions", "SEBI Guidelines", "IRDAI Regulations",
                    "DPDP Act 2023", "PCI-DSS", "ISO 27001", "Data Residency — India",
                    "SOC 2 Type II",
                  ].map((c) => (
                    <span key={c} className="text-[10px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
