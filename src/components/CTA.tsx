"use client";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, Calendar, CheckCircle } from "lucide-react";

const perks = [
  "Live dashboard on your own data — in 30 minutes",
  "No slides, no decks — just a working product demo",
  "Dedicated BFSI architect on the call",
  "No commitment required",
];

export default function CTA() {
  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%,rgba(59,130,246,.09),transparent)" }} />
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="glass rounded-3xl border border-white/8 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left — copy */}
            <div className="p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/8">
              <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass gradient-border text-blue-400 mb-7">Book a Demo</span>
                <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 leading-tight">
                  See Your BFSI Data<br />Come <span className="text-blue-400">Alive</span>
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Book a 30-minute live demo. We connect to your data source — or a sample dataset — and show you exactly what your intelligent dashboard looks like.
                </p>

                <div className="space-y-3 mb-8">
                  {perks.map((p) => (
                    <div key={p} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm">{p}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 text-sm text-slate-400">
                  <a href="mailto:bfsi@equipai.in" className="flex items-center gap-2.5 hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />bfsi@equipai.in
                  </a>
                  <a href="tel:+919999999999" className="flex items-center gap-2.5 hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />+91 99999 99999
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right — CTA card */}
            <div className="p-10 lg:p-12 flex flex-col justify-center">
              <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
                <div className="glass rounded-2xl border border-white/8 p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">30-Minute Live Demo</div>
                      <div className="text-slate-500 text-xs">Available Mon–Sat, 9AM–7PM IST</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs text-slate-400">
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <span>Live Dashboard Setup</span><span className="text-emerald-400">✓ Included</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/5">
                      <span>BFSI Architect on Call</span><span className="text-emerald-400">✓ Included</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span>Custom Use-Case Analysis</span><span className="text-emerald-400">✓ Included</span>
                    </div>
                  </div>
                </div>

                <a href="mailto:bfsi@equipai.in"
                  className="group w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all text-sm mb-3">
                  Book Live Demo Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#solutions"
                  className="w-full flex items-center justify-center px-8 py-3.5 glass text-white font-medium rounded-xl hover:bg-white/8 transition-all text-sm">
                  View All Solutions
                </a>
                <p className="text-center text-slate-600 text-xs mt-4">No commitment. No credit card. Just results.</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
