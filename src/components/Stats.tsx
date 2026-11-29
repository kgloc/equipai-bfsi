"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  { value: 50,  suffix: "%+",  label: "Reduction in Ops Cost",        sub: "Avg. across clients"       },
  { value: 300, suffix: "ms",  label: "Live Alert Latency",            sub: "P99 across deployments"    },
  { value: 40,  suffix: "+",   label: "BFSI Institutions Deployed",    sub: "Banks, NBFCs, AMCs"        },
  { value: 10,  suffix: " wks",label: "Average Go-Live Time",          sub: "From signed contract"      },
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
    <section className="relative py-14">
      <div className="absolute inset-0 glass" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right,rgba(59,130,246,.06),rgba(99,102,241,.06),rgba(59,130,246,.06))" }} />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#03070f]/80 text-center px-6 py-8">
              <div className="text-3xl lg:text-4xl font-black text-blue-400 mb-1">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-white text-sm font-semibold mb-0.5">{s.label}</div>
              <div className="text-slate-600 text-xs">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
