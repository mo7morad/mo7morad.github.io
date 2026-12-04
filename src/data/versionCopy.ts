import type { PortfolioVersion } from "@/components/preview/VersionProvider";

export interface VersionCopyConfig {
  heroRoleLabel: string;
  availabilityLabel: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCtaLabel: string;
  stackHeading: string;
  stackMeta: string;
  workEyebrow: string;
  workHeading: string;
  workIntro: string;
  foundationsEyebrow: string;
  foundationsHeading: string;
  foundationsSummary: string;
  foundationsPrimaryCta: string;
  labEyebrow: string;
  labHeading: string;
  experienceHeading: string;
  recognitionHeading: string;
  footerEyebrow: string;
  footerHeading: string;
}

export const VERSION_COPY: Record<PortfolioVersion, VersionCopyConfig> = {
  v1: {
    heroRoleLabel: "Software Engineer Intern · Apple Developer Academy",
    availabilityLabel: "Open to Backend & SWE roles · Remote or relocation",
    heroHeadline: "Backend-grounded software engineer intern at Apple Developer Academy.",
    heroSubheadline:
      "Selected 1 of 220 from 5,000+ applicants in Bali after 21 months of C++, SQL, and C#/.NET. I ship cloud edge APIs, native Apple apps, and applied AI built to stay predictable in production.",
    primaryCtaLabel: "Read Case Studies",
    stackHeading: "Core Stack",
    stackMeta: "3 layers · 15 tools",
    workEyebrow: "Selected Work",
    workHeading: "Systems shipped and verified in production",
    workIntro:
      "Three end-to-end builds spanning Cloudflare Workers and PostgreSQL provenance, SwiftData/CloudKit sync, and edge-AI latency engineering.",
    foundationsEyebrow: "Backend & Systems Foundations",
    foundationsHeading: "21 months of C++, SQL, and .NET before my first app",
    foundationsSummary:
      "Every exercise, data structure, and layered system lives in one sequential public repository—so my product work rests on memory, relational integrity, and clean boundaries.",
    foundationsPrimaryCta: "Explore Full Coding Roadmap",
    labEyebrow: "Engineering Lab",
    labHeading: "Diagnostics, prototypes, and self-hosted Linux",
    experienceHeading: "Where I've trained and led",
    recognitionHeading: "Scholarships, competitions & study",
    footerEyebrow: "Get in touch",
    footerHeading: "Looking for a backend-grounded engineer who ships end to end?",
  },
  v2: {
    heroRoleLabel: "Software Engineer Intern · Bali, Indonesia (UTC+8)",
    availabilityLabel: "Available for Backend & SWE roles · Remote or relocation",
    heroHeadline: "Backend-grounded engineer, interning at Apple Developer Academy.",
    heroSubheadline:
      "From SQL constraints and edge APIs to shipped iOS apps and Private Cloud Compute—built on 21 months of C++, data structures, and C#/.NET.",
    primaryCtaLabel: "Explore Case Studies",
    stackHeading: "Core Stack",
    stackMeta: "Production layers",
    workEyebrow: "01 · Selected Work",
    workHeading: "Production software with verifiable numbers",
    workIntro:
      "Every project is documented with its real failure modes, test harnesses, and measured before-and-after deltas.",
    foundationsEyebrow: "02 · Engineering Foundations",
    foundationsHeading: "21 months of systems discipline, committed in sequence",
    foundationsSummary:
      "Before touching SwiftUI or cloud workers, I completed 25+ backend courses, 1,329 algorithmic problems, and 18 layered projects—all inspectable on GitHub.",
    foundationsPrimaryCta: "Inspect Fundamentals/Coding",
    labEyebrow: "03 · Engineering Lab",
    labHeading: "Probes, team prototypes & bare-metal Linux",
    experienceHeading: "Training & leadership",
    recognitionHeading: "Merit & milestones",
    footerEyebrow: "Contact",
    footerHeading: "Hiring for Backend, Systems, or Apple Platform Engineering?",
  },
  v3: {
    heroRoleLabel: "Apple Developer Academy @ BINUS · Bali (UTC+8)",
    availabilityLabel: "Open to Backend & SWE internships / full-time",
    heroHeadline: "Apple Developer Academy intern—grounded in backend systems.",
    heroSubheadline:
      "Before building my first iOS screen, I spent 21 months mastering C++, data structures, SQL Server, and C#/.NET. Today I own the full vertical—from PostgreSQL invariants and edge workers to native Swift 6 apps.",
    primaryCtaLabel: "Inspect Case Studies",
    stackHeading: "Technical Specification",
    stackMeta: "15 production tools",
    workEyebrow: "Shipped Portfolio",
    workHeading: "Three systems, from database schema to user hand",
    workIntro:
      "Each write-up breaks down the data boundary, the failure mode I caught in production, and the test suite locking it down.",
    foundationsEyebrow: "The 21-Month Curriculum",
    foundationsHeading: "Why my backend fundamentals came before frameworks",
    foundationsSummary:
      "Instead of jumping straight into UI toolkits, I worked sequentially through 25+ courses, 1,329 problems, and 18 projects in C++, SQL, and .NET—all archived in order on GitHub.",
    foundationsPrimaryCta: "Browse Fundamentals/Coding",
    labEyebrow: "Workshop & Infrastructure",
    labHeading: "Small tools built to test real assumptions",
    experienceHeading: "Institutions & teams",
    recognitionHeading: "Selected honors",
    footerEyebrow: "Start a conversation",
    footerHeading: "Want an engineer who reads the database schema before writing UI?",
  },
  v4: {
    heroRoleLabel: "Software Engineer Intern · Apple Developer Academy",
    availabilityLabel: "Open to Backend & Full-Stack SWE · Remote or relocation",
    heroHeadline: "Backend-grounded intern at Apple Developer Academy, built to ship.",
    heroSubheadline:
      "I spent 21 months writing C++, custom data structures, SQL Server schemas, and C#/.NET before shipping production Cloudflare Workers, Swift 6 apps, and grounded AI systems in Bali.",
    primaryCtaLabel: "View Shipped Work",
    stackHeading: "Production Stack",
    stackMeta: "Verified across 3 case studies & 18 foundation builds",
    workEyebrow: "Production Builds",
    workHeading: "Shipped end to end, measured under load",
    workIntro:
      "One solo App Store release and two Apple Developer Academy systems—each built around strict schemas, sync safety, and latency budgets.",
    foundationsEyebrow: "Systems Foundation Log",
    foundationsHeading: "21 months of backend engineering—documented commit by commit",
    foundationsSummary:
      "Six sequential stages from C++ memory and data structures to T-SQL, async ADO.NET, and ASP.NET Core APIs. No skipped fundamentals.",
    foundationsPrimaryCta: "Open Coding Repository",
    labEyebrow: "Benchmarks & Tooling",
    labHeading: "Side harnesses, prototypes, and a Debian home server",
    experienceHeading: "Experience & academic base",
    recognitionHeading: "Awards & independent proof",
    footerEyebrow: "Work together",
    footerHeading: "Building backend APIs, data pipelines, or native Apple products?",
  },
  v5: {
    heroRoleLabel: "Apple Developer Academy @ BINUS · 1 of 220 in Bali",
    availabilityLabel: "Open to Backend & SWE roles · Remote or relocation",
    heroHeadline: "A backend-grounded engineer, currently interning at Apple Developer Academy.",
    heroSubheadline:
      "21 months of C++, SQL, and .NET fundamentals—now applied to edge APIs, reliable persistence, and native Apple apps in Bali (selected from 5,000+ applicants).",
    primaryCtaLabel: "See Selected Work",
    stackHeading: "Core Stack",
    stackMeta: "Daily production tools",
    workEyebrow: "Case Studies",
    workHeading: "How I design, verify, and ship software",
    workIntro:
      "Three projects showing how backend discipline translates directly into trustworthy user experiences across iOS, iPadOS, and edge AI.",
    foundationsEyebrow: "Backend Foundations",
    foundationsHeading: "Twenty-one months of fundamentals, open to inspect",
    foundationsSummary:
      "Before building apps at the Academy, I dedicated 21 months to C++, custom data structures, SQL Server, and C#/.NET—completing 25+ courses, 1,329 problems, and 18 projects.",
    foundationsPrimaryCta: "Explore Coding Roadmap",
    labEyebrow: "Engineering Lab",
    labHeading: "Experiments, diagnostics, and Linux infrastructure",
    experienceHeading: "Background & credentials",
    recognitionHeading: "Honors & study",
    footerEyebrow: "Reach out",
    footerHeading: "Looking for a dependable software engineer who owns the stack?",
  },
};
