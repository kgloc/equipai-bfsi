"use client";
import { motion } from "framer-motion";
import { AppWindow, Bot, Zap, BarChart3, LayoutDashboard, Rocket, Map } from "lucide-react";

const services = [
  {
    icon: AppWindow,
    color: "from-blue-600 to-blue-800",
    glow: "shadow-blue-500/20",
    border: "border-blue-500/15",
    title: "BFSI Applications",
    desc: "Custom-built web and mobile applications for banking, lending, wealth management and insurance — designed for Indian regulatory requirements and scale.",
    tags: ["Loan Origination", "Wealth Portal", "Claims App"],
  },
  {
    icon: Bot,
    color: "from-violet-600 to-violet-800",
    glow: "shadow-violet-500/20",
    border: "border-violet-500/15",
    title: "AI Agents",
    desc: "Autonomous AI agents that work 24/7 — handling credit assessments, customer queries, compliance checks, and trade signal execution without human intervention.",
    tags: ["Credit Agent", "Compliance Bot", "Risk Monitor"],
  },
  {
    icon: Zap,
    color: "from-amber-600 to-orange-700",
    glow: "shadow-amber-500/20",
    border: "border-amber-500/15",
    title: "Process Automation",
    desc: "End-to-end automation of BFSI workflows — KYC, loan disbursement, reconciliation, regulatory reporting — cutting manual effort by 80%.",
    tags: ["KYC Automation", "Reconciliation", "RBI Reporting"],
  },
  {
    icon: BarChart3,
    color: "from-cyan-600 to-blue-700",
    glow: "shadow-cyan-500/20",
    border: "border-cyan-500/15",
    title: "Advanced Analytics",
    desc: "Deep analytical models for NPA prediction, portfolio attribution, customer segmentation, and macro-economic scenario analysis — built on your own data.",
    tags: ["NPA Prediction", "Churn Model", "Scenario Analysis"],
  },
  {
    icon: LayoutDashboard,
    color: "from-emerald-600 to-teal-700",
    glow: "shadow-emerald-500/20",
    border: "border-emerald-500/15",
    title: "Real-Time Dashboards",
    desc: "Live operational dashboards for C-suite, risk teams, and operations — replacing Excel and costly BI tools with purpose-built BFSI intelligence panels.",
    tags: ["Treasury Board", "Risk Dashboard", "Branch Analytics"],
  },
  {
    icon: Rocket,
    color: "from-rose-600 to-pink-700",
    glow: "shadow-rose-500/20",
    border: "border-rose-500/15",
    title: "Digital Transformation",
    desc: "Full-spectrum digital transformation — from legacy core banking integration to cloud migration, API-first architecture, and AI-ready data infrastructure.",
    tags: ["Core Banking API", "Cloud Migration", "Data Platform"],
  },
  {
    icon: Map,
    color: "from-indigo-600 to-purple-700",
    glow: "shadow-indigo-500/20",
    border: "border-indigo-500/15",
    title: "DIY Journey",
    desc: "Self-serve accelerators, pre-built templates, and sandbox environments — so your internal teams can build, iterate, and deploy AI solutions independently.",
    tags: ["No-Code Builder", "AI Sandbox", "Pre-built Models"],
    featured: true,
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%,rgba(59,130,246,.06),transparent)" }} />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-blue-400 mb-5">What We Build</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            7 Ways We Transform<br />
            <span className="text-blue-400">Your BFSI Business</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            From bespoke applications to autonomous AI agents — every capability is built specifically for the complexity of Indian financial services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(0, 6).map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`glass rounded-2xl p-6 border ${s.border} group hover:border-opacity-40 transition-all duration-300 hover:-translate-y-1 shadow-lg ${s.glow}`}>
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-500 font-medium">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* DIY Journey — full-width featured card */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.42 }}
          className="mt-5 glass rounded-2xl border border-indigo-500/20 p-7 group hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-indigo-500/10">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Map className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-bold text-white">DIY Journey — Build AI Yourself</h3>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-400 font-semibold uppercase tracking-wider">New</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                Your internal teams don&apos;t need to wait for us. Use our pre-built BFSI AI templates, no-code workflow builder, and sandbox environment to prototype and ship your own AI solutions — with our architects on standby for guidance.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {["No-Code Workflow Builder", "BFSI Model Library", "AI Sandbox Environment", "Expert Hotline", "Deployment Accelerator"].map((tag) => (
                  <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-slate-400 font-medium">{tag}</span>
                ))}
              </div>
            </div>
            <a href="#contact" className="flex-shrink-0 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl text-sm hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 whitespace-nowrap">
              Start Your Journey →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
