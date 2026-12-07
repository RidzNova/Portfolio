/**
 * All site content lives here. Edit this file to update the portfolio;
 * the components only read from it.
 */

export type Stat = { value: number; suffix: string; label: string };
export type PipelineStage = { code: string; name: string; metric: string; title: string; text: string };
export type TimelineType = "work" | "education" | "leadership" | "next";
export type TimelineEntry = { type: TimelineType; when: string; title: string; sub: string; more: string[] };
export type Skill = { name: string; level?: string; evidence: string };
export type SkillGroup = { category: string; items: Skill[] };
export type Language = { name: string; level: string; score: number }; // score out of 6
export type CertTag = "business" | "data" | "quality";
export type Certification = { name: string; org: string; year: number; tag: CertTag; featured?: boolean };
export type Job = { role: string; org: string; when: string; bullets: string[]; awards?: string[] };

export const site = {
  name: "Riddhi Sarkar",
  initials: "RS",
  headline: "MBA Candidate · IIT Delhi",
  title: "Riddhi Sarkar · MBA Candidate, IIT Delhi",
  description:
    "MBA candidate at IIT Delhi with 5 years in data migration and ETL for insurers in the UK and Germany. Open to a curricular internship, April to August 2027.",
  /** Put a portrait in /public and set its path here, e.g. "/riddhi.jpg". Empty shows initials. */
  photo: "",
  /** Put the CV PDF in /public and set its path here, e.g. "/Riddhi_Sarkar_CV.pdf". Empty hides the button. */
  cvUrl: "",
  email: "riddhizxsarkar0410@gmail.com",
  linkedin: "https://www.linkedin.com/in/riddhi-sarkar-61b964189",
  location: "New Delhi, India",
  availability: "Apr–Aug 2027",
};

export const hero = {
  lead:
    "Five years at Tata Consultancy Services moving business-critical insurance data for clients in the UK and Germany. Now at IIT Delhi, adding strategy, product and operations to a foundation in SQL, ETL and Lean Six Sigma.",
  floatA: { big: "5 yrs", small: "Data migration & ETL" },
  floatB: { big: "UK · DE", small: "Insurance clients" },
};

export const stats: Stat[] = [
  { value: 5, suffix: "", label: "Years at Tata Consultancy Services" },
  { value: 4, suffix: "+", label: "Global insurers, UK & Germany" },
  { value: 600, suffix: "+", label: "ETL jobs built & maintained" },
  { value: 10, suffix: "M+", label: "Records processed & validated" },
  { value: 800, suffix: "+", label: "SQL queries for data integrity" },
  { value: 33, suffix: "%", label: "Faster delivery on a major migration" },
];

export const about = {
  heading: "Engineer by training, data specialist by trade, business leader in the making.",
  paragraphs: [
    "Riddhi is an MBA candidate at the Department of Management Studies, IIT Delhi, with five years at Tata Consultancy Services delivering large-scale data migrations for insurers in the UK and Germany.",
    "Her strengths are SQL, ETL in Talend and rigorous data validation, backed by a Lean Six Sigma Green Belt and a B.Tech in Metallurgical and Materials Engineering from NIT Jamshedpur. Outside work she is a trained Bharatanatyam dancer with diplomas earned with distinction.",
  ],
  seeking: ["Strategy", "Product Management", "Marketing", "Operations", "Business Analytics", "Digital Transformation"],
  facts: [
    ["Based in", "New Delhi, India"],
    ["Nationality", "Indian"],
    ["Internship visa", "To be applied for upon offer"],
    ["Languages", "Bengali, Hindi, English (C1), German (A1)"],
  ] as [string, string][],
};

export const pipeline: PipelineStage[] = [
  {
    code: "SRC", name: "Scope", metric: "4+", title: "Global insurers, two markets",
    text: "Delivered end-to-end data migration projects for 4+ global insurers in the UK and Germany, and evaluated Talend and Oracle in 2 ETL proofs of concept against business and technical requirements.",
  },
  {
    code: "ETL", name: "Transform", metric: "600+", title: "ETL jobs in Talend and SQL",
    text: "Built and maintained 600+ ETL jobs powering business-critical insurance workflows.",
  },
  {
    code: "QA", name: "Validate", metric: "10M+", title: "Records validated",
    text: "Processed and validated 10+ million records and wrote 800+ SQL queries to secure source-to-target data integrity.",
  },
  {
    code: "MON", name: "Track", metric: "600+", title: "Workflows with full traceability",
    text: "Tracked 600+ workflows in Excel-based monitoring, and advised 4+ implementation teams on complex migration issues.",
  },
  {
    code: "GO", name: "Deliver", metric: "−33%", title: "Delivery time on a major migration",
    text: "Shortened delivery of a major data migration from 3 months to 2. Recognised with an On-the-Spot Award for project delivery.",
  },
];

