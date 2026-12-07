"use client";

import { useState } from "react";
import { certifications, type CertTag } from "@/data/profile";
import Reveal from "./Reveal";

const FILTERS: [CertTag | "all", string][] = [
  ["all", "All"], ["business", "Business & strategy"], ["data", "Data & analytics"], ["quality", "Quality & projects"],
];
const LABEL: Record<CertTag, string> = { business: "Business", data: "Data", quality: "Quality" };

export default function Certifications() {
  const [filter, setFilter] = useState<CertTag | "all">("all");
  const shown = certifications.filter((c) => filter === "all" || c.tag === filter);

  return (
    <>
      <Reveal className="filters">
        {FILTERS.map(([k, label]) => (
          <button key={k} className={`filter ${filter === k ? "on" : ""}`} aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {label}
          </button>
        ))}
        <span className="count" aria-live="polite">{shown.length} shown</span>
      </Reveal>
      <div className="cert-grid">
        {shown.map((c, i) => (
          <Reveal key={c.name} className={`cert ${c.featured ? "featured" : ""}`} delay={(i % 6) * 50}>
            <div className="c-top"><span>{LABEL[c.tag]}</span><span>{c.year}</span></div>
            <div className="c-name">{c.name}</div>
            <div className="c-org">{c.org}</div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
