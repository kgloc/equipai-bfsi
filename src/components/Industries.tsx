"use client";
import { motion } from "framer-motion";
import { Landmark, Building2, TrendingUp, CreditCard, PiggyBank, BarChart2 } from "lucide-react";

const industries = [
  {
    icon: Landmark,
    title: "Commercial Banks",
    sub: "Public & Private sector",
    desc: "NPA monitoring, treasury dashboards, branch performance analytics, real-time credit risk scoring, and regulatory reporting automation.",
    capabilities: ["NPA Analytics", "Treasury Board", "Branch KPIs", "RBI Returns"],
    color: "blue",
  },
  {
    icon: Building2,
    title: "NBFCs",
    sub: "Lending & Microfinance",
    desc: "Portfolio health monitoring, collection efficiency AI, liquidity risk triggers, and borrower behaviour analytics for NBFC-scale portfolios.",
    capabilities: ["Collection AI", "Liquidity Risk", "Borrower Scoring", "PAR Tracking"],
    color: "indigo",
  },
  {
    icon: TrendingUp,
    title: "AMCs & Brokerages",
    sub: "Asset Management",
    desc: "Real-time NAV, AUM flow analysis, fund performance attribution, broker analytics, and AI-powered distributor insights.",
    capabilities: ["NAV Dashboard", "AUM Flow", "Fund Attribution", "Distributor AI"],
    color: "violet",
  },
  {
    icon: CreditCard,
    title: "Fintech & Payments",
    sub: "Digital Payments",
    desc: "Transaction monitoring, real-time fraud detection signals, merchant analytics dashboard, and dispute resolution automation.",
    capabilities: ["Fraud Detection", "Merchant Board", "Dispute Automation", "Txn Monitor"],
    color: "cyan",
  },
  {
    icon: PiggyBank,
    title: "Insurance",
    sub: "Life & General",
    desc: "Claims analytics, underwriting risk AI, policy lapse prediction, premium forecasting, and agent performance dashboards.",
    capabilities: ["Claims Analytics", "Lapse Prediction", "Underwriting AI", "Agent KPIs"],
    color: "emerald",
  },
  {
    icon: BarChart2,
    title: "Capital Markets",
    sub: "Trading & Research",
    desc: "Market microstructure analysis, algo signal dashboards, regulatory reporting AI, and institutional-grade analytics infrastructure.",
    capabilities: ["Algo Signals", "Microstructure", "SEBI Reports", "Risk Analytics"],
    color: "amber",
  },
];

const colorMap: Record<string, { border: string; icon: string; tag: string }> = {
  blue:   { border: "border-blue-500/15",   icon: "from-blue-600 to-blue-800",     tag: "bg-blue-500/10 text-blue-400"    },
  indigo: { border: "border-indigo-500/15", icon: "from-indigo-600 to-indigo-800", tag: "bg-indigo-500/10 text-indigo-400"},
  violet: { border: "border-violet-500/15", icon: "from-violet-600 to-violet-800", tag: "bg-violet-500/10 text-violet-400"},
  cyan:   { border: "border-cyan-500/15",   icon: "from-cyan-600 to-cyan-800",     tag: "bg-cyan-500/10 text-cyan-400"    },
  emerald:{ border: "border-emerald-500/15",icon: "from-emerald-600 to-emerald-800",tag:"bg-emerald-500/10 text-emerald-400"},
  amber:  { border: "border-amber-500/15",  icon: "from-amber-600 to-orange-700",  tag: "bg-amber-500/10 text-amber-400"  },
};

export default function Industries() {
  return (
    <section id="industries" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-blue-400 mb-5">Who We Serve</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Every Segment of Indian <span className="text-blue-400">Financial Services</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Tailored solutions for every vertical — not one-size-fits-all tools repackaged for BFSI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => {
            const c = colorMap[ind.color];
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`glass rounded-2xl p-6 border ${c.border} group hover:-translate-y-1 transition-all duration-300`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.icon} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                    <ind.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{ind.title}</h3>
                    <div className="text-xs text-slate-500">{ind.sub}</div>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{ind.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ind.capabilities.map((cap) => (
                    <span key={cap} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${c.tag}`}>{cap}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