export const jobs: Job[] = [
  {
    role: "System Engineer",
    org: "Tata Consultancy Services Ltd. · Kolkata, India",
    when: "06/2021 – 07/2026",
    bullets: [
      "Delivered end-to-end data migration projects for 4+ global insurers in the UK and Germany",
      "Built and maintained 600+ ETL jobs in Talend and SQL for business-critical insurance workflows",
      "Processed and validated 10+ million records; wrote 800+ SQL queries to secure source-to-target data integrity",
      "Shortened delivery of a major migration by 33% (from 3 to 2 months)",
      "Evaluated Talend and Oracle in 2 ETL proofs of concept against business and technical requirements",
      "Tracked 600+ workflows in Excel-based monitoring with full traceability",
      "Advised 4+ implementation teams on complex migration issues",
    ],
    awards: ["🏅 On-the-Spot Award · project delivery", "🏆 “Contextual Master” · functional expertise"],
  },
  {
    role: "Vocational Trainee, R&D",
    org: "Tata Steel Ltd. · Jamshedpur, India",
    when: "2020 · 6 weeks",
    bullets: [
      "Analysed the effect of 4 fluxing additives on iron ore pellet quality",
      "Examined how firing temperature and moisture content affect pellet quality parameters",
    ],
  },
];

export const thesis =
  "Laser brazing of aluminium alloy to steel for defect-free, high-strength automotive joints.";

export const timeline: TimelineEntry[] = [
  {
    type: "next", when: "04 – 08/2027", title: "Curricular MBA internship", sub: "Open · strategy, product, operations, analytics",
    more: [
      "Seeking a role in strategy, product management, marketing, operations, business analytics or digital transformation.",
      "Internship visa to be applied for upon offer.",
    ],
  },
  {
    type: "education", when: "2026 – 2028", title: "Master of Business Administration", sub: "Department of Management Studies, IIT Delhi",
    more: ["Expected 2028.", "Areas of interest: Strategy, Product Management, Operations, Business Analytics."],
  },
  {
    type: "work", when: "2021 – 2026", title: "System Engineer", sub: "Tata Consultancy Services, Kolkata",
    more: ["Data migration and ETL for insurers in the UK and Germany.", "On-the-Spot Award and “Contextual Master” award."],
  },
  {
    type: "leadership", when: "2020 – 2021", title: "Joint Secretary, F.A.C.E.S.", sub: "Cultural society, NIT Jamshedpur",
    more: ["Led a 150-member student team; ran 25+ cultural events for 2,000+ attendees.", "Managed a budget of INR 100,000+."],
  },
  {
    type: "work", when: "2020", title: "Vocational Trainee, R&D", sub: "Tata Steel Ltd., Jamshedpur",
    more: ["6-week research training on iron ore pellet quality."],
  },
  {
    type: "leadership", when: "2019 – 2020", title: "Event Joint Coordinator", sub: "NIT Jamshedpur",
    more: ["Planned annual cultural events for 150+ participants."],
  },
  {
    type: "education", when: "2017 – 2021", title: "B.Tech, Metallurgical & Materials Eng.", sub: "NIT Jamshedpur",
    more: ["CGPA 7.13/10.", "Thesis: laser brazing of aluminium alloy to steel for automotive joints."],
  },
  {
    type: "education", when: "2017", title: "Higher Secondary Certificate (Class XII)", sub: "J.H. Tarapore School, Jamshedpur",
    more: ["Completed school education in Jamshedpur."],
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Data & ETL",
    items: [
      { name: "SQL", level: "Advanced", evidence: "800+ SQL queries written to secure source-to-target data integrity, and 600+ ETL jobs built in Talend and SQL at TCS." },
      { name: "Talend", level: "Advanced", evidence: "Built and maintained 600+ ETL jobs, and evaluated Talend in 2 ETL proofs of concept." },
      { name: "Oracle", evidence: "Evaluated alongside Talend in 2 ETL proofs of concept against business and technical requirements." },
      { name: "Data validation & reconciliation", evidence: "Processed and validated 10+ million records across insurance migrations." },
      { name: "Data migration", evidence: "End-to-end migrations for 4+ global insurers in the UK and Germany." },
    ],
  },
  {
    category: "Analytics & BI",
    items: [
      { name: "Power BI", evidence: "Power BI Essential Training, LinkedIn Learning (2025)." },
      { name: "Excel", evidence: "Ran Excel-based monitoring of 600+ workflows with full traceability." },
      { name: "Python", level: "Foundational", evidence: "Complete Python Developer, Udemy (2026)." },
      { name: "Marketing & HR analytics", evidence: "Marketing Analytics (University of Virginia) and Human Resources Analytics (UC Irvine), both 2026." },
    ],
  },
  {
    category: "Business & Methods",
    items: [
      { name: "Lean Six Sigma", level: "Green Belt", evidence: "Lean Six Sigma Green Belt, KPMG (2026)." },
      { name: "Process improvement", evidence: "Shortened delivery of a major data migration by 33%, from 3 months to 2." },
      { name: "Requirements analysis", evidence: "Evaluated ETL tools against business and technical requirements in 2 proofs of concept." },
      { name: "Project planning", evidence: "Project Planning and Management (University of Virginia), plus planning annual cultural events for 150+ participants." },
      { name: "Team coordination", evidence: "Advised 4+ implementation teams at TCS and led a 150-member student team at NIT Jamshedpur." },
      { name: "Budget management", evidence: "Managed a budget of INR 100,000+ as Joint Secretary of F.A.C.E.S." },
    ],
  },
];

