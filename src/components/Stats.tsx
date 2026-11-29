"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 50, suffix: "%+", label: "Reduction in BI Tool Costs" },
  { value: 300, suffix: "ms", label: "Average Alert Latency" },
  { value: 40, suffix: "+", label: "BFSI Clients Deployed" },
  { value: 99, suffix: ".9%", label: "Dashboard Uptime SLA" },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [c, setC] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1600, 1);
      setC(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(step); else setC(to);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span ref={ref}>{c}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="relative py-16">
      <div className="absolute inset-0 glass" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right,rgba(59,130,246,.08),rgba(139,92,246,.08),rgba(6,182,212,.08))" }} />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="text-center px-8 py-8">
              <div className="text-4xl lg:text-5xl font-black text-blue-400 mb-2">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-slate-400 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
