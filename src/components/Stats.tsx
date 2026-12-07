"use client";

import { useEffect, useState } from "react";
import { stats, type Stat } from "@/data/profile";
import { useInView, usePrefersReducedMotion } from "@/lib/hooks";

function StatCard({ stat, delay }: { stat: Stat; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) { setN(stat.value); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - t0) / 1400, 1);
      setN(Math.round(stat.value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, stat.value]);

  return (
    <div ref={ref} className={`stat reveal ${inView ? "in" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      <div className="num">{n.toLocaleString("en-US")}{stat.suffix}</div>
      <div className="lbl">{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <div className="stats">
      {stats.map((s, i) => <StatCard key={s.label} stat={s} delay={i * 60} />)}
    </div>
  );
}
