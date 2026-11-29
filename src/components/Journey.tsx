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
    color: "blue",
  },
  {
    num: "02",
    icon: Layers,
    title: "Build & Integrate",
    duration: "Week 3–8",
    desc: "Our team builds your AI agents, dashboards, and automation workflows — integrated with your core banking system, market feeds, and CRMs with zero disruption.",
    deliverable: "Live MVP in 6 Weeks",
    color: "violet",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Deploy & Train",
    duration: "Week 9–10",
    desc: "We deploy to production, run compliance checks, and train your teams. Optionally, enable DIY mode so your internal team can build on top of the platform independently.",
    deliverable: "Production Deployment",
    color: "emerald",
  },
  {
    num: "04",
    icon: TrendingUp,
    title: "Scale & Optimise",
    duration: "Ongoing",
    desc: "Continuous model retraining, dashboard evolution, and new agent rollouts as your business grows. SLA-backed uptime, dedicated support, and quarterly reviews.",
    deliverable: "99.9% SLA",
    color: "amber",
  },
];

const colorMap: Record<string, { dot: string; border: string; badge: string; num: string; icon: string }> = {
  blue:   { dot: "bg-blue-500",   border: "border-blue-500/20",   badge: "bg-blue-500/10 text-blue-400",   num: "text-blue-500/30",   icon: "from-blue-600 to-blue-800"    },
  violet: { dot: "bg-violet-500", border: "border-violet-500/20", badge: "bg-violet-500/10 text-violet-400", num: "text-violet-500/30", icon: "from-violet-600 to-violet-800" },
  emerald:{ dot: "bg-emerald-500",border: "border-emerald-500/20",badge: "bg-emerald-500/10 text-emerald-400",num:"text-emerald-500/30",icon:"from-emerald-600 to-emerald-800"},
  amber:  { dot: "bg-amber-500",  border: "border-amber-500/20",  badge: "bg-amber-500/10 text-amber-400",  num: "text-amber-500/30",  icon: "from-amber-600 to-orange-700" },
};

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 60% at 50% 100%,rgba(59,130,246,.06),transparent)" }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-blue-400 mb-5">How It Works</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Your Transformation <span className="text-blue-400">Journey</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            From signed contract to live AI platform in 10 weeks. No disruption to your operations. No lock-in.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mx-32" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => {
              const c = colorMap[s.color];
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative glass rounded-2xl p-6 border ${c.border} group hover:-translate-y-1 transition-all duration-300`}>
                  {/* Large number */}
                  <div className={`absolute top-4 right-5 text-5xl font-black ${c.num} select-none`}>{s.num}</div>

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.icon} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <s.icon className="w-5 h-5 text-white" />
                  </div>

                  <div className="text-xs text-slate-500 font-medium mb-1">{s.duration}</div>
                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>

                  <div className={`inline-flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full font-semibold ${c.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                    {s.deliverable}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom callout */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 glass rounded-2xl border border-white/8 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-bold text-base mb-1">Want to build it yourself?</h3>
            <p className="text-slate-400 text-sm">Our DIY Journey track gives your team the tools, templates, and expert support to build AI solutions independently.</p>
          </div>
          <a href="#contact" className="flex-shrink-0 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl text-sm hover:from-blue-500 hover:to-indigo-500 transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 whitespace-nowrap">
            Talk to Our Team →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
