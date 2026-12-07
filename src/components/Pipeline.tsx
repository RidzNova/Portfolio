"use client";

import { useEffect, useState } from "react";
import { pipeline } from "@/data/profile";
import { usePrefersReducedMotion } from "@/lib/hooks";

export default function Pipeline() {
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!auto || reduced) return;
    const id = setInterval(() => setCur((c) => (c + 1) % pipeline.length), 4200);
    return () => clearInterval(id);
  }, [auto, reduced]);

  const s = pipeline[cur];
  return (
    <div className="pipeline">
      <div className="track">
        <div className="track-line" aria-hidden="true">
          <span className="packet" /><span className="packet" /><span className="packet" /><span className="packet" />
        </div>
        {pipeline.map((p, i) => (
          <button
            key={p.code}
            className={`stage ${i === cur ? "active" : ""}`}
            aria-label={`${p.name}: ${p.title}`}
            aria-pressed={i === cur}
            onClick={() => { setAuto(false); setCur(i); }}
          >
            <span className="stage-node">{p.code}</span>
            <span className="stage-name">{p.name}</span>
          </button>
        ))}
      </div>
      <div className="stage-detail" aria-live="polite" key={cur}>
        <div className="stage-metric fade">{s.metric}</div>
        <div className="fade">
          <div className="eyebrow">Step {cur + 1} of {pipeline.length} · {s.name}</div>
          <h3 style={{ marginTop: 6 }}>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      </div>
      <div className="pipe-hint">{auto && !reduced ? "auto-playing · click a stage to explore" : "paused · click any stage"}</div>
    </div>
  );
}
