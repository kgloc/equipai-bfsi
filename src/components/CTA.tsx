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
    <section id="contact" className="relative py-28 bg-white overflow-hidden">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 100%,rgba(37,99,235,.05),transparent)" }} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-100 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left — copy */}
            <div className="p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-100">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div className="badge-blue mb-7 w-fit">Book a Demo</div>
                <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4 leading-tight">
                  See Your BFSI Data<br /><span className="text-blue-600">Come Alive</span>
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  Book a 30-minute live demo. We connect to your data source — or a sample dataset — and show you exactly what your intelligent dashboard looks like.
                </p>

                <div className="space-y-3 mb-8">
                  {perks.map((p) => (
                    <div key={p} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-sm">{p}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3 text-sm text-slate-500">
                  <a href="mailto:bfsi@equipai.in" className="flex items-center gap-2.5 hover:text-blue-600 transition-colors">
                    <Mail className="w-4 h-4" />bfsi@equipai.in
                  </a>
                  <a href="tel:+919999999999" className="flex items-center gap-2.5 hover:text-blue-600 transition-colors">
                    <Phone className="w-4 h-4" />+91 99999 99999
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right — booking card */}
            <div className="p-10 lg:p-12 flex flex-col justify-center bg-slate-50">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-slate-900 font-semibold text-sm">30-Minute Live Demo</div>
                      <div className="text-slate-400 text-xs">Mon–Sat, 9AM–7PM IST</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs text-slate-500">
                    {[
                      ["Live Dashboard Setup",    "✓ Included"],
                      ["BFSI Architect on Call",  "✓ Included"],
                      ["Custom Use-Case Analysis","✓ Included"],
                    ].map(([l, v]) => (
                      <div key={l} className="flex justify-between py-1.5 border-b last:border-0 border-slate-100">
                        <span>{l}</span><span className="text-emerald-600 font-semibold">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a href="mailto:bfsi@equipai.in"
                  className="group w-full flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-1 transition-all text-sm mb-3">
                  Book Live Demo Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#solutions"
                  className="w-full flex items-center justify-center px-8 py-3.5 bg-white border border-slate-200 text-slate-700 font-medium rounded-xl hover:border-slate-300 transition-all text-sm">
                  View All Solutions
                </a>
                <p className="text-center text-slate-400 text-xs mt-4">No commitment. No credit card. Just results.</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
