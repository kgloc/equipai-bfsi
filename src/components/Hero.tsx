"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ShieldCheck, Zap, BarChart3, Bot, TrendingUp, Users } from "lucide-react";

const kpis = [
  { icon: BarChart3,   label: "Portfolio P&L Today", value: "+₹2.4Cr", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: ShieldCheck, label: "Risk Score",           value: "24/100",  color: "text-blue-600",    bg: "bg-blue-50"    },
  { icon: Bot,         label: "AI Agents Active",     value: "7",       color: "text-violet-600",  bg: "bg-violet-50"  },
  { icon: Zap,         label: "Alerts Fired — 24h",   value: "142",     color: "text-amber-600",   bg: "bg-amber-50"   },
];

const trust = [
  "RBI Compliant", "ISO 27001", "DPDP Act 2023", "SOC 2 Type II",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center bg-white pt-[73px]" id="hero">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none grid-bg" />
      <div className="absolute inset-0 pointer-events-none hero-glow" />
      <div className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="badge-blue mb-6 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            AI-Native BFSI Platform · Made in India
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.06] tracking-tight text-slate-900 mb-2">
              Transform Your
            </h1>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.06] tracking-tight mb-2">
              <span className="shimmer-text">BFSI Operations</span>
            </h1>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.06] tracking-tight text-slate-900 mb-6">
              with <span className="text-blue-600">AI</span>
            </h1>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
            className="text-base text-slate-500 leading-relaxed max-w-lg mb-8">
            We build AI applications, autonomous agents, and intelligent dashboards for Indian banks, NBFCs, AMCs and fintechs — cutting ops cost by 50% while giving leadership real-time visibility across the entire lending and collections lifecycle.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap gap-3 mb-8">
            <a href="#contact" className="group flex items-center gap-2 px-7 py-3.5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-0.5 transition-all text-sm">
              Book a Live Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="flex items-center gap-2 px-7 py-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:border-blue-200 hover:text-blue-600 hover:-translate-y-0.5 transition-all text-sm shadow-sm">
              Explore Services
            </a>
          </motion.div>

          {/* KPI chips */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
            className="flex flex-wrap gap-2.5 mb-7">
            {kpis.map((k, i) => (
              <div key={i} className={`${k.bg} rounded-xl px-4 py-2.5 flex items-center gap-2.5`}>
                <k.icon className={`w-4 h-4 ${k.color} flex-shrink-0`} />
                <div>
                  <div className={`text-sm font-black leading-none ${k.color}`}>{k.value}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{k.label}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Trust badges */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-slate-400 mr-1">Compliant with</span>
            {trust.map((t) => (
              <span key={t} className="text-[10px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 font-medium border border-slate-200">{t}</span>
            ))}
          </motion.div>
        </div>

        {/* Right — Command Centre panel */}
        <motion.div initial={{ opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-200 overflow-hidden">
            {/* Titlebar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs text-slate-400 font-mono">EquipAI BFSI Command Centre</span>
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />LIVE
              </span>
            </div>

            {/* Metric row */}
            <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100">
              {[
                { l: "NPA Ratio",     v: "1.2%",  c: "text-emerald-600", d: "↓ 0.3% MoM", bg: "bg-emerald-50" },
                { l: "CASA Ratio",    v: "43.8%", c: "text-blue-600",    d: "↑ 2.1% QoQ", bg: "bg-blue-50"    },
                { l: "Capital Adeq.", v: "16.4%", c: "text-violet-600",  d: "Above norm",  bg: "bg-violet-50"  },
              ].map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.1 }}
                  className={`${m.bg} px-4 py-3.5 text-center`}>
                  <div className="text-[10px] text-slate-500 mb-1 font-medium">{m.l}</div>
                  <div className={`text-xl font-black ${m.c}`}>{m.v}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{m.d}</div>
                </motion.div>
              ))}
            </div>

            {/* Sparkline */}
            <div className="p-5 border-b border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-slate-500 font-semibold">Portfolio Performance — 30D</span>
                <span className="text-xs text-emerald-600 font-bold">+8.4% MTD</span>
              </div>
              <svg viewBox="0 0 320 60" className="w-full h-14" fill="none">
                <defs>
                  <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.12"/>
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <motion.path d="M0 45 L20 42 L40 38 L60 40 L80 35 L100 30 L120 28 L140 32 L160 25 L180 20 L200 22 L220 18 L240 15 L260 12 L280 10 L300 8 L320 6"
                  stroke="#2563eb" strokeWidth="2" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1 }} />
                <motion.path d="M0 45 L20 42 L40 38 L60 40 L80 35 L100 30 L120 28 L140 32 L160 25 L180 20 L200 22 L220 18 L240 15 L260 12 L280 10 L300 8 L320 6 L320 60 L0 60Z"
                  fill="url(#spark)"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} />
              </svg>
            </div>

            {/* AI Signals */}
            <div className="p-5 space-y-2.5">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-3">AI Signals</div>
              {[
                { dot: "bg-amber-500",   msg: "NPA threshold approaching — Retail segment",   time: "12s" },
                { dot: "bg-emerald-500", msg: "Bull signal: IT index breakout detected",        time: "1m"  },
                { dot: "bg-blue-500",    msg: "RBI rate cut probability updated to 73%",        time: "4m"  },
              ].map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.15 }}
                  className="flex items-center gap-3 bg-slate-50 rounded-lg px-3.5 py-2.5 border border-slate-100">
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.dot}`} />
                  <span className="text-xs text-slate-600 flex-1">{a.msg}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{a.time}</span>
                </motion.div>
              ))}
            </div>

            {/* Footer row */}
            <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {[
                  { icon: Users, label: "40+ Institutions" },
                  { icon: TrendingUp, label: "₹12,000Cr+ Monitored" },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-slate-500">
                    <f.icon className="w-3.5 h-3.5 text-blue-500" />
                    {f.label}
                  </div>
                ))}
              </div>
              <a href="#contact" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                Get Access →
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-300 z-10">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
