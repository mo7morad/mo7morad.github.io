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
    subtitle: "Source-Verified Travel Engine & 'The Window' iOS 2.0",
    seoTitle: "Trippé: Source-Verified Travel Pricing",
    seoDescription:
      "Solo-built iOS 2.0 travel app and Cloudflare Worker backend with 92.5% verbatim price quotes across PostgreSQL, App Attest, and Private Cloud Compute.",
    category: "Backend · Edge Compute · Shipped iOS 2.0",
    period: "2026 – Ongoing",
    role: "Solo Builder (Architecture, Backend, Pricing Engine & iOS)",
    team: "Solo",
    tagline:
      "A shipped App Store travel app (v2.0) whose backend refuses to invent a price: every figure ties to a 92.5% verbatim-quoted PostgreSQL ledger.",
    summary:
      "Built solo from a zero-framework Cloudflare Worker (trippy-proxy, 21 endpoints) and 31 Supabase PostgreSQL migrations to 'The Window' v2.0 SwiftUI iOS client. Instead of letting an LLM guess trip budgets, Trippé isolates destination matching from deterministic pricing verified by 1,280+ Vitest checks and 117 Swift test suites.",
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
        note: "Free, no ads · 43 30-day active devices, 33% save rate (Aug 2026 baseline)",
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
      "Shipped Trippé 2.0 ('The Window'): Daylight & Dusk surfaces, 43 clay signifiers, synchronized haptics and soundscapes, an Apple Private Cloud Compute Q&A concierge, and Siri AppIntents.",
    ],
    problem:
      "LLM-driven trip planners routinely invent airfare and hotel prices, or echo a traveler's input budget back as the true cost of visiting a city. Traditional booking apps bury discovery under cluttered overlays and urgency badges.",
    architectureSummary:
      "Trippé separates LLM destination discovery from deterministic pricing. The iOS 26 SwiftUI app streams SSE progress from a zero-framework Cloudflare Worker across 21 routes, backed by 31 PostgreSQL migrations, Apple App Attest session verification, on-device Foundation Models helpers, and Private Cloud Compute Q&A.",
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
        title: "Hybrid Private Intelligence & 'The Window' 2.0 Craft",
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
    subtitle: "Family Digital-Habit Deal App (Swift 6.4 & CloudKit)",
    seoTitle: "Digitale: Swift 6.4 Family Sync App",
    seoDescription:
      "iPad-first family habit agreement app in Swift 6.4 with zero third-party SDKs, tested SwiftData v0-to-v1 migrations, CloudKit sync, and Core ML sealing.",
    category: "iPadOS / iOS · Persistence · Sync Hardening",
    period: "Oct – Nov 2026",
    role: "Persistence, CloudKit Sync, CI Guardrails & Sealing Polish",
    team: "6-person team (Sunrise Challenge)",
    tagline:
      "An iPad-first family app guiding parents and children from illustrated stories to sealed habit agreements synced privately via CloudKit.",
    summary:
      "Built in Swift 6.4 with zero third-party packages. Owned persistence and sync reliability: hardening CloudKit + iCloud key-value sync from launch, proving v0-to-v1 SwiftData migrations, enforcing CI signing guardrails, and polishing on-device photo sealing and VoiceOver.",
    stack: [
      "Swift 6.4",
      "SwiftUI",
      "SwiftData",
      "CloudKit",
      "NSUbiquitousKeyValueStore",
      "Apple Vision & Core ML",
      "Swift Testing",
      "GitHub Actions",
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
      "Built CI guardrails stripping personal signing overrides while pairing Vision face detection with a 6.7 KB FairFace Core ML classifier for photo sealing.",
    ],
    problem:
      "Offline-first family apps fail at storage boundaries: unversioned SwiftData stores crash when schemas evolve, transient iCloud drops clear download UI state, and shared Xcode signing settings break team CI.",
    architectureSummary:
      "iPad landscape-first app with zero external dependencies. Child profiles and deals live in SwiftData backed by a private family CloudKit container, onboarding state syncs via NSUbiquitousKeyValueStore, and all sealing runs locally on device.",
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
        title: "Multi-Developer CI & Xcode Project Hygiene",
        summary:
          "Stopped personal Xcode signing profiles from breaking a 6-contributor repository.",
        bullets: [
          "Removed hardcoded DEVELOPMENT_TEAM values from project.pbxproj, added local xcconfig overrides, and enforced automated pre-merge CI checks rejecting accidental signing diffs.",
        ],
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
    ],
    cardVisual: {
      image: "/images/digitale/story-scene.png",
      alt: "Digitale interactive family story illustration used in guided digital-habit discussions",
      aspect: "landscape",
    },
  },
  {
    slug: "sortla",
    index: "03",
    title: "Sortla (ECOdyssey)",
    subtitle: "Edge-AI Waste-Sorting Kiosk & Hybrid Cloud Judge",
    seoTitle: "Sortla: Edge-AI Waste-Sorting Kiosk",
    seoDescription:
      "Edge-AI recycling kiosk pairing Core ML YOLOv8 with a log-only Private Cloud Compute judge, 13-photo policy benchmark, and 448px crop latency fix.",
    category: "Applied AI · Systems Benchmarking · iPadOS",
    period: "2026",
    role: "Decision Engine, Cloud Judge & Benchmark Author",
    team: "5-person team (Apple Developer Academy)",
    tagline:
      "A smart recycling kiosk where measuring our on-device LLM honestly proved it couldn't handle local sorting rules, leading to a log-only cloud judge.",
    summary:
      "Built for Bali waste categories (Organic, Residual, Recyclable). I wrote the multi-frame belief engine, fail-closed AprilTag lid gating, the log-only Private Cloud Compute (PCC) judge and dataset exporter, and the 13-photo evaluation benchmark; teammates owned YOLOv8 dataset training and kiosk hardware/UI.",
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
    problem:
      "Bali sorting rules depend on local contamination and material policy (e.g., soiled wrappers vs. clean recyclables), not just object names. Unchecked on-device LLM reasoning misclassified boundary items, and the diagnostic screen stalled near the 10-second timeout.",
    architectureSummary:
      "On-device Core ML YOLOv8 segmentation feeds a multi-frame BeliefEngine. When deposits are uncertain or fail-closed lid gates trigger, a log-only Private Cloud Compute judge records auditable verdicts and 448px crops for retraining without blocking live kiosk feedback.",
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
      image: "/images/sortla/station.jpg",
      alt: "Sortla smart waste-sorting wooden kiosk station with mounted iPad and three sorting bins",
      aspect: "square",
    },
  },
];

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "dvld-fundamentals",
    title: "DVLD · 3-Tier C#/.NET & SQL Server",
    category: "Backend Foundations · 21-Month Roadmap",
    period: "2024 – Feb 2026",
    summary:
      "Capstone of a 21-month C++, custom data structures, SQL, and C#/.NET roadmap (25 courses, 18 projects): a 45-view licensing system enforcing strict 3-tier isolation with zero SQL in UI or business logic.",
    details: [
      "92 asynchronous parameterized ADO.NET query sites with 222 bound parameters and normalized SQL Server tables.",
      "Preceded by hand-written C++ data structures (linked lists, hash maps, trees, graphs, heaps) and console banking systems.",
    ],
    stack: ["C# / .NET", "SQL Server", "Async ADO.NET", "3-Tier Architecture", "C++ & DS&A"],
    image: "/images/dvld/db-schema.png",
    imageAlt: "Normalized SQL Server relational schema diagram for the DVLD licensing system",
    imageAspect: "diagram",
    githubUrl: "https://github.com/mo7morad/BackEnd-Fundamentals-RoadMap",
    secondaryLink: {
      label: "10-Min Walkthrough",
      href: "https://www.youtube.com/watch?v=h2-xbE6Wk3k",
      kind: "video",
    },
  },
  {
    id: "numo",
    title: "Numo · Multimodal Nutrition Tracker",
    category: "Applied AI · SwiftUI",
    period: "2026",
    summary:
      "Built in a 6-person Apple Developer Academy team integrating Claude Vision into a modular SwiftUI nutrition tracker, decoding model estimates into strictly typed macro records.",
    details: [
      "Explored failure modes of single-photo macro estimation where portion depth, hidden cooking oils, and plate geometry break accuracy.",
      "Designed fast manual correction UX alongside AI guesses so users never stay stuck with bad estimates.",
    ],
    stack: ["SwiftUI", "Claude Vision API", "Typed Decoding", "Modular Architecture"],
    image: "/images/lab/numo-flow.jpg",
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
      "Built a dual Python CLI (pcc) and native SwiftUI diagnostic harness to probe Apple Foundation Models and Private Cloud Compute capabilities, timeouts, and context limits.",
    details: [
      "Supports pcc check, pcc compare, and pcc context-probe alongside a SwiftPM executable and iOS device test runner.",
      "Used directly to isolate crop-size latency bottlenecks and OS beta vision attachment behavior during Sortla development.",
    ],
    stack: ["Python CLI", "SwiftUI", "SwiftPM", "Private Cloud Compute", "AFM"],
    image: "/images/lab/pcc-tester.png",
    imageAlt: "PCC Tester iOS diagnostic application interface running live model probes",
    imageAspect: "phone",
  },
  {
    id: "linux-homelab",
    title: "Headless Debian Homelab",
    category: "Systems & Self-Hosting",
    period: "Ongoing",
    summary:
      "Repurposed an old closed-lid laptop into a headless Debian Linux server managed exclusively over SSH, serving daily infrastructure for my living space.",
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
