"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, TrendingUp, TrendingDown, Minus } from "lucide-react";

const tickers = [
  { sym: "NIFTY 50", val: "24,832.05", chg: "+1.24%", up: true },
  { sym: "SENSEX",   val: "81,463.09", chg: "+0.98%", up: true },
  { sym: "BANKNIFTY",val: "52,187.40", chg: "-0.32%", up: false },
  { sym: "USD/INR",  val: "83.47",     chg: "+0.08%", up: true },
  { sym: "GOLD",     val: "71,245",    chg: "-0.15%", up: false },
  { sym: "10Y BOND", val: "7.03%",     chg: "0.00%",  up: null },
  { sym: "CRUDE",    val: "$82.14",    chg: "+1.43%", up: true },
  { sym: "HDFC BANK",val: "1,712.30",  chg: "+2.10%", up: true },
];

const liveAlerts = [
  { label: "Risk Alert", msg: "HDFC Bank NPA ratio crossed threshold", level: "warn", time: "2s ago" },
  { label: "AI Signal", msg: "Bull run detected: Nifty IT index", level: "good", time: "14s ago" },
  { label: "Trigger",   msg: "RBI rate cut probability 73% — model updated", level: "info", time: "1m ago" },
];

const metrics = [
  { label: "Portfolio P&L Today", value: "+₹2.4Cr", sub: "Across 12 segments", color: "text-emerald-400" },
  { label: "Risk Score", value: "24 / 100", sub: "Low risk — within band", color: "text-blue-400" },
  { label: "AI Signals", value: "7 Active", sub: "3 actionable right now", color: "text-violet-400" },
];

export default function Hero() {
  const doubled = [...tickers, ...tickers];
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" id="hero">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet-700/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      {/* Live ticker */}
      <div className="relative z-10 mt-20 border-y border-white/5 py-2.5 overflow-hidden bg-black/20">
        <div className="ticker flex gap-10 w-max">
          {doubled.map((t, i) => (
            <div key={i} className="flex items-center gap-2 text-xs whitespace-nowrap px-2">
              <span className="text-slate-500 font-medium">{t.sym}</span>
              <span className="text-white font-semibold">{t.val}</span>
              <span className={`flex items-center gap-0.5 font-medium ${t.up === true ? "text-emerald-400" : t.up === false ? "text-rose-400" : "text-slate-400"}`}>
                {t.up === true ? <TrendingUp className="w-3 h-3" /> : t.up === false ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                {t.chg}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-12 flex-1 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass gradient-border mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-300 tracking-wider uppercase">AI-Powered BFSI Intelligence</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-white mb-2">Real-Time AI for</h1>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-2">
              <span className="shimmer-gold">Banking &</span>
            </h1>
            <h1 className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-white mb-6">
              Finance
            </h1>
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg text-slate-400 leading-relaxed max-w-lg mb-10">
            Deploy AI dashboards that track every market metric in real-time, trigger risk alerts before losses happen,
            and replace expensive BI tools — built specifically for Indian BFSI.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12">
            <a href="#contact" className="group flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-200">
              Request Live Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#solutions" className="flex items-center gap-2 px-7 py-3.5 glass text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-200 hover:-translate-y-1">
              View Solutions
            </a>
          </motion.div>

          {/* Metric pills */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex flex-wrap gap-3">
            {metrics.map((m, i) => (
              <div key={i} className="glass rounded-xl px-4 py-3">
                <div className={`text-xl font-black ${m.color}`}>{m.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{m.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Live dashboard panel */}
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block">
          <div className="glass gradient-border rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10">
            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-black/20">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-xs text-slate-500 font-mono">EquipAI Risk & Analytics Platform</span>
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE
              </span>
            </div>

            {/* Chart area */}
            <div className="px-5 pt-4 pb-2">
              <div className="flex items-end justify-between mb-1">
                <span className="text-xs text-slate-500">Portfolio Performance — Today</span>
                <span className="text-emerald-400 text-xs font-semibold">+2.34%</span>
              </div>
              <div className="flex items-end gap-1 h-24">
                {[40,55,48,70,62,80,75,88,72,95,85,100].map((h, i) => (
                  <motion.div key={i}
                    initial={{ height: 0 }} animate={{ height: `${h}%` }}
                    transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
                    className={`flex-1 rounded-t-sm ${i === 11 ? "bg-blue-500" : "bg-blue-500/30"}`} />
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                {["9AM","10","11","12","1PM","2","3","4","5","6","7","Now"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            {/* Live alerts */}
            <div className="px-5 py-3 border-t border-white/5 space-y-2">
              <div className="text-xs text-slate-500 mb-2 font-medium">AI Triggers & Alerts</div>
              {liveAlerts.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.15 }}
                  className="flex items-start gap-3 glass rounded-lg px-3 py-2">
                  <span className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.level === "warn" ? "bg-amber-400" : a.level === "good" ? "bg-emerald-400" : "bg-blue-400"}`} />
                  <div className="flex-1 min-w-0">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider mr-2 ${a.level === "warn" ? "text-amber-400" : a.level === "good" ? "text-emerald-400" : "text-blue-400"}`}>{a.label}</span>
                    <span className="text-xs text-slate-300">{a.msg}</span>
                  </div>
                  <span className="text-[10px] text-slate-600 flex-shrink-0">{a.time}</span>
                </motion.div>
              ))}
            </div>

            {/* Bottom risk gauge row */}
            <div className="px-5 py-3 border-t border-white/5 grid grid-cols-3 gap-3">
              {[
                { label: "Credit Risk", val: 18, color: "bg-emerald-500" },
                { label: "Market Risk", val: 42, color: "bg-amber-500" },
                { label: "Liquidity",   val: 11, color: "bg-blue-500" },
              ].map((r, i) => (
                <div key={i} className="text-center">
                  <div className="text-xs text-slate-500 mb-1.5">{r.label}</div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${r.val}%` }} transition={{ delay: 1.4 + i * 0.1, duration: 0.8 }}
                      className={`h-full rounded-full ${r.color}`} />
                  </div>
                  <div className="text-xs font-bold text-white mt-1">{r.val}%</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
