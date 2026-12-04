export type ProjectSlug = "trippe" | "digitale" | "sortla";

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectSection {
  title: string;
  summary: string;
  bullets: string[];
  codeNote?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "github" | "video" | "site";
}

export interface TradeoffAndNext {
  tradeoff: string;
  doDifferently: string;
  next: string;
}

export interface CaseStudy {
  slug: ProjectSlug;
  index: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  period: string;
  role: string;
  team: string;
  tagline: string;
  summary: string;
  stack: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  problemHeadline: string;
  problem: string;
  architectureSummary: string;
  deepDives: ProjectSection[];
  tradeoffAndNext: TradeoffAndNext;
  links: ProjectLink[];
  cardVisual: {
    image: string;
    alt: string;
    aspect: "phone" | "square" | "landscape";
  };
}

export interface LabProject {
  id: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageAspect?: "landscape" | "phone" | "terminal" | "diagram";
  githubUrl?: string;
  secondaryLink?: {
    label: string;
    href: string;
    kind: "video" | "github" | "site";
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "trippe",
    index: "01",
    title: "Trippé",
    subtitle: "Personal Travel Advisor & Source-Verified Cost Engine",
    seoTitle: "Trippé: Personal Travel Advisor & Verified Cost Engine",
    seoDescription:
      "Solo-built iOS 2.0 travel discovery app and Cloudflare Worker backend that helps travelers decide where to go with 92.5% verbatim-quoted PostgreSQL pricing.",
    category: "Backend · Edge Compute · Shipped iOS 2.0",
    period: "2026 – Ongoing",
    role: "Solo Builder (Architecture, Backend, Pricing Engine & iOS)",
    team: "Solo",
    tagline:
      "Booking sites only help once you already know where to go. Trippé brings back the personal travel advisor: share your budget, group, and vibe, feel what a destination is really like, and see costs backed by real quotes instead of AI guesses.",
    summary:
      "Built solo from a zero-framework Cloudflare Worker and PostgreSQL pricing ledger to a shipped iOS 2.0 app. Trippé brings the experience of walking into a travel office onto your phone, while separating destination discovery from deterministic pricing verified by 1,280+ backend tests and 117 Swift suites.",
    stack: [
      "TypeScript",
      "Cloudflare Workers",
      "Supabase / PostgreSQL",
      "SwiftUI (iOS 26)",
      "Apple App Attest",
      "Private Cloud Compute",
      "SSE Streaming",
      "Vitest & Property Testing",
    ],
    metrics: [
      {
        value: "App Store",
        label: "Live iOS 2.0 release",
        note: "Free, no ads · 43 30-day active devices, 33% save rate",
      },
      {
        value: "9.3% → 92.5%",
        label: "Verbatim price quotes",
        note: "2,539 legacy rows audited -> rebuilt harvest (7.5% range midpoints)",
      },
      {
        value: "-51% tokens",
        label: "Upfront AI output",
        note: "3,220 → 1,588 median completion tokens (-25% median LLM time)",
      },
      {
        value: "Budget-independent",
        label: "Invariant unit pricing",
        note: "Budget filters trips, never alters city prices",
      },
    ],
    highlights: [
      "Audited 2,539 legacy price rows (only 9.3% contained a verbatim quote) and added PostgreSQL constraints lifting newly harvested rows to 92.5% verbatim quotes (7.5% range midpoints).",
      "Hardened a 3-tier edge gate with Apple App Attest sessions, Turnstile checks, and lazy backup-option copy cutting median completion tokens by 51% (3,220 to 1,588).",
      "Shipped Trippé 2.0: Daylight & Dusk surfaces, 43 clay signifiers, synchronized haptics and soundscapes, an Apple Private Cloud Compute Q&A concierge, and Siri AppIntents.",
    ],
    problemHeadline:
      "Booking apps assume you already picked a city. Travel offices used to help you decide.",
    problem:
      "Growing up, when my family wanted a vacation, my dad walked into a travel office and shared our budget, family size, timing, and what we loved. They used their experience to suggest places that genuinely fit us and helped us picture being there. Today's platforms like Booking.com only work after you have already made up your mind, while AI trip planners that try to advise you routinely invent airfare and hotel prices or echo your input budget back as the real cost.",
    architectureSummary:
      "Trippé recreates that personal travel advisor in a calm, immersive iOS app: share who is going, your vibe, timing, and budget, preview what the city feels like, and inspect a verified cost breakdown. Under the hood, it separates LLM destination matching from deterministic PostgreSQL pricing across 21 Cloudflare Worker routes, 31 migrations, Apple App Attest sessions, and Private Cloud Compute Q&A.",
    deepDives: [
      {
        title: "Verbatim Price Provenance (9.3% → 92.5%) & Invariant Math",
        summary:
          "Enforced database-level provenance so displayed figures trace to harvested quotes and never shift with a user's budget.",
        bullets: [
          "Audited 2,539 rows from the legacy harvest and found only 9.3% held a source quote containing the stored number (page titles and cookie banners satisfied NOT NULL). Added PostgreSQL check constraints rejecting empty quotes and unverified methods.",
          "Rebuilt extraction so 92.5% of newly harvested rows quote their stored amount verbatim, with the remaining 7.5% recorded as midpoints of quoted ranges. Missing categories are omitted rather than estimated.",
          "Swept $500–$20,000 budgets across 1,280+ Vitest checks to verify destination unit costs stay identical regardless of the traveler's budget.",
        ],
        codeNote:
          "Invariant: estimate(city, budgetA) === estimate(city, budgetB): budget filters what fits, never bends unit prices",
      },
      {
        title: "Edge Auth Boundary & 51% Leaner Upfront AI Calls",
        summary:
          "Protected paid inference routes without requiring user accounts while trimming upfront completion tokens for backup options.",
        bullets: [
          "Verified genuine iOS binaries with Apple App Attest to issue short 10-minute sessions alongside sha256(keyId) native rate limits, Turnstile browser sessions, and daily spend caps.",
          "Deferred full narrative cards for the two runner-up destinations until opened (POST /v1/recommendation/elaborate), cutting median upfront completion tokens 51% (3,220 → 1,588) and median LLM time 25% (31.1s → 23.4s) across 5 paired trips.",
        ],
      },
      {
        title: "Hybrid Private Intelligence & Immersive iOS 2.0 Craft",
        summary:
          "Matched each AI task to the right privacy boundary while building a tactile Daylight and Dusk SwiftUI experience.",
        bullets: [
          "Added 'Ask anything about <city>' via Apple Private Cloud Compute, answering follow-up questions strictly from grounded trip estimates with zero provider retention, while on-device Apple Foundation Models handle helper copy locally.",
          "Shipped Daylight (#F6F0E9) and Dusk (#17130F) color tokens, 43 clay signifiers, a 25-cue audio and haptic layer that respects the silent switch, Spotlight/Siri AppIntents, and automated WCAG contrast tests across 117 Swift suites.",
        ],
      },
    ],
    tradeoffAndNext: {
      tradeoff:
        "When budget-fit selection promotes a stub alternative inline (2 of 5 test trips), on-demand elaboration adds latency and resends the ~4.3k-token base prompt, raising total token spend on promoted sessions.",
      doDifferently:
        "Write a dedicated short prompt for /v1/recommendation/elaborate from day one instead of appending a rule to the main system prompt, and validate literal numeric quotes before running the first 2,539-row harvest.",
      next:
        "Ship the short elaboration prompt to production, publish a sanitized OpenAPI spec for trippy-proxy, and expand verified city coverage from demand logs.",
    },
    links: [
      {
        label: "View on App Store",
        href: "https://apps.apple.com/app/id6766072256",
        kind: "live",
      },
      {
        label: "Visit trippe.tech",
        href: "https://trippe.tech",
        kind: "site",
      },
    ],
    cardVisual: {
      image: "/images/trippe/result-hero-v2.webp",
      alt: "Trippé 2.0 iOS app warm cream destination recommendation and verified pricing breakdown screen",
      aspect: "phone",
    },
  },
  {
    slug: "digitale",
    index: "02",
    title: "Digitale",
    subtitle: "Guided Family Screen-Time Agreements for iPad",
    seoTitle: "Digitale: Family Screen-Time Agreements (Swift 6.4 & CloudKit)",
    seoDescription:
      "iPad-first family habit agreement app in Swift 6.4 with zero third-party SDKs, tested SwiftData v0-to-v1 migrations, CloudKit sync, and Core ML sealing.",
    category: "iPadOS / iOS · Persistence · Sync Hardening",
    period: "Oct – Nov 2026",
    role: "Agentic Workflow, Persistence, CloudKit Sync & Sealing Polish",
    team: "6-person team (Sunrise Challenge)",
    tagline:
      "Screen-time rules break down when parents dictate them one-sidedly. Digitale turns family digital habits into an interactive iPad story session where parents and kids discuss the why and co-seal a shared deal synced privately with CloudKit.",
    summary:
      "An iPad-first family app built in Swift 6.4 with zero third-party SDKs to help parents and children build screen-time deals together. I architected the 6-developer team's AGENTS.md agentic workflow and mechanical guardrails, and owned the SwiftData + CloudKit persistence layer alongside photo sealing and accessibility polish.",
    stack: [
      "Swift 6.4",
      "SwiftUI",
      "SwiftData",
      "CloudKit",
      "NSUbiquitousKeyValueStore",
      "Apple Vision & Core ML",
      "Swift Testing",
      "AGENTS.md & CI Hooks",
    ],
    metrics: [
      { value: "Swift 6.4", label: "Strict concurrency", note: "Default @MainActor isolation" },
      { value: "v0 → v1", label: "Verified migration", note: "Automated SwiftData store tests" },
      { value: "3 modes", label: "Deal sealing UX", note: "Vision + Core ML · Thumbs · Ink" },
      { value: "0", label: "Third-party SDKs", note: "Pure Apple frameworks" },
    ],
    highlights: [
      "Hardened CloudKit + iCloud KVS sync from launch with automatic local-only fallback when iCloud entitlements or network are absent.",
      "Proved via automated Swift Testing suites that unversioned local stores migrate cleanly to Schema v1 and failed saves leave zero partial state.",
      "Built the 6-developer team's AGENTS.md workflow (clean-code-guard, test-guard, ponytail -> digitale-review, PostToolUse scripts/check.sh hook, and xcode-27 CI) to enforce SOLID/YAGNI code, behavior-only tests, grounded iOS 27 APIs, and zero PII/signing leaks alongside Vision + FairFace Core ML photo sealing.",
    ],
    problemHeadline:
      "Screen-time limits spark daily arguments when kids never agree on the why.",
    problem:
      "Most parental-control tools lock screens down without creating conversation, leaving parents and children stuck in recurring friction. Digitale guides families through illustrated stories to talk through online habits and seal an agreement together. Underneath, offline-first family apps quietly break at storage boundaries: unversioned SwiftData stores crash on schema updates, transient iCloud drops wipe sync UI state, and personal Xcode signing overrides break a 6-person team's CI.",
    architectureSummary:
      "iPad landscape-first app with zero third-party dependencies. Families read bundled interactive stories and commit to their shared rules using on-device photo verification, simultaneous dual-thumb holds, or dual signature pads. Profiles and agreements live in SwiftData backed by private CloudKit sync, iCloud key-value settings, and automatic local-only fallback.",
    deepDives: [
      {
        title: "CloudKit Hardening & Atomic Persistence Tests",
        summary:
          "Kept local storage and private iCloud sync predictable across offline transitions and schema upgrades.",
        bullets: [
          "Tracked CloudKit sync state from launch while preserving downloaded records across temporary network failures and falling back to local-only storage when unentitled.",
          "Wrote deterministic Swift Testing migration and rollback suites proving unversioned stores upgrade cleanly to v1 and failed saves leave zero orphan records.",
        ],
      },
      {
        title: "On-Device Photo Sealing (Vision + Core ML) & Accessibility",
        summary:
          "Required verified two-person participation before committing a family agreement on screen.",
        bullets: [
          "Paired Apple Vision face detection (requiring exactly 2 faces) with a custom 6.7 KB Create ML / Core ML classifier trained on 8,000 FairFace crops over Apple's built-in scenePrint v2 extractor (0.8 confidence threshold, 100% on-device).",
          "Tuned simultaneous dual-thumb sealing, dual signature pads, VoiceOver labels, Dynamic Type scaling, and balanced story narration/SFX audio.",
        ],
      },
      {
        title: "Team-Wide Agentic Engineering Workflow & CI Guardrails",
        summary:
          "Turned AI-assisted shipping across 6 developers into small, reviewable commits by pairing a token-budgeted AGENTS.md rulebook with anti-slop review skills, real-time edit hooks, and xcode-27 CI.",
        bullets: [
          "Authored a token-budgeted AGENTS.md (loaded via CLAUDE.md) enforcing plan-before-coding (3+ files), ~200-line reviewable steps, mandatory iOS 27 SDK verification (.swiftinterface and Apple docs instead of model memory), and human approval before any mutating git command in .claude/settings.json.",
          "Vendored 6 hash-locked skills (.agents/skills/ + skills-lock.json): clean-code-guard (Clean Code, SOLID, DRY/KISS/YAGNI, zero swallowed errors, zero canned success returns, strict trust-boundary validation), test-guard (behavior-only assertions, boundary-only mocks, real models and real SwiftData stores, parameterized tests), and ponytail as the YAGNI tie-breaker alongside SwiftUI, Swift Concurrency, and Swift Testing skills (with the two review guards later distilled into a 33-line digitale-review skill).",
          "Wired scripts/check.sh into both a Claude Code PostToolUse hook (every Edit, Write, and Xcode MCP write) and GitHub Actions xcode-27 CI to mechanically reject raw SwiftUI styles, SwiftUI imports in ViewModels, missing #Preview blocks, vague names, children's PII logging, and hardcoded DEVELOPMENT_TEAM diffs in project.pbxproj.",
          "Standardized PR hand-offs (.github/pull_request_template.md) scaling checks from Swift Testing suites to RenderPreview inspection and iPad landscape / Dynamic Type simulator walkthroughs so an agent's claim never replaced verified evidence.",
        ],
        codeNote:
          "Plan (<=200 LOC) -> Edit / Xcode MCP write -> PostToolUse scripts/check.sh --hook -> clean-code-guard / test-guard (digitale-review) -> RenderPreview & Simulator -> xcode-27 CI",
      },
    ],
    tradeoffAndNext: {
      tradeoff:
        "Gating family-photo sealing at 0.8 confidence keeps false seals low (3.8% children, 5.5% adults across 10,954 unseen FairFace faces), but raises retake rates for Black, East Asian, and Southeast Asian adults (~25–27% unsure), a gap that persisted even after ethnic-group balancing.",
      doDifferently:
        "Benchmark the classifier on real two-person iPad front-camera selfies earlier rather than relying solely on single-face FairFace validation crops, and design a clear fallback path after repeated retakes.",
      next:
        "Measure on-device two-person latency and accuracy on iPad hardware and finalize FairFace dataset attribution ahead of TestFlight.",
    },
    links: [
      {
        label: "Visit Digitale Website",
        href: "https://digitaleapp.vercel.app",
        kind: "site",
      },
      {
        label: "Academy Showcase",
        href: "https://github.com/mo7morad/My_Apple-Developer-Academy_Journey/tree/main/AppleAcademy-Ch06-Digitale",
        kind: "github",
      },
    ],
    cardVisual: {
      image: "/images/digitale/story-scene.webp",
      alt: "Digitale interactive family story illustration used in guided digital-habit discussions",
      aspect: "landscape",
    },
  },
  {
    slug: "sortla",
    index: "03",
    title: "Sortla (ECOdyssey)",
    subtitle: "Smart Waste-Sorting Kiosk & Hybrid Vision Judge",
    seoTitle: "Sortla: Smart Waste-Sorting Kiosk & Hybrid Vision Judge",
    seoDescription:
      "Edge-AI recycling kiosk pairing Core ML YOLOv8 with a log-only Private Cloud Compute judge, 13-photo policy benchmark, and 448px crop latency fix.",
    category: "Applied AI · Systems Benchmarking · iPadOS",
    period: "2026",
    role: "Decision Engine, Cloud Judge & Benchmark Author",
    team: "5-person team (Apple Developer Academy)",
    tagline:
      "Standing in front of three bins in Bali, people constantly hesitate over local contamination rules. Sortla guides deposits in real time on an overhead iPad kiosk, pairing on-device vision with a log-only Private Cloud Compute judge built after benchmarking proved our local LLM failed policy accuracy.",
    summary:
      "Built in a 5-person Apple Developer Academy team to make Bali's Organic, Residual, and Recyclable rules obvious at the bin. I owned the multi-frame BeliefEngine, fail-closed AprilTag lid gating, the log-only Private Cloud Compute judge and dataset exporter, and the 13-photo evaluation benchmark.",
    stack: [
      "Swift",
      "SwiftUI",
      "YOLOv8",
      "Core ML",
      "Apple Vision",
      "Apple Foundation Models",
      "Private Cloud Compute",
      "Swift Testing",
    ],
    metrics: [
      {
        value: "6–8s → ~1.3s",
        label: "Diagnostic PCC round-trip",
        note: "~80% faster after matching live 448px crop",
      },
      {
        value: "5/13 vs 13/13",
        label: "Bali policy accuracy (n=13)",
        note: "On-device AFM (38.5%) vs. PCC Judge (100%)",
      },
      {
        value: "3-axis",
        label: "13-photo evaluation",
        note: "Object (61.5%) · Material (46.2%) · Policy (38.5%) vs. 13/13 PCC",
      },
      {
        value: "448px",
        label: "Shared crop pipeline",
        note: "Aligned diagnostic screen with live pipeline",
      },
    ],
    highlights: [
      "Owned the multi-frame BeliefEngine, fail-closed AprilTag lid gating, and log-only PCC second-opinion judge/exporter without adding latency to the live kiosk.",
      "Ran a 13-photo 3-axis evaluation showing on-device Apple Foundation Models scored 5/13 (38.5%) on local sorting policy vs. 13/13 (100%) on Private Cloud Compute.",
      "Found and fixed a 1,024px vs. 448px crop mismatch in the diagnostic screen (cutting PCC round-trip from 6–8s to ~1.3s) and gated an OS beta Mach trap behind an opt-in switch.",
    ],
    problemHeadline:
      "Three waste bins fail when local contamination rules leave people guessing.",
    problem:
      "In Bali, sorting waste into Organic, Residual, and Recyclable depends on contamination and material policy (such as food-soiled wrappers versus clean recyclables), not just naming an object. People hesitate at the kiosk, and when we benchmarked an on-device LLM honestly against real Bali waste photos, it misclassified boundary items (5/13 policy accuracy) while our diagnostic pipeline stalled near the 10-second timeout.",
    architectureSummary:
      "On-device Core ML YOLOv8 segmentation feeds a multi-frame BeliefEngine with fail-closed AprilTag lid gating so kiosk feedback stays instant. When a deposit is uncertain, a log-only Private Cloud Compute judge records auditable verdicts and unified 448px crops for retraining without ever blocking the user.",
    deepDives: [
      {
        title: "Two Distinct Evaluations: 13-Photo Model Check & Multi-Frame Replay",
        summary:
          "Measured both model policy accuracy and frame-smoothing trade-offs before shipping.",
        bullets: [
          "13-photo real-waste evaluation: scored on-device Apple Foundation Models at 61.5% object, 46.2% material, and 38.5% (5/13) Bali sorting policy, vs. 13/13 (100%) on Private Cloud Compute.",
          "Kept the PCC judge strictly log-only (never altering live kiosk speed) and enforced a strict rule forbidding fabricated fallback answers when PCC is unavailable or times out.",
          "Deterministic multi-frame replay harness: compared recency-weighted belief tracking against legacy lifetime confidence voting across flipping detections, including an intentional occlusion scenario where legacy wins.",
        ],
      },
      {
        title: "80% Faster Diagnostic Round-Trip: 1,024px vs. 448px Crops",
        summary:
          "Aligned the diagnostic screen's image preprocessing with the live kiosk pipeline.",
        bullets: [
          "Traced diagnostic PCC stalls (6–8s with timeouts near 10s) to the test screen sending 1,024px crops while the live pipeline used 448px.",
          "Unified both paths on shared 448px 8-bit sRGB JPEG encoding constants, dropping diagnostic PCC round-trips to ~1.3s.",
        ],
      },
      {
        title: "Isolating OS Beta Vision Attachment Crashes",
        summary:
          "Prevented uncatchable native traps inside early OS beta FoundationModels attachment APIs from crashing the kiosk.",
        bullets: [
          "Bisected text probes vs. image attachments, verified provisioning entitlements, and placed vision attachments behind an opt-in feature gate defaulting OFF so failures stay observable and recoverable.",
        ],
      },
    ],
    tradeoffAndNext: {
      tradeoff:
        "Recency-weighted belief tracking stops single-frame flickering on ambiguous waste, but deliberately loses to lifetime voting when an item is occluded for 3 seconds and misread on return.",
      doDifferently:
        "Share one preprocessing module between the live camera pipeline and every diagnostic screen from commit one so test tooling cannot drift to 1,024px crops while production uses 448px.",
      next:
        "Retrain the on-device YOLOv8 model on exported 448px crops + log-only PCC judge records, and expand the policy evaluation set well beyond the initial 13 photos.",
    },
    links: [
      {
        label: "Team Production Repo",
        href: "https://github.com/JavohirMX/waste-sort",
        kind: "github",
      },
      {
        label: "Visit Sortla Website",
        href: "https://sortla-org.github.io/Sortla-Website/",
        kind: "site",
      },
    ],
    cardVisual: {
      image: "/images/sortla/station.webp",
      alt: "Sortla smart waste-sorting wooden kiosk station with mounted iPad and three sorting bins",
      aspect: "square",
    },
  },
];

