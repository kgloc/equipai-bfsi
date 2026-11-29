"use client";
import { motion } from "framer-motion";
import { BarChart3, AlertTriangle, LineChart, Database, Shield, BrainCircuit, FileCheck, TrendingUp } from "lucide-react";

const solutions = [
  {
    icon: BrainCircuit,
    gradient: "from-blue-500 to-blue-700",
    accent: "blue",
    title: "AI-Powered Credit Intelligence",
    desc: "Replace rule-based credit models with ML engines assessing 300+ behavioral signals. Approve faster, default less.",
    metric: "40% lower NPA",
    featured: true,
  },
  {
    icon: BarChart3,
    gradient: "from-indigo-500 to-indigo-700",
    accent: "indigo",
    title: "Real-Time Market Dashboard",
    desc: "Track equities, bonds, forex, and commodities live. Drill from portfolio to instrument in one click.",
    metric: "< 300ms latency",
  },
  {
    icon: AlertTriangle,
    gradient: "from-amber-500 to-orange-600",
    accent: "amber",
    title: "Risk Assessment & Triggers",
    desc: "Automated risk scoring across credit, market, and liquidity. Triggers fire the moment thresholds are breached.",
    metric: "Real-time alerts",
  },
  {
    icon: LineChart,
    gradient: "from-violet-500 to-violet-700",
    accent: "violet",
    title: "Portfolio Performance Analytics",
    desc: "Segment P&L attribution, drawdown, Sharpe, VaR — computed live. No manual Excel or overnight batch runs.",
    metric: "Zero manual work",
  },
  {
    icon: Shield,
    gradient: "from-rose-500 to-rose-700",
    accent: "rose",
    title: "Compliance & Audit AI",
    desc: "Automated RBI/SEBI checks, AML screening, and audit trail generation. Stay ahead of regulators.",
    metric: "50% ops cost cut",
  },
  {
    icon: Database,
    gradient: "from-cyan-500 to-cyan-700",
    accent: "cyan",
    title: "Unified Data Platform",
    desc: "Ingest from core banking, market feeds, and CRMs into one governed layer. Replace expensive BI tools.",
    metric: "One source of truth",
  },
  {
    icon: FileCheck,
    gradient: "from-emerald-500 to-emerald-700",
    accent: "emerald",
    title: "Regulatory Reporting Automation",
    desc: "Auto-generate RBI returns, SEBI disclosures, and Basel III reports from live data. Submit on time, every time.",
    metric: "90% time saved",
  },
  {
    icon: TrendingUp,
    gradient: "from-blue-500 to-indigo-600",
    accent: "blue",
    title: "Predictive Macro Signals",
    desc: "ML models surface signals on interest cycles, sector rotations, and credit spreads before market consensus.",
    metric: "India-specific data",
  },
];

type Accent = "blue" | "indigo" | "amber" | "violet" | "rose" | "cyan" | "emerald";

const accentMap: Record<Accent, { badge: string }> = {
  blue:    { badge: "bg-blue-50 text-blue-700 border-blue-200"      },
  indigo:  { badge: "bg-indigo-50 text-indigo-700 border-indigo-200"},
  amber:   { badge: "bg-amber-50 text-amber-700 border-amber-200"   },
  violet:  { badge: "bg-violet-50 text-violet-700 border-violet-200"},
  rose:    { badge: "bg-rose-50 text-rose-700 border-rose-200"      },
  cyan:    { badge: "bg-cyan-50 text-cyan-700 border-cyan-200"      },
  emerald: { badge: "bg-emerald-50 text-emerald-700 border-emerald-200"},
};

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24 section-stripe">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <div className="badge-blue mx-auto mb-5 w-fit">Domain Solutions</div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Purpose-Built for <span className="text-blue-600">BFSI</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            Not generic BI tools adapted for finance. Every solution is engineered for Indian banks, NBFCs, AMCs, and brokerages.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutions.map((s, i) => {
            const a = accentMap[s.accent as Accent];
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`card bg-white p-5 group relative overflow-hidden ${s.featured ? "ring-2 ring-blue-200" : ""}`}>
                {s.featured && (
                  <div className="absolute top-3 right-3">
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-600 text-white font-bold uppercase tracking-wider">Top Pick</span>
                  </div>
                )}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <s.icon className="w-4.5 h-4.5 text-white" style={{ width: "1.1rem", height: "1.1rem" }} />
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2 leading-snug">{s.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-3">{s.desc}</p>
                <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-semibold border ${a.badge}`}>{s.metric}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
