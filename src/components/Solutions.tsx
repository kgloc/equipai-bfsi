"use client";
import { motion } from "framer-motion";
import { BarChart3, AlertTriangle, LineChart, Database, Shield, BrainCircuit, FileCheck, TrendingUp } from "lucide-react";

const solutions = [
  {
    icon: BrainCircuit,
    accent: "blue",
    title: "AI-Powered Credit Intelligence",
    desc: "Replace rule-based credit models with ML engines that assess creditworthiness across 300+ behavioral and transactional signals. Approve faster, default less.",
    metric: "40% lower NPA",
    highlight: true,
  },
  {
    icon: BarChart3,
    accent: "indigo",
    title: "Real-Time Market Dashboard",
    desc: "Track equities, bonds, forex, and commodities on a single AI-powered panel. Drill from portfolio level to individual instrument in one click — live.",
    metric: "< 300ms latency",
  },
  {
    icon: AlertTriangle,
    accent: "amber",
    title: "Risk Assessment & Triggers",
    desc: "Automated risk scoring across credit, market, and liquidity. Triggers fire the moment thresholds are breached — before it hits your P&L.",
    metric: "Real-time alerts",
  },
  {
    icon: LineChart,
    accent: "violet",
    title: "Portfolio Performance Analytics",
    desc: "Segment-wise P&L attribution, drawdown analysis, Sharpe ratio, and VaR — computed live. No manual Excel exports, no overnight batch runs.",
    metric: "Zero manual work",
  },
  {
    icon: Shield,
    accent: "rose",
    title: "Compliance & Audit AI",
    desc: "Automated RBI/SEBI compliance checks, AML screening, and audit trail generation. Stay ahead of regulators — not behind them.",
    metric: "50% ops cost cut",
  },
  {
    icon: Database,
    accent: "cyan",
    title: "Unified Data Platform",
    desc: "Ingest from core banking, market feeds, and CRMs into one governed layer. Replace expensive PowerBI/Tableau with purpose-built BFSI intelligence.",
    metric: "One source of truth",
  },
  {
    icon: FileCheck,
    accent: "emerald",
    title: "Regulatory Reporting Automation",
    desc: "Auto-generate RBI returns, SEBI disclosures, and Basel III reports from live data. Submit on time, every time — without a reporting team.",
    metric: "90% time saved",
  },
  {
    icon: TrendingUp,
    accent: "blue",
    title: "Predictive Macro Signals",
    desc: "ML models surface high-probability signals on interest rate cycles, sector rotations, and credit spreads before they appear in market consensus.",
    metric: "India-specific data",
  },
];

const accentMap: Record<string, { border: string; icon: string; badge: string; metric: string }> = {
  blue:   { border: "border-blue-500/15",   icon: "from-blue-600 to-blue-800",     badge: "bg-blue-500/10 text-blue-400",    metric: "text-blue-400"   },
  indigo: { border: "border-indigo-500/15", icon: "from-indigo-600 to-indigo-800", badge: "bg-indigo-500/10 text-indigo-400", metric: "text-indigo-400" },
  amber:  { border: "border-amber-500/15",  icon: "from-amber-600 to-orange-700",  badge: "bg-amber-500/10 text-amber-400",  metric: "text-amber-400"  },
  violet: { border: "border-violet-500/15", icon: "from-violet-600 to-violet-800", badge: "bg-violet-500/10 text-violet-400", metric: "text-violet-400" },
  rose:   { border: "border-rose-500/15",   icon: "from-rose-600 to-rose-800",     badge: "bg-rose-500/10 text-rose-400",    metric: "text-rose-400"   },
  cyan:   { border: "border-cyan-500/15",   icon: "from-cyan-600 to-cyan-800",     badge: "bg-cyan-500/10 text-cyan-400",    metric: "text-cyan-400"   },
  emerald:{ border: "border-emerald-500/15",icon: "from-emerald-600 to-emerald-800",badge:"bg-emerald-500/10 text-emerald-400",metric:"text-emerald-400"},
};

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 40% at 20% 50%,rgba(59,130,246,.05),transparent),radial-gradient(ellipse 60% 40% at 80% 50%,rgba(99,102,241,.05),transparent)" }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-blue-400 mb-5">Domain Solutions</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Purpose-Built for <span className="text-blue-400">BFSI</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Not generic BI tools adapted for finance. Every solution is engineered for Indian banks, NBFCs, AMCs, and brokerages.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutions.map((s, i) => {
            const a = accentMap[s.accent];
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`glass rounded-2xl p-5 border ${a.border} group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden`}>
                {s.highlight && (
                  <div className="absolute top-3 right-3">
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-semibold uppercase tracking-wider">Top Pick</span>
                  </div>
                )}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.icon} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className="w-4.5 h-4.5 text-white" style={{ width: "1.1rem", height: "1.1rem" }} />
                </div>
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">{s.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-3">{s.desc}</p>
                <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-semibold ${a.badge}`}>{s.metric}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
