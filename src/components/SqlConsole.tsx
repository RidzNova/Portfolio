"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/profile";
import { useInView, usePrefersReducedMotion } from "@/lib/hooks";

type Token = { t: string; c?: "kw" | "str" | "cm" };
const LINES: Token[][] = [
  [{ t: "-- find a candidate for an MBA internship", c: "cm" }],
  [{ t: "SELECT", c: "kw" }, { t: " name, program, experience, available" }],
  [{ t: "FROM", c: "kw" }, { t: " candidates" }],
  [{ t: "WHERE", c: "kw" }, { t: " skills " }, { t: "LIKE", c: "kw" }, { t: " " }, { t: "'%SQL%ETL%Lean Six Sigma%'", c: "str" }],
  [{ t: "  " }, { t: "AND", c: "kw" }, { t: " open_to = " }, { t: "'internship'", c: "str" }],
  [{ t: "  " }, { t: "AND", c: "kw" }, { t: " start_date >= " }, { t: "'2027-04-01'", c: "str" }, { t: ";" }],
];
const lineLength = (l: Token[]) => l.reduce((n, tok) => n + tok.t.length, 0);

/** Render a line, truncated to `chars` characters, keeping syntax colours. */
function Line({ tokens, chars }: { tokens: Token[]; chars: number }) {
  let left = chars;
  return (
    <>
      {tokens.map((tok, i) => {
        if (left <= 0) return null;
        const text = tok.t.slice(0, left);
        left -= text.length;
        return tok.c ? <span key={i} className={tok.c}>{text}</span> : <span key={i}>{text}</span>;
      })}
    </>
  );
}

export default function SqlConsole() {
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [pos, setPos] = useState({ line: 0, ch: 0 });
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const running = useRef(false);

  const run = useCallback(() => {
    if (running.current) return;
    if (timer.current) clearTimeout(timer.current);
    setDone(false);
    if (reduced) {
      setPos({ line: LINES.length, ch: 0 });
      setDone(true);
      return;
    }
    running.current = true;
    let line = 0;
    let ch = 0;
    const tick = () => {
      if (line >= LINES.length) {
        setPos({ line, ch: 0 });
        timer.current = setTimeout(() => {
          setDone(true);
          running.current = false;
        }, 350);
        return;
      }
      ch++;
      setPos({ line, ch });
      if (ch >= lineLength(LINES[line])) {
        line++;
        ch = 0;
        timer.current = setTimeout(tick, 140);
      } else {
        timer.current = setTimeout(tick, 18 + Math.random() * 22);
      }
    };
    setPos({ line: 0, ch: 0 });
    tick();
  }, [reduced]);

  useEffect(() => {
    if (inView) run();
  }, [inView, run]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const typing = pos.line < LINES.length;

  return (
    <div ref={ref} className="console" aria-label="Interactive SQL query">
      <div className="console-bar">
        <span className="dot" style={{ background: "#e5604a" }} />
        <span className="dot" style={{ background: "#e8b04a" }} />
        <span className="dot" style={{ background: "#4fb36d" }} />
        <span style={{ marginLeft: 8 }}>talent_db · query.sql</span>
        <button className="run" onClick={() => { running.current = false; run(); }}>▶ Run again</button>
      </div>
      <div className="console-body">
        <div>
          {LINES.map((l, i) => {
            if (i > pos.line) return null;
            const chars = i < pos.line ? Infinity : pos.ch;
            return (
              <div key={i}>
                <Line tokens={l} chars={chars} />
                {typing && i === pos.line && <span className="caret" />}
              </div>
            );
          })}
        </div>
        <table className={`result ${done ? "show" : ""}`}>
          <thead>
            <tr><th>name</th><th>program</th><th>experience</th><th>available</th></tr>
          </thead>
          <tbody>
            <tr><td>{site.name}</td><td>MBA, IIT Delhi</td><td>5 yrs · TCS</td><td>04/2027 – 08/2027</td></tr>
          </tbody>
        </table>
        <div className={`result-meta ${done ? "show" : ""}`}>1 row returned · 0.01 s · validated, source-to-target ✓</div>
      </div>
    </div>
  );
}
