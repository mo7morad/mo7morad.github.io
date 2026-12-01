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
  href?: string;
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
  timezone: "UTC+8",
  languages: "Arabic (Native) · English (Fluent)",
  availability: "Backend & Full-Product Roles · Remote (UTC+8) or Relocation",
  availabilityNote:
    "Based in Bali, Indonesia (UTC+8) · Native Arabic & Fluent English. Seeking backend or full-product software engineering internships or junior full-time roles starting Dec 2026 (remote or international relocation; B.Sc. Informatics completes Aug 2027).",
  email: "moe.morad@icloud.com",
  github: "https://github.com/mo7morad",
  githubHandle: "mo7morad",
  linkedin: "https://www.linkedin.com/in/momorad/",
  linkedinHandle: "in/momorad",
  academyJourneyUrl: "https://github.com/mo7morad/My_Apple-Developer-Academy_Journey",
  certificatesUrl:
    "https://github.com/mo7morad/BackEnd-Fundamentals-RoadMap/tree/main/Fundamentals/Certificates",
  headline:
    "Backend-grounded engineer who ships the whole product, from SQL schemas and edge APIs to native Apple apps and applied AI.",
  subheadline:
    "Before shipping my first app, I spent 21 months deep in C++, data structures, SQL, and C#/.NET. Currently an Apple Developer Academy @ BINUS learner in Bali, building systems that stay honest and predictable in production.",
  proofStrip: [
    {
      value: "App Store",
      label: "Trippé 2.0, shipped solo",
      detail: "Live iOS app + cloud edge API",
    },
    {
      value: "21 routes · 31 migrations",
      label: "Trippé edge backend",
      detail: "Cloudflare Workers · Supabase PostgreSQL",
    },
    {
      value: "9.3% → 92.5%",
      label: "Verbatim price quotes",
      detail: "2,539 legacy rows audited · 1,280+ backend tests",
    },
    {
      value: "6–8s → ~1.3s",
      label: "Diagnostic PCC round-trip",
      detail: "Sortla · ~80% faster after matching 448px crop",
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
        { label: "DVLD (Lab)", href: "/#lab" },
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
      summary: "Verification, data provenance, and boundary enforcement.",
      items: [
        "App Attest & Turnstile",
        "PostgreSQL RLS",
        "Rate Limiting & Auth",
        "CI Guardrails",
        "Property-Based Testing",
        "Vitest",
        "Data Provenance",
        "Git & Linux SSH",
      ],
      proofLinks: [
        { label: "Trippé", href: "/work/trippe/" },
        { label: "Digitale", href: "/work/digitale/" },
      ],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      role: "Learner (Cohort 2026)",
      organization: "Apple Developer Academy @ BINUS",
      location: "Bali, Indonesia",
      period: "Mar 2026 – Dec 2026",
      highlight: "Selected 1 of 220 from 5,000+ applicants · First Egyptian participant in Bali cohort",
      bullets: [
        "Built and shipped iOS/iPadOS and edge-AI products in international teams of engineers, designers, and researchers.",
        "Architected Trippé solo end-to-end (App Store), owned Sortla's decision engine and PCC judge/benchmarks, and hardened Digitale's SwiftData + CloudKit sync.",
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
      title: "McKinsey Forward Program",
      issuer: "McKinsey & Company",
      year: "2026",
      detail: "Completed structured problem-solving, communication, and adaptability leadership curriculum.",
    },
    {
      title: "21-Month Self-Directed Engineering Roadmap",
      issuer: "Independent Study",
      year: "2024 – 2026",
      detail: "25 course certificates, 18 working software projects, and 1,329 algorithmic problems solved.",
      href: "https://github.com/mo7morad/BackEnd-Fundamentals-RoadMap/tree/main/Fundamentals/Certificates",
    },
  ] satisfies HonorItem[],
};
