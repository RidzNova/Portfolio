"use client";

import { useState } from "react";
import { languages, skills } from "@/data/profile";
import { useInView } from "@/lib/hooks";
import Reveal from "./Reveal";

function Languages() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`card skill-cat reveal ${inView ? "in" : ""}`} style={{ gridColumn: "1/-1" }}>
      <h3>Languages <i>{languages.length}</i></h3>
      <div style={{ maxWidth: 620 }}>
        {languages.map((l, li) => (
          <div className="lang-row" key={l.name}>
            <span>{l.name}</span>
            <div className="meter" aria-label={`${l.name}: ${l.level}`}>
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className={inView && i < l.score ? "f" : ""} style={{ transitionDelay: `${i * 120 + li * 80}ms` }} />
              ))}
            </div>
            <span className="lv">{l.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [sel, setSel] = useState<[number, number]>([0, 0]);
  const chosen = skills[sel[0]].items[sel[1]];

  return (
    <div className="skills-grid">
      {skills.map((group, gi) => (
        <Reveal key={group.category} className="card skill-cat" delay={gi * 60}>
          <h3>{group.category} <i>{group.items.length}</i></h3>
          <div>
            {group.items.map((s, si) => {
              const on = sel[0] === gi && sel[1] === si;
              return (
                <button key={s.name} className={`skill ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setSel([gi, si])}>
                  {s.name}
                  {s.level && <span className="lvl">{s.level}</span>}
                </button>
              );
            })}
          </div>
        </Reveal>
      ))}
      <Languages />
      <Reveal className="evidence">
        <span className="eyebrow">Where it shows up</span>
        <p className="fade" key={chosen.name} aria-live="polite">{chosen.name}: {chosen.evidence}</p>
      </Reveal>
    </div>
  );
}
