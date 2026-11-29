"use client";
import { motion } from "framer-motion";
import { BarChart3, AlertTriangle, LineChart, Database, Shield, Zap, BrainCircuit, TrendingUp } from "lucide-react";

const solutions = [
  { icon: BarChart3,    color: "from-blue-600 to-cyan-500",    border: "border-blue-500/20",    title: "Real-Time Market Dashboard",      desc: "Track every market segment — equities, bonds, forex, commodities — on a single AI-powered dashboard. Drill down by portfolio, sector, or geography in seconds." },
  { icon: AlertTriangle,color: "from-amber-600 to-orange-500", border: "border-amber-500/20",   title: "AI Risk Assessment & Triggers",   desc: "Automated risk scoring across credit, market, and liquidity. Triggers fire the moment thresholds are breached — before it hits your P&L." },
  { icon: LineChart,    color: "from-violet-600 to-purple-500",border: "border-violet-500/20",   title: "Portfolio Performance Analytics", desc: "Segment-wise P&L attribution, drawdown analysis, Sharpe ratio, VaR — all computed in real-time, no manual Excel exports." },
  { icon: BrainCircuit, color: "from-emerald-600 to-teal-500", border: "border-emerald-500/20", title: "Predictive AI Signals",           desc: "ML models surface high-probability trade signals and macro trends before they appear in market data. Proprietary India-specific datasets." },
  { icon: Database,     color: "from-cyan-600 to-blue-500",    border: "border-cyan-500/20",    title: "Data Consolidation & BI Replace", desc: "Ingest data from core banking, market feeds, and CRMs into one unified layer. Replace PowerBI/Tableau at a fraction of the cost." },
  { icon: Shield,       color: "from-rose-600 to-pink-500",    border: "border-rose-500/20",    title: "Compliance & Audit AI",           desc: "Automated RBI/SEBI compliance checks, AML screening, and audit trail generation. Reduce compliance ops cost by 50%+." },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 20% 50%,rgba(59,130,246,.07),transparent),radial-gradient(ellipse 60% 40% at 80% 50%,rgba(139,92,246,.07),transparent)" }} />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-blue-400 mb-6">Our Solutions</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">
            AI Built for <span className="shimmer-gold">BFSI</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Purpose-built for Indian banks, NBFCs, AMCs, and brokerages — not generic BI tools adapted for finance.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`glass glass-hover rounded-2xl p-7 border ${s.border} group`}>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
