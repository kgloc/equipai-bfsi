"use client";
import { motion } from "framer-motion";
import { AppWindow, Bot, Zap, BarChart3, LayoutDashboard, Rocket, Map } from "lucide-react";

const services = [
  {
    icon: AppWindow,
    gradient: "from-blue-500 to-blue-700",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
    border: "border-blue-100",
    title: "BFSI Applications",
    desc: "Custom-built web and mobile applications for banking, lending, wealth management and insurance — designed for Indian regulatory requirements and scale.",
    tags: ["Loan Origination", "Wealth Portal", "Claims App"],
  },
  {
    icon: Bot,
    gradient: "from-violet-500 to-violet-700",
    bg: "bg-violet-50",
    iconColor: "text-violet-600",
    border: "border-violet-100",
    title: "AI Agents",
    desc: "Autonomous AI agents that work 24/7 — handling credit assessments, customer queries, compliance checks, and trade signal execution without human intervention.",
    tags: ["Credit Agent", "Compliance Bot", "Risk Monitor"],
  },
  {
    icon: Zap,
    gradient: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    iconColor: "text-amber-600",
    border: "border-amber-100",
    title: "Process Automation",
    desc: "End-to-end automation of BFSI workflows — KYC, loan disbursement, reconciliation, regulatory reporting — cutting manual effort by 80%.",
    tags: ["KYC Automation", "Reconciliation", "RBI Reporting"],
  },
  {
    icon: BarChart3,
    gradient: "from-cyan-500 to-blue-600",
    bg: "bg-cyan-50",
    iconColor: "text-cyan-600",
    border: "border-cyan-100",
    title: "Advanced Analytics",
    desc: "Deep analytical models for NPA prediction, portfolio attribution, customer segmentation, and macro-economic scenario analysis — built on your own data.",
    tags: ["NPA Prediction", "Churn Model", "Scenario Analysis"],
  },
  {
    icon: LayoutDashboard,
    gradient: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    border: "border-emerald-100",
    title: "Real-Time Dashboards",
    desc: "Live operational dashboards for C-suite, risk teams, and operations — replacing Excel and costly BI tools with purpose-built BFSI intelligence panels.",
    tags: ["Treasury Board", "Risk Dashboard", "Branch Analytics"],
  },
  {
    icon: Rocket,
    gradient: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
    iconColor: "text-rose-600",
    border: "border-rose-100",
    title: "Digital Transformation",
    desc: "Full-spectrum digital transformation — from legacy core banking integration to cloud migration, API-first architecture, and AI-ready data infrastructure.",
    tags: ["Core Banking API", "Cloud Migration", "Data Platform"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <div className="badge-blue mx-auto mb-5 w-fit">What We Build</div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            7 Ways We Transform<br />
            <span className="text-blue-600">Your BFSI Business</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            From bespoke applications to autonomous AI agents — every capability is built specifically for the complexity of Indian financial services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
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
                  <span key={tag} className={`text-[10px] px-2.5 py-1 rounded-full ${s.bg} ${s.iconColor} font-semibold`}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* DIY Journey — featured card */}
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
                Your internal teams don&apos;t need to wait for us. Use our pre-built BFSI AI templates, no-code workflow builder, and sandbox environment to prototype and ship AI solutions independently — with our architects on standby for guidance.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {["No-Code Workflow Builder", "BFSI Model Library", "AI Sandbox Environment", "Expert Hotline", "Deployment Accelerator"].map((tag) => (
                  <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-white border border-indigo-200 text-indigo-600 font-medium">{tag}</span>
                ))}
              </div>
            </div>
            <a href="#contact" className="flex-shrink-0 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl text-sm hover:bg-indigo-700 transition-all shadow-md shadow-indigo-500/20 hover:-translate-y-0.5 whitespace-nowrap">
              Start Your Journey →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
