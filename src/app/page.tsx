import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SqlConsole from "@/components/SqlConsole";
import Stats from "@/components/Stats";
import Pipeline from "@/components/Pipeline";
import Timeline from "@/components/Timeline";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import { about, arts, hero, jobs, leadership, site, thesis } from "@/data/profile";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function Portrait() {
  return (
    <div className="portrait">
      {site.photo ? (
        <Image src={site.photo} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 860px) 260px, 340px" style={{ objectFit: "cover" }} priority />
      ) : (
        <>
          <svg className="pattern" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="1.2" fill="#fff" />
              </pattern>
            </defs>
            <rect width="100" height="125" fill="url(#dots)" />
          </svg>
          <div className="initials" aria-label={site.name}>{site.initials}</div>
        </>
      )}
    </div>
  );
}

function Mandala() {
  return (
    <svg className="mandala" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="100" cy="100" r="90" />
      <circle cx="100" cy="100" r="70" />
      <circle cx="100" cy="100" r="50" />
      <circle cx="100" cy="100" r="22" />
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cx="100" cy="40" rx="8" ry="22" transform={`rotate(${i * 22.5} 100 100)`} />
      ))}
    </svg>
  );
}

export default function Home() {
  const [tcs, tataSteel] = jobs;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "MBA Candidate",
    email: `mailto:${site.email}`,
    sameAs: [site.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Delhi" },
      { "@type": "CollegeOrUniversity", name: "National Institute of Technology Jamshedpur" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        {/* HERO */}
        <section className="hero" id="home">
          <div className="wrap">
            <div className="hero-grid">
              <Reveal>
                <div className="eyebrow">{site.headline}</div>
                <h1>Riddhi <span>Sarkar</span></h1>
                <p className="hero-lead">{hero.lead}</p>
                <div className="pill"><span className="pulse" />Open to a curricular internship · {site.availability}</div>
                <div className="cta-row">
                  <a className="btn btn-primary" href="#impact">See the work <Arrow /></a>
                  <a className="btn btn-ghost" href="#contact">Get in touch</a>
                  {site.cvUrl && <a className="btn btn-ghost" href={site.cvUrl} download>Download CV</a>}
                </div>
              </Reveal>
              <Reveal className="portrait-wrap">
                <div className="ring" />
                <Portrait />
                <div className="tag-float tag-a"><b>{hero.floatA.big}</b>{hero.floatA.small}</div>
                <div className="tag-float tag-b"><b>{hero.floatB.big}</b>{hero.floatB.small}</div>
              </Reveal>
            </div>
            <Reveal><SqlConsole /></Reveal>
            <Stats />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about">
          <div className="wrap about-grid">
            <Reveal className="about-text">
              <div className="eyebrow">About</div>
              <h2>{about.heading}</h2>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
            <Reveal style={{ display: "grid", gap: 18 }}>
              <div className="card">
                <h3>Looking for</h3>
                <p style={{ color: "var(--muted)", fontSize: ".95rem", marginBottom: 14 }}>
                  A curricular MBA internship, April to August 2027, in:
                </p>
                <div className="chips">
                  {about.seeking.map((s, i) => <span key={s} className={`chip ${i < 2 ? "hot" : ""}`}>{s}</span>)}
                </div>
              </div>
              <div className="card">
                <h3>Quick facts</h3>
                <ul className="facts">
                  {about.facts.map(([k, v]) => <li key={k}><span>{k}</span><span>{v}</span></li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* IMPACT */}
        <section id="impact" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Impact at TCS</div>
              <h2>How the data moves</h2>
              <p className="section-lead">
                A data migration is a pipeline with no room for error. Click any stage to see what Riddhi delivered at each step.
              </p>
            </Reveal>
            <Reveal><Pipeline /></Reveal>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Experience</div>
              <h2>Where she has worked</h2>
            </Reveal>
            <div className="exp-grid">
              <Reveal as="article" className="card">
                <div className="job-head"><h3>{tcs.role}</h3><span className="when">{tcs.when}</span></div>
                <div className="org">{tcs.org}</div>
                <ul className="bullets">{tcs.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <div className="awards">{tcs.awards?.map((a) => <div key={a} className="award">{a}</div>)}</div>
              </Reveal>
              <Reveal as="article" className="card" delay={80}>
                <div className="job-head"><h3>{tataSteel.role}</h3><span className="when">{tataSteel.when}</span></div>
                <div className="org">{tataSteel.org}</div>
                <ul className="bullets">{tataSteel.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <div style={{ marginTop: 26, paddingTop: 20, borderTop: "1px dashed var(--line)" }}>
                  <div className="eyebrow" style={{ color: "var(--teal)" }}>B.Tech thesis</div>
                  <p style={{ marginTop: 6, fontSize: ".95rem" }}>{thesis}</p>
                </div>
              </Reveal>
            </div>
            <Timeline />
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Skills</div>
              <h2>The toolkit, with receipts</h2>
              <p className="section-lead">Click a skill to see where it shows up in her work.</p>
            </Reveal>
            <Skills />
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="learning" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Continuous learning</div>
              <h2>Certifications &amp; courses</h2>
              <p className="section-lead">
                Building the business side ahead of the MBA, with courses from IESE, Copenhagen Business School, the University of Virginia and UC Irvine.
              </p>
            </Reveal>
            <Certifications />
          </div>
        </section>

        {/* BEYOND */}
        <section id="beyond" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <Reveal>
              <div className="eyebrow">Beyond work</div>
              <h2>Leadership on and off the stage</h2>
            </Reveal>
            <div className="beyond-grid">
              <Reveal as="article" className="card">
                <div className="eyebrow" style={{ color: "var(--gold)" }}>{leadership.primary.when}</div>
                <h3 style={{ marginTop: 8 }}>{leadership.primary.role}</h3>
                <p style={{ color: "var(--muted)" }}>{leadership.primary.blurb}</p>
                <div className="mini-stats">
                  {leadership.primary.stats.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
                </div>
                <p style={{ fontSize: ".85rem", color: "var(--muted)" }}>{leadership.primary.note}</p>
                <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px dashed var(--line)" }}>
                  <div className="eyebrow" style={{ color: "var(--gold)" }}>{leadership.secondary.when}</div>
                  <h3 style={{ margin: "8px 0 6px", fontSize: "1.1rem" }}>{leadership.secondary.role}</h3>
                  <p style={{ color: "var(--muted)", fontSize: ".95rem" }}>{leadership.secondary.blurb}</p>
                </div>
              </Reveal>
              <Reveal as="article" className="card arts-card" delay={80}>
                <Mandala />
                <div className="eyebrow">Arts</div>
                <h3 style={{ marginTop: 8 }}>Classical dance &amp; fine arts</h3>
                {arts.map(([b, s]) => (
                  <div key={b} className="art-item"><b>{b}</b><span>{s}</span></div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ paddingTop: 40 }}>
          <div className="wrap">
            <Reveal className="contact">
              <div className="eyebrow" style={{ color: "var(--gold)" }}>Contact</div>
              <h2>Let&apos;s talk about <em>April 2027.</em></h2>
              <p>Open to internships in strategy, product management, marketing, operations, business analytics and digital transformation.</p>
              <Contact />
            </Reveal>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {site.name} · New Delhi · <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
