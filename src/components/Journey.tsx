"use client";
import { motion } from "framer-motion";
import { Search, Layers, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Discovery & Audit",
    duration: "Week 1–2",
    desc: "We map your current data flows, identify manual bottlenecks, and audit your existing BI and reporting stack. You get a prioritised transformation roadmap — no fluff.",
    deliverable: "Transformation Roadmap",
    gradient: "from-blue-500 to-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-100",
    badge: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
  },
  {
    num: "02",
    icon: Layers,
    title: "Build & Integrate",
    duration: "Week 3–8",
    desc: "Our team builds your AI agents, dashboards, and automation workflows — integrated with your core banking system, market feeds, and CRMs with zero disruption.",
    deliverable: "Live MVP in 6 Weeks",
    gradient: "from-violet-500 to-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-100",
    badge: "bg-violet-100 text-violet-700",
    dot: "bg-violet-500",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Deploy & Train",
    duration: "Week 9–10",
    desc: "We deploy to production, run compliance checks, and train your teams. Optionally enable DIY mode so your team can build on top of the platform independently.",
    deliverable: "Production Deployment",
    gradient: "from-emerald-500 to-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    badge: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Scale & Optimise",
    duration: "Ongoing",
    desc: "Continuous model retraining, dashboard evolution, and new agent rollouts as your business grows. SLA-backed uptime, dedicated support, and quarterly reviews.",
    deliverable: "99.9% SLA",
    gradient: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    badge: "bg-amber-100 text-amber-700",
    dot: "bg-amber-500",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="relative py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <div className="badge-blue mx-auto mb-5 w-fit">How It Works</div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Your Transformation <span className="text-blue-600">Journey</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            From signed contract to live AI platform in 10 weeks. No disruption to your operations. No lock-in.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {steps.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`card bg-white p-6 border ${s.border} group hover:-translate-y-1 relative overflow-hidden`}>
              {/* Step number watermark */}
              <div className="absolute top-3 right-4 text-5xl font-black text-slate-100 select-none">{s.num}</div>

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>

              <div className="text-xs text-slate-400 font-semibold mb-1">{s.duration}</div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>

              <div className={`inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full font-semibold ${s.badge}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                {s.deliverable}
              </div>
            </motion.div>
          ))}
        </div>

        {/* DIY callout */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-7 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-slate-900 font-bold text-base mb-1">Want to build it yourself?</h3>
            <p className="text-slate-500 text-sm">Our DIY Journey track gives your team tools, templates, and expert support to build AI solutions independently.</p>
          </div>
          <a href="#contact" className="flex-shrink-0 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-500/15 hover:-translate-y-0.5 whitespace-nowrap">
            Talk to Our Team →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
