"use client";
import { motion } from "framer-motion";
import { Building2, Landmark, TrendingUp, CreditCard, PiggyBank, BarChart2 } from "lucide-react";

const industries = [
  { icon: Landmark,   title: "Commercial Banks",   desc: "NPA monitoring, treasury dashboards, branch performance analytics, real-time credit risk." },
  { icon: Building2,  title: "NBFCs",               desc: "Portfolio health monitoring, collection efficiency AI, liquidity risk triggers." },
  { icon: TrendingUp, title: "AMCs & Brokerages",   desc: "Real-time NAV, AUM flow analysis, fund performance attribution, broker analytics." },
  { icon: CreditCard, title: "Fintech & Payments",  desc: "Transaction monitoring, fraud detection signals, merchant analytics dashboard." },
  { icon: PiggyBank,  title: "Insurance",           desc: "Claims analytics, underwriting risk AI, policy lapse prediction, premium forecasting." },
  { icon: BarChart2,  title: "Capital Markets",     desc: "Market microstructure analysis, algo signal dashboards, regulatory reporting AI." },
];

export default function Industries() {
  return (
    <section id="industries" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-amber-400 mb-6">Industries</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6">Who We Serve</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Every segment of Indian financial services — with solutions tailored to each.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="glass glass-hover rounded-2xl p-6 group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <ind.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-white text-sm">{ind.title}</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{ind.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