export const languages: Language[] = [
  { name: "Bengali", level: "Native", score: 6 },
  { name: "Hindi", level: "Fluent", score: 5 },
  { name: "English", level: "C1 · business", score: 5 },
  { name: "German", level: "A1", score: 1 },
];

export const certifications: Certification[] = [
  { name: "Lean Six Sigma Green Belt", org: "KPMG", year: 2026, tag: "quality", featured: true },
  { name: "Corporate Finance Essentials", org: "IESE Business School", year: 2026, tag: "business" },
  { name: "Operations Management", org: "IESE Business School", year: 2026, tag: "business" },
  { name: "Strategic Management", org: "Copenhagen Business School", year: 2026, tag: "business" },
  { name: "Fundamentals of Project Planning and Management", org: "University of Virginia", year: 2026, tag: "quality" },
  { name: "Marketing Analytics", org: "University of Virginia", year: 2026, tag: "data" },
  { name: "Human Resources Analytics", org: "UC Irvine", year: 2026, tag: "data" },
  { name: "Complete Python Developer", org: "Udemy", year: 2026, tag: "data" },
  { name: "Power BI Essential Training", org: "LinkedIn Learning", year: 2025, tag: "data" },
];

export const leadership = {
  primary: {
    when: "2020 – 2021 · NIT Jamshedpur",
    role: "Joint Secretary, F.A.C.E.S.",
    blurb: "Ran the institute's cultural society end to end.",
    stats: [
      ["150", "member team led"],
      ["25+", "events run"],
      ["2,000+", "attendees"],
      ["₹1L+", "budget managed"],
    ] as [string, string][],
    note: "Budget of INR 100,000+ (approx. EUR 1,000).",
  },
  secondary: {
    when: "2019 – 2020",
    role: "Event Joint Coordinator",
    blurb: "Planned annual cultural events for 150+ participants, covering logistics, scheduling, volunteers and judges.",
  },
};

export const arts: [string, string][] = [
  ["Bharatanatyam · Sangeet Bivakar", "2013, with distinction"],
  ["Bharatanatyam · Senior Diploma", "2012, with distinction"],
  ["Fine arts · 7th-year diploma", "Bhatkhande Sangeet Samiti, 2018, with distinction"],
  ["7 podium finishes", "NIT Jamshedpur cultural festivals"],
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "learning", label: "Learning" },
  { id: "beyond", label: "Beyond work" },
  { id: "contact", label: "Contact" },
];
