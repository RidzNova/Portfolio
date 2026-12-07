"use client";

import { useRef, useState } from "react";
import { site } from "@/data/profile";

export default function Contact() {
  const [toast, setToast] = useState("");
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (msg: string) => {
    setToast(msg);
    if (t.current) clearTimeout(t.current);
    t.current = setTimeout(() => setToast(""), 2200);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      show("Email copied ✓");
    } catch {
      show(site.email);
    }
  };

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Internship opportunity")}`;

  return (
    <>
      <div className="cta-row">
        <button className="btn btn-primary" onClick={copy}>Copy email</button>
        <a className="btn btn-ghost" href={mailto}>Send an email</a>
        <a className="btn btn-ghost" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
      <div className="email-line">{site.email}</div>
      <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}</div>
    </>
  );
}
