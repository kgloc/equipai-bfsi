"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 50,  suffix: "%+",   label: "Reduction in Ops Cost",     sub: "Average across clients"      },
  { value: 300, suffix: "ms",   label: "Live Alert Latency",         sub: "P99 across all deployments"  },
  { value: 40,  suffix: "+",    label: "BFSI Institutions",          sub: "Banks, NBFCs, AMCs served"   },
  { value: 10,  suffix: " wks", label: "Average Go-Live Time",       sub: "From signed contract to prod" },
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
    <section className="relative py-14 bg-blue-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-blue-500">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center px-6 py-8">
              <div className="text-3xl lg:text-4xl font-black text-white mb-1">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-blue-100 text-sm font-semibold mb-0.5">{s.label}</div>
              <div className="text-blue-200/60 text-xs">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
