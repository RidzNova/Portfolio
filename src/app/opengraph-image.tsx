import { ImageResponse } from "next/og";
import { site, stats } from "@/data/profile";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview image, generated from the profile data. */
export default function OpengraphImage() {
  const picks = [stats[0], stats[2], stats[3], stats[5]];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          background: "#f7f2ea", padding: "64px 72px", fontFamily: "serif", color: "#1d1b2b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, background: "#c4472f", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontFamily: "monospace" }}>
            {site.initials}
          </div>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#c4472f", fontFamily: "monospace" }}>{site.headline.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: "#625c6e", marginTop: 20, fontFamily: "sans-serif" }}>
            {`Data migration & ETL · 5 years at TCS · Open to an internship, ${site.availability}`}
          </div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {picks.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", background: "#fffaf3", border: "2px solid #e2d7c5", borderRadius: 20, padding: "18px 24px", flex: 1 }}>
              <div style={{ fontSize: 48, fontWeight: 700, color: "#c4472f" }}>{`${s.value}${s.suffix}`}</div>
              <div style={{ fontSize: 20, color: "#625c6e", fontFamily: "sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
