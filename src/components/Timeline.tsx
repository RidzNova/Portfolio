"use client";

import { useState } from "react";
import { timeline, type TimelineType } from "@/data/profile";
import Reveal from "./Reveal";

const FILTERS: [TimelineType | "all", string][] = [
  ["all", "All"], ["work", "Work"], ["education", "Education"], ["leadership", "Leadership"],
];

export default function Timeline() {
  const [filter, setFilter] = useState<TimelineType | "all">("all");
  const [open, setOpen] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });

  return (
    <>
      <Reveal style={{ marginTop: 72 }}>
        <h3 style={{ fontSize: "1.6rem", marginBottom: 18 }}>The journey so far</h3>
        <div className="filters" role="group" aria-label="Filter timeline">
          {FILTERS.map(([k, label]) => (
            <button key={k} className={`filter ${filter === k ? "on" : ""}`} aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {label}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="timeline">
        {timeline.map((t, i) => {
          const visible = filter === "all" || t.type === filter || t.type === "next";
          if (!visible) return null;
          const isOpen = open.has(i);
          return (
            <Reveal key={t.title} className={`tl-item ${isOpen ? "open" : ""}`} delay={(i % 6) * 50}>
              <span className={`tl-dot tl-${t.type}`} />
              <button className="tl-card" aria-expanded={isOpen} aria-controls={`tl${i}`} onClick={() => toggle(i)}>
                <span className="tl-when">{t.when}</span>
                <span>
                  <span className="tl-title">{t.title}</span>
                  <br />
                  <span className="tl-sub">{t.sub}</span>
                </span>
                <span className="tl-toggle" aria-hidden="true">+</span>
              </button>
              <div className="tl-more" id={`tl${i}`}>
                <div>
                  <div className="tl-more-inner">
                    <ul>{t.more.map((m) => <li key={m}>{m}</li>)}</ul>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