export interface FoundationStat {
  value: string;
  label: string;
}

export interface FoundationPhase {
  code: string;
  title: string;
  focus: string;
}

export const FOUNDATIONS_ROADMAP = {
  eyebrow: "Backend & Systems Foundations",
  title: "21 months of systems & SQL fundamentals before shipping my first app",
  period: "May 2024 – Feb 2026",
  summary:
    "Every stage lives in one sequential public repository—from pointers, memory, and hand-written data structures in C++ to SQL Server schemas, asynchronous ADO.NET, SOLID architecture, and REST APIs in C#/.NET.",
  codingRepoUrl:
    "https://github.com/mo7morad/BackEnd-Fundamentals-RoadMap/tree/main/Fundamentals/Coding",
  certificatesUrl:
    "https://github.com/mo7morad/BackEnd-Fundamentals-RoadMap/tree/main/Fundamentals/Certificates",
  stats: [
    { value: "21 Months", label: "Sequential study" },
    { value: "25+", label: "Structured courses" },
    { value: "1,329", label: "Algorithmic problems" },
    { value: "18", label: "Working projects" },
  ] satisfies FoundationStat[],
  phases: [
    {
      code: "01",
      title: "C++ Core & Algorithms",
      focus:
        "Pointers, memory, file I/O, matrices, custom clsDate/clsString libraries, and bitwise RBAC.",
    },
    {
      code: "02",
      title: "OOP & Systems Design",
      focus:
        "Encapsulation, polymorphism, templates, OOP Enterprise Banking, and Queue Line systems.",
    },
    {
      code: "03",
      title: "Custom Data Structures",
      focus:
        "Hand-written linked lists, dynamic arrays, stacks, queues, hash maps, trees, graphs, and heaps.",
    },
    {
      code: "04",
      title: "C# / .NET & Async",
      focus:
        "Events, delegates, lambdas, LINQ, reflection, cryptography, and async/await concurrency.",
    },
    {
      code: "05",
      title: "SQL Server & Data Layer",
      focus:
        "5 relational ERDs, T-SQL stored procedures, async parameterized ADO.NET, and 3-tier isolation.",
    },
    {
      code: "06",
      title: "APIs, SOLID & Security",
      focus:
        "ASP.NET Core REST APIs (CRUD + DTOs), SOLID principles, API security, and unit testing—capped by DVLD.",
    },
  ] satisfies FoundationPhase[],
  capstone: {
    badge: "Capstone #18 of 18 · DVLD",
    title: "DVLD · 3-Tier C#/.NET & SQL Server Licensing System",
    summary:
      "45-view desktop licensing system proving strict Presentation / Business / Data-Access isolation: 92 asynchronous parameterized ADO.NET query sites, 222 bound parameters, and zero raw SQL in UI or business logic.",
    stack: ["C# / .NET", "SQL Server", "Async ADO.NET", "3-Tier Isolation"],
    walkthroughUrl: "https://www.youtube.com/watch?v=h2-xbE6Wk3k",
  },
};

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "numo",
    title: "Numo · Multimodal Nutrition Tracker",
    category: "Applied AI · SwiftUI",
    period: "2026",
    summary:
      "Manual calorie logging takes too long, yet single-photo AI estimates break on hidden cooking oils and portion depth. In a 6-person Apple Developer Academy team, Numo pairs Claude Vision typed macro decoding with instant manual correction so users never stay stuck with bad estimates.",
    details: [
      "Explored failure modes of single-photo macro estimation where portion depth, hidden cooking oils, and plate geometry break accuracy.",
      "Designed fast manual correction UX alongside AI guesses so users never stay stuck with bad estimates.",
    ],
    stack: ["SwiftUI", "Claude Vision API", "Typed Decoding", "Modular Architecture"],
    image: "/images/lab/numo-flow.webp",
    imageAlt: "Numo SwiftUI app flow showing meal capture, macro breakdown, and user correction screens",
    imageAspect: "landscape",
    githubUrl: "https://github.com/mo7morad/Ch03---Gym-Nutrition",
  },
  {
    id: "pcc-tester",
    title: "PCC Tester · AFM & Private Cloud Compute Probe",
    category: "Developer Tooling · Python CLI & iOS",
    period: "2026",
    summary:
      "Debugging Apple Foundation Models and Private Cloud Compute inside a full kiosk app slowed every experiment down. I built a dual Python CLI and SwiftUI probe to isolate model capabilities, timeouts, and context limits directly.",
    details: [
      "Supports pcc check, pcc compare, and pcc context-probe alongside a SwiftPM executable and iOS device test runner.",
      "Used directly to isolate crop-size latency bottlenecks and OS beta vision attachment behavior during Sortla development.",
    ],
    stack: ["Python CLI", "SwiftUI", "SwiftPM", "Private Cloud Compute", "AFM"],
    image: "/images/lab/pcc-tester.webp",
    imageAlt: "PCC Tester iOS diagnostic application interface running live model probes",
    imageAspect: "phone",
  },
  {
    id: "linux-homelab",
    title: "Headless Debian Homelab",
    category: "Systems & Self-Hosting",
    period: "Ongoing",
    summary:
      "Cloud sandboxes hide real networking and uptime discipline until you rely on your own services daily. I repurposed an old closed-lid laptop into a headless Debian server over SSH for local DNS, photo backups, and workflow automation.",
    details: [
      "Runs NGINX reverse proxying, Pi-hole network-wide DNS filtering, Immich self-hosted photo backup, and n8n workflow automations.",
      "Provides hands-on Linux networking, systemd service debugging, and real uptime discipline outside cloud sandboxes.",
    ],
    stack: ["Debian Linux", "NGINX", "Pi-hole DNS", "Immich", "n8n", "SSH"],
    imageAspect: "terminal",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export function getAdjacentCaseStudies(slug: ProjectSlug): {
  prev: CaseStudy;
  next: CaseStudy;
} {
  const idx = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const prev = CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
  return { prev, next };
}
