"use client";
import { motion } from "framer-motion";
import { Landmark, Building2, TrendingUp, CreditCard, PiggyBank, BarChart2 } from "lucide-react";

const industries = [
  {
    icon: Landmark,
    title: "Commercial Banks",
    sub: "Public & Private sector",
    desc: "NPA monitoring, treasury dashboards, branch performance analytics, real-time credit risk scoring, and automated regulatory reporting.",
    capabilities: ["NPA Analytics", "Treasury Board", "Branch KPIs", "RBI Returns"],
    gradient: "from-blue-500 to-blue-700",
    capBg: "bg-blue-50 text-blue-700",
    border: "border-blue-100",
  },
  {
    icon: Building2,
    title: "NBFCs",
    sub: "Lending & Microfinance",
    desc: "Portfolio health monitoring, collection efficiency AI, liquidity risk triggers, and borrower behaviour analytics for NBFC-scale portfolios.",
    capabilities: ["Collection AI", "Liquidity Risk", "Borrower Scoring", "PAR Tracking"],
    gradient: "from-indigo-500 to-indigo-700",
    capBg: "bg-indigo-50 text-indigo-700",
    border: "border-indigo-100",
  },
  {
    icon: TrendingUp,
    title: "AMCs & Brokerages",
    sub: "Asset Management",
    desc: "Real-time NAV, AUM flow analysis, fund performance attribution, broker analytics, and AI-powered distributor insights.",
    capabilities: ["NAV Dashboard", "AUM Flow", "Fund Attribution", "Distributor AI"],
    gradient: "from-violet-500 to-violet-700",
    capBg: "bg-violet-50 text-violet-700",
    border: "border-violet-100",
  },
  {
    icon: CreditCard,
    title: "Fintech & Payments",
    sub: "Digital Payments",
    desc: "Real-time fraud detection, transaction monitoring, merchant analytics, and dispute resolution automation.",
    capabilities: ["Fraud Detection", "Merchant Board", "Dispute Automation", "Txn Monitor"],
    gradient: "from-cyan-500 to-cyan-700",
    capBg: "bg-cyan-50 text-cyan-700",
    border: "border-cyan-100",
  },
  {
    icon: PiggyBank,
    title: "Insurance",
    sub: "Life & General",
    desc: "Claims analytics, underwriting risk AI, policy lapse prediction, premium forecasting, and agent performance dashboards.",
    capabilities: ["Claims Analytics", "Lapse Prediction", "Underwriting AI", "Agent KPIs"],
    gradient: "from-emerald-500 to-emerald-700",
    capBg: "bg-emerald-50 text-emerald-700",
    border: "border-emerald-100",
  },
  {
    icon: BarChart2,
    title: "Capital Markets",
    sub: "Trading & Research",
    desc: "Market microstructure analysis, algo signal dashboards, regulatory reporting AI, and institutional-grade analytics infrastructure.",
    capabilities: ["Algo Signals", "Microstructure", "SEBI Reports", "Risk Analytics"],
    gradient: "from-amber-500 to-orange-600",
    capBg: "bg-amber-50 text-amber-700",
    border: "border-amber-100",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="relative py-20 section-stripe">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <div className="badge-blue mx-auto mb-5 w-fit">Who We Serve</div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-4">
            Every Segment of Indian <span className="text-blue-600">Financial Services</span>
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto">
            Tailored solutions for every vertical — not one-size-fits-all tools repackaged for BFSI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`card bg-white p-6 border ${ind.border} group`}>
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${ind.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  <ind.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{ind.title}</h3>
                  <div className="text-xs text-slate-400">{ind.sub}</div>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{ind.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {ind.capabilities.map((cap) => (
                  <span key={cap} className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${ind.capBg}`}>{cap}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
