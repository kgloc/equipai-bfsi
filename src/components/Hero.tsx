"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, TrendingUp, TrendingDown, Minus, Activity } from "lucide-react";

const tickers = [
  { sym: "NIFTY 50",  val: "24,832.05", chg: "+1.24%", up: true  },
  { sym: "SENSEX",    val: "81,463.09", chg: "+0.98%", up: true  },
  { sym: "BANKNIFTY", val: "52,187.40", chg: "-0.32%", up: false },
  { sym: "USD/INR",   val: "83.47",     chg: "+0.08%", up: true  },
  { sym: "GOLD",      val: "71,245",    chg: "-0.15%", up: false },
  { sym: "10Y BOND",  val: "7.03%",     chg: "0.00%",  up: null  },
  { sym: "CRUDE",     val: "$82.14",    chg: "+1.43%", up: true  },
  { sym: "HDFC BANK", val: "1,712.30",  chg: "+2.10%", up: true  },
];

const liveAlerts = [
  { label: "Risk Alert", msg: "HDFC Bank NPA ratio crossed threshold", level: "warn", time: "2s ago" },
  { label: "AI Signal",  msg: "Bull run detected: Nifty IT index",     level: "good", time: "14s ago" },
  { label: "Trigger",    msg: "RBI rate cut probability 73% — updated", level: "info", time: "1m ago" },
];

const metrics = [
  { value: "+₹2.4Cr", sub: "Portfolio P&L Today",   color: "text-emerald-400" },
  { value: "24/100",  sub: "Risk Score — Low",       color: "text-blue-400"   },
  { value: "7 Active",sub: "AI Signals",             color: "text-violet-400" },
];

export default function Hero() {
  const doubled = [...tickers, ...tickers];
  return (
    <section className="relative h-screen flex flex-col" id="hero">
      {/* Backgrounds — isolated so section overflow is not affected */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet-700/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      </div>

      {/* ── Ticker — sits flush under fixed navbar ── */}
      <div
        className="relative z-10 border-b border-white/5 bg-black/30 backdrop-blur-sm"
        style={{ marginTop: "72px" }} /* exact navbar height */
      >
        {/* Fade masks on edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #03070f, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #03070f, transparent)" }} />

        <div className="overflow-hidden py-2.5">
          <div className="ticker flex gap-10 w-max will-change-transform">
            {doubled.map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-xs whitespace-nowrap px-2">
                <span className="text-slate-500 font-medium">{t.sym}</span>
                <span className="text-white font-semibold">{t.val}</span>
                <span className={`flex items-center gap-0.5 font-medium ${
                  t.up === true ? "text-emerald-400" : t.up === false ? "text-rose-400" : "text-slate-400"
                }`}>
                  {t.up === true ? <TrendingUp className="w-3 h-3" /> : t.up === false ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                  {t.chg}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 py-6 grid lg:grid-cols-2 gap-10 items-center">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass gradient-border mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-300 tracking-wider uppercase">AI-Powered BFSI Intelligence</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <h1 className="text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight text-white mb-1">Real-Time AI for</h1>
            <h1 className="text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight mb-1">
              <span className="shimmer-gold">Banking &</span>
            </h1>
            <h1 className="text-4xl lg:text-5xl font-black leading-[1.08] tracking-tight text-white mb-4">Finance</h1>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="text-sm text-slate-400 leading-relaxed max-w-md mb-6">
            Deploy AI dashboards that track every market metric in real-time, trigger risk alerts before losses happen,
            and replace expensive BI tools — built for Indian BFSI.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-3 mb-6">
            <a href="#contact" className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-200 text-sm">
              Request Live Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#solutions" className="flex items-center gap-2 px-6 py-3 glass text-white font-medium rounded-xl hover:bg-white/10 transition-all hover:-translate-y-1 text-sm">
              View Solutions
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-2">
            {metrics.map((m, i) => (
              <div key={i} className="glass rounded-xl px-3 py-2">
                <div className={`text-lg font-black ${m.color}`}>{m.value}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{m.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Live dashboard panel */}
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block">
          <div className="glass gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-black/20">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs text-slate-500 font-mono">EquipAI Risk & Analytics Platform</span>
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE
              </span>
            </div>

            {/* Chart */}
            <div className="px-4 pt-3 pb-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] text-slate-500">Portfolio Performance — Today</span>
                <span className="text-emerald-400 text-xs font-semibold">+2.34%</span>
              </div>
              <div className="flex items-end gap-0.5 h-16">
                {[40,55,48,70,62,80,75,88,72,95,85,100].map((h, i) => (
                  <motion.div key={i}
                    initial={{ height: 0 }} animate={{ height: `${h}%` }}
                    transition={{ delay: 0.6 + i * 0.04, duration: 0.4 }}
                    className={`flex-1 rounded-t-sm ${i === 11 ? "bg-blue-500" : "bg-blue-500/30"}`} />
                ))}
              </div>
              <div className="flex justify-between text-[9px] text-slate-600 mt-1">
                {["9A","10","11","12","1P","2","3","4","5","6","7","Now"].map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>

            {/* Alerts */}
            <div className="px-4 py-2.5 border-t border-white/5 space-y-1.5">
              <div className="text-[11px] text-slate-500 font-medium mb-1.5">AI Triggers & Alerts</div>
              {liveAlerts.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.15 }}
                  className="flex items-start gap-2.5 glass rounded-lg px-3 py-1.5">
                  <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.level === "warn" ? "bg-amber-400" : a.level === "good" ? "bg-emerald-400" : "bg-blue-400"}`} />
                  <div className="flex-1 min-w-0">
                    <span className={`text-[9px] font-semibold uppercase tracking-wider mr-1.5 ${a.level === "warn" ? "text-amber-400" : a.level === "good" ? "text-emerald-400" : "text-blue-400"}`}>{a.label}</span>
                    <span className="text-xs text-slate-300">{a.msg}</span>
                  </div>
                  <span className="text-[9px] text-slate-600 flex-shrink-0">{a.time}</span>
                </motion.div>
              ))}
            </div>

            {/* Risk gauges */}
            <div className="px-4 py-2.5 border-t border-white/5 grid grid-cols-3 gap-3">
              {[
                { label: "Credit Risk", val: 18, color: "bg-emerald-500" },
                { label: "Market Risk", val: 42, color: "bg-amber-500"   },
                { label: "Liquidity",   val: 11, color: "bg-blue-500"    },
              ].map((r, i) => (
                <div key={i} className="text-center">
                  <div className="text-[10px] text-slate-500 mb-1">{r.label}</div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${r.val}%` }} transition={{ delay: 1.4 + i * 0.1, duration: 0.8 }}
                      className={`h-full rounded-full ${r.color}`} />
                  </div>
                  <div className="text-xs font-bold text-white mt-1">{r.val}%</div>
                </div>
              ))}
            </div>

            {/* Live feed footer */}
            <div className="px-4 py-2 border-t border-white/5 flex items-center gap-2">
              <Activity className="w-3 h-3 text-blue-400" />
              <span className="text-[10px] text-slate-500">Data refreshing every 500ms · 12 markets connected</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 z-10">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
