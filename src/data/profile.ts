export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlight: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  details: string[];
}

export interface SkillProofLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: "backend" | "apple" | "systems" | "security";
  category: string;
  summary: string;
  items: string[];
  proofLinks: SkillProofLink[];
}

export interface HonorItem {
  title: string;
  issuer: string;
  year: string;
  detail: string;
}

export interface ProofStripItem {
  value: string;
  label: string;
  detail: string;
  highlight?: boolean;
}

export const PROFILE = {
  name: "Mohamed Morad",
  title: "Software Engineer",
  location: "Bali, Indonesia",
  availability: "Open to Relocation & Remote",
  availabilityNote:
    "Based in Bali, Indonesia (UII Informatics degree completes Aug 2027, Academy ends Dec 2026). Open to remote software engineering roles and international relocation.",
  email: "moe.morad@icloud.com",
  github: "https://github.com/mo7morad",
  githubHandle: "mo7morad",
  linkedin: "https://www.linkedin.com/in/momorad/",
  linkedinHandle: "in/momorad",
  academyJourneyUrl: "https://github.com/mo7morad/My_Apple-Developer-Academy_Journey",
  headline:
    "Backend-grounded engineer who ships the whole product, from PostgreSQL schemas and edge APIs to native Apple apps and applied AI.",
  subheadline:
    "Before shipping my first app, I spent 21 months deep in C++, data structures, SQL, and C#/.NET. Currently an Apple Developer Academy fellow in Bali, building systems that stay honest and predictable in production.",
  proofStrip: [
    {
      value: "App Store",
      label: "Trippé 2.0, shipped solo",
      detail: "Live iOS app + cloud API",
    },
    {
      value: "9.3% → 92.5%",
      label: "Prices backed by real sources",
      detail: "2,539 rows · 1,280+ backend tests",
    },
    {
      value: "6s → 1.3s",
      label: "Live vision speed in Sortla",
      detail: "81% faster after fixing crop size",
    },
    {
      value: "1,329",
      label: "Algorithm problems solved",
      detail: "21-month C++, SQL & .NET roadmap",
    },
  ] satisfies ProofStripItem[],
  skillGroups: [
    {
      id: "backend",
      category: "Backend, APIs & Data",
      summary: "Edge compute, relational modeling, and contract-tested services.",
      items: [
        "TypeScript",
        "Cloudflare Workers",
        "App Attest & WebCrypto",
        "PostgreSQL / Supabase",
        "C# / .NET",
        "ASP.NET Core",
        "SQL Server",
        "ADO.NET",
        "REST & SSE",
        "OpenAPI",
      ],
      proofLinks: [
        { label: "Trippé", href: "/work/trippe/" },
        { label: "DVLD", href: "/work/backend-foundations/" },
      ],
    },
    {
      id: "apple",
      category: "Apple Platforms & Native",
      summary: "Strict Swift 6 concurrency, local persistence, and tactile UX.",
      items: [
        "Swift 6.4",
        "SwiftUI",
        "SwiftData",
        "CloudKit",
        "Core ML",
        "Apple Vision",
        "Swift Testing",
        "iOS & iPadOS",
      ],
      proofLinks: [
        { label: "Trippé", href: "/work/trippe/" },
        { label: "Digitale", href: "/work/digitale/" },
      ],
    },
    {
      id: "systems",
      category: "Systems & Applied AI",
      summary: "Empirical evaluation harnesses, foundations, and infrastructure.",
      items: [
        "C++",
        "Python",
        "Apple Foundation Models",
        "Private Cloud Compute",
        "YOLOv8",
        "Claude Vision API",
        "Debian Linux",
        "NGINX & DNS",
      ],
      proofLinks: [
        { label: "Sortla", href: "/work/sortla/" },
        { label: "Engineering Lab", href: "/#lab" },
      ],
    },
    {
      id: "security",
      category: "Reliability & Security",
      summary: "Verification beyond happy-path unit tests.",
      items: [
        "Property-Based Testing",
        "Vitest",
        "Data Provenance",
        "Black-Box API Auditing",
        "BOLA & Auth Review",
        "Threat Modeling",
        "CI Guardrails",
        "Git & Linux SSH",
      ],
      proofLinks: [
        { label: "Security Audit", href: "/work/security-assessment/" },
        { label: "Digitale", href: "/work/digitale/" },
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: "Software Engineering & Applied AI Fellow",
      organization: "Apple Developer Academy @ BINUS",
      location: "Bali, Indonesia",
      period: "Mar 2026 – Dec 2026",
      highlight: "Selected 1 of 220 from 5,000+ applicants · First Egyptian participant in Bali cohort",
      bullets: [
        "Shipped production iOS/iPadOS and edge-AI systems across international cross-functional teams of engineers, designers, and researchers.",
        "Architected Trippé solo end-to-end (App Store), co-built the Sortla edge-AI waste-sorting kiosk, and hardened Digitale's SwiftData + CloudKit architecture.",
      ],
    },
    {
      role: "Team Leader · Gold Prize Winner",
      organization: "Passage to ASEAN (P2A) Hybrid Mobility Challenge",
      location: "Regional (Indonesia · Vietnam · Philippines)",
      period: "Mar 2025 – May 2025",
      highlight: "1st Place (Gold Prize) among 17 international university teams",
      bullets: [
        "Led an 8-member multinational team representing Indonesia, Vietnam, and the Philippines to design and pitch Silk Odyssey.",
        "Coordinated technical prototyping, cross-cultural research, and final presentation across 15 participating ASEAN institutions.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "B.Sc. in Informatics (Computer Science), International Program",
      institution: "Universitas Islam Indonesia (UII)",
      location: "Yogyakarta, Indonesia",
      period: "Aug 2023 – Aug 2027 (Expected)",
      gpa: "3.85 / 4.00",
      details: [
        "100% Fully Funded Overseas International Merit Scholarship (full tuition & living stipend).",
        "English-language curriculum covering systems programming, databases, algorithms, AI/NLP, and software engineering.",
      ],
    },
  ] satisfies EducationItem[],
  honors: [
    {
      title: "Gold Prize (1st Place) · Silk Odyssey",
      issuer: "Passage to ASEAN (P2A)",
      year: "2025",
      detail: "Led an 8-member cross-country team to 1st place out of 17 teams across 250 selected students.",
    },
    {
      title: "2nd Place · UII Informatics Expo (Web Development)",
      issuer: "Universitas Islam Indonesia",
      year: "2025",
      detail: "Recognized for technical execution in web engineering (following 2024 Informatics Expo Finalist).",
    },
    {
      title: "McKinsey Forward Fellow",
      issuer: "McKinsey & Company",
      year: "2026",
      detail: "Completed structured problem-solving, communication, and adaptability leadership curriculum.",
    },
    {
      title: "21-Month Self-Directed Engineering Roadmap",
      issuer: "Independent Study",
      year: "2024 – 2026",
      detail: "25 course certificates, 18 working software projects, and 1,329 algorithmic problems solved.",
    },
  ] satisfies HonorItem[],
};
