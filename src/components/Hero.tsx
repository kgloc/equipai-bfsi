"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, TrendingUp, TrendingDown, ShieldCheck, Zap, BarChart3, Bot } from "lucide-react";

const tickers = [
  { sym: "NIFTY 50",  val: "24,832.05", chg: "+1.24%", up: true  },
  { sym: "SENSEX",    val: "81,463.09", chg: "+0.98%", up: true  },
  { sym: "BANKNIFTY", val: "52,187.40", chg: "-0.32%", up: false },
  { sym: "USD/INR",   val: "83.47",     chg: "+0.08%", up: true  },
  { sym: "GOLD",      val: "71,245",    chg: "-0.15%", up: false },
  { sym: "10Y BOND",  val: "7.03%",     chg: "0.00%",  up: null  },
  { sym: "CRUDE OIL", val: "$82.14",    chg: "+1.43%", up: true  },
  { sym: "HDFC BANK", val: "1,712.30",  chg: "+2.10%", up: true  },
  { sym: "ICICI BANK",val: "1,124.55",  chg: "+0.76%", up: true  },
  { sym: "SBI",       val: "786.90",    chg: "-0.44%", up: false },
];

const kpis = [
  { icon: BarChart3,    label: "Portfolio P&L",   value: "+₹2.4Cr", sub: "Live today", color: "text-emerald-400" },
  { icon: ShieldCheck,  label: "Risk Score",       value: "24/100",  sub: "Low risk",   color: "text-blue-400"   },
  { icon: Bot,          label: "AI Agents Active", value: "7",       sub: "Running now",color: "text-violet-400" },
  { icon: Zap,          label: "Alerts Fired",     value: "142",     sub: "Last 24h",   color: "text-amber-400"  },
];

export default function Hero() {
  const doubled = [...tickers, ...tickers];
  return (
    <section className="relative h-screen overflow-hidden flex flex-col" id="hero">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-blue-700/8 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-700/8 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      {/* Live market ticker — sits flush under navbar */}
      <div style={{ marginTop: "72px" }} className="relative z-10 flex-shrink-0 border-y border-white/5 bg-black/30 backdrop-blur-sm overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to right,#03070f,transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to left,#03070f,transparent)" }} />
        <div className="flex ticker will-change-transform py-2.5 gap-10 w-max">
          {doubled.map((t, i) => (
            <div key={i} className="flex items-center gap-2.5 flex-shrink-0 px-2">
              <span className="text-xs font-semibold text-slate-300 tracking-wide">{t.sym}</span>
              <span className="text-xs font-mono text-white">{t.val}</span>
              {t.up === null ? (
                <span className="text-xs text-slate-500">{t.chg}</span>
              ) : t.up ? (
                <span className="flex items-center gap-0.5 text-xs text-emerald-400"><TrendingUp className="w-3 h-3" />{t.chg}</span>
              ) : (
                <span className="flex items-center gap-0.5 text-xs text-rose-400"><TrendingDown className="w-3 h-3" />{t.chg}</span>
              )}
              <span className="text-slate-700">|</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 py-6 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass gradient-border mb-5">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-semibold text-slate-300 tracking-wider uppercase">AI-Native BFSI Platform</span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <h1 className="text-4xl lg:text-6xl font-black leading-[1.05] tracking-tight text-white mb-1">
                Transform Your
              </h1>
              <h1 className="text-4xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-1">
                <span className="shimmer-text">BFSI Operations</span>
              </h1>
              <h1 className="text-4xl lg:text-6xl font-black leading-[1.05] tracking-tight text-white mb-5">
                with <span className="text-blue-400">AI</span>
              </h1>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-slate-400 leading-relaxed max-w-lg mb-5">
              We build AI applications, autonomous agents, and intelligent dashboards for Indian banks, NBFCs, AMCs and fintechs — cutting ops cost by 50% while giving leadership real-time visibility.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap gap-4 mb-5">
              <a href="#contact" className="group flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all text-sm">
                Book a Live Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#services" className="flex items-center gap-2 px-7 py-3 glass text-white font-medium rounded-xl hover:bg-white/8 transition-all hover:-translate-y-1 text-sm">
                Our Services
              </a>
            </motion.div>

            {/* KPI strip */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-3">
              {kpis.map((k, i) => (
                <div key={i} className="glass rounded-xl px-3 py-2.5 flex items-center gap-2.5">
                  <k.icon className={`w-4 h-4 ${k.color} flex-shrink-0`} />
                  <div>
                    <div className={`text-base font-black leading-none ${k.color}`}>{k.value}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{k.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Command Centre Visual */}
          <motion.div initial={{ opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block">
            <div className="glass gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10">
              {/* Titlebar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-black/30">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="text-xs text-slate-500 font-mono">EquipAI BFSI Command Centre</span>
                <span className="flex items-center gap-1 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE
                </span>
              </div>

              {/* Metric row */}
              <div className="grid grid-cols-3 gap-px bg-white/5 border-b border-white/5">
                {[
                  { l: "NPA Ratio",     v: "1.2%",    c: "text-emerald-400", d: "↓ 0.3% MoM" },
                  { l: "CASA Ratio",    v: "43.8%",   c: "text-blue-400",    d: "↑ 2.1% QoQ" },
                  { l: "Capital Adeq.", v: "16.4%",   c: "text-violet-400",  d: "Above norm"  },
                ].map((m, i) => (
                  <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.1 }}
                    className="bg-black/20 px-4 py-3 text-center">
                    <div className="text-[10px] text-slate-500 mb-1">{m.l}</div>
                    <div className={`text-lg font-black ${m.c}`}>{m.v}</div>
                    <div className="text-[10px] text-slate-600">{m.d}</div>
                  </motion.div>
                ))}
              </div>

              {/* Sparkline chart mock */}
              <div className="p-4 border-b border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-slate-500 font-medium">Portfolio Performance — 30D</span>
                  <span className="text-[10px] text-emerald-400">+8.4% MTD</span>
                </div>
                <svg viewBox="0 0 320 60" className="w-full h-14" fill="none">
                  <defs>
                    <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <motion.path d="M0 45 L20 42 L40 38 L60 40 L80 35 L100 30 L120 28 L140 32 L160 25 L180 20 L200 22 L220 18 L240 15 L260 12 L280 10 L300 8 L320 6"
                    stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1 }} />
                  <motion.path d="M0 45 L20 42 L40 38 L60 40 L80 35 L100 30 L120 28 L140 32 L160 25 L180 20 L200 22 L220 18 L240 15 L260 12 L280 10 L300 8 L320 6 L320 60 L0 60Z"
                    fill="url(#spark)"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.5 }} />
                </svg>
              </div>

              {/* AI Alerts */}
              <div className="p-4 space-y-2">
                <div className="text-[10px] text-slate-500 mb-2 font-medium uppercase tracking-wider">AI Signals</div>
                {[
                  { dot: "bg-amber-400", msg: "NPA threshold approaching — Retail segment", time: "12s" },
                  { dot: "bg-emerald-400", msg: "Bull signal: IT index breakout detected",   time: "1m"  },
                  { dot: "bg-blue-400",   msg: "RBI rate cut probability updated to 73%",    time: "4m"  },
                ].map((a, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4 + i * 0.15 }}
                    className="flex items-center gap-2.5 glass rounded-lg px-3 py-2">
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.dot}`} />
                    <span className="text-xs text-slate-300 flex-1">{a.msg}</span>
                    <span className="text-[10px] text-slate-600">{a.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 z-10">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
