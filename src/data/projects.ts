export type ProjectSlug =
  | "trippe"
  | "sortla"
  | "digitale"
  | "security-assessment"
  | "backend-foundations";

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

export interface CaseStudy {
  slug: ProjectSlug;
  index: string;
  title: string;
  subtitle: string;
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
  takeaways: string[];
  links: ProjectLink[];
  cardVisual: {
    image: string;
    alt: string;
    aspect: "phone" | "square" | "landscape" | "diagram" | "ledger";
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
  imageAspect?: "landscape" | "phone" | "terminal";
  githubUrl?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "trippe",
    index: "01",
    title: "Trippé",
    subtitle: "Travel Recommendation Engine, Provenance Ledger & 'The Window' iOS 2.0",
    category: "Backend · Edge Compute · Shipped iOS 2.0",
    period: "2026 – Ongoing",
    role: "Solo Builder (Architecture, Backend, Pricing Engine & iOS)",
    team: "Solo",
    tagline:
      "A shipped App Store travel app (v2.0) whose backend refuses to invent a price. Every estimate ties back to a 92.5% source-verified cost ledger, paired with Apple Private Cloud Compute and a warm cream-and-dusk SwiftUI interface.",
    summary:
      "Built end to end from a zero-framework Cloudflare Worker (trippy-proxy) and 31 Supabase/PostgreSQL migrations to 'The Window' v2.0 SwiftUI iOS client. Instead of letting an LLM guess trip budgets, Trippé separates creative destination discovery from a source-backed observation ledger verified by 1,280+ backend Vitest checks and 117 Swift test suites, protected by Apple App Attest and enriched by a grounded Private Cloud Compute concierge.",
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
      { value: "App Store", label: "Live iOS 2.0 release", note: "Free, no ads, built solo end to end" },
      { value: "9.3% → 92.5%", label: "Verified price coverage", note: "Every figure traced to real data" },
      { value: "-51%", label: "Leaner AI responses", note: "Faster results via lazy detail loading" },
      { value: "Zero bias", label: "Budget-proof pricing", note: "Your budget filters trips, never fakes prices" },
    ],
    highlights: [
      "Rebuilt observation ingestion and PostgreSQL constraints, lifting source-backed prices from 9.3% to 92.5% across 2,539 rows while sweeping $500–$20,000 budgets to prove zero leakage into unit pricing.",
      "Hardened a 3-tier edge security boundary with Apple App Attest (X-Trippy-Session, sha256(keyId) native rate limits), Turnstile sessions, and lazy alternative elaboration cutting upfront completion tokens by ~51%.",
      "Shipped Trippé 2.0 ('The Window'): warm Cream & Dusk rooms with 43 custom clay signifiers, synchronized haptics & vibe selection sounds, mood-matched ambient music on the recommendation reveal, a Private Cloud Compute trip concierge, and Spotlight/Siri AppIntents.",
    ],
    problem:
      "Travel planners powered directly by LLMs routinely make up flight fares and hotel ranges, or worse, echo the user's input budget back as if it were the real cost of visiting a city. Meanwhile, traditional travel apps bury destinations under dark overlays, red urgency badges, and cluttered screens.",
    architectureSummary:
      "Trippé isolates creative destination matching from deterministic pricing. The iOS 26 SwiftUI client streams progress over SSE from a zero-framework Cloudflare Worker (trippy-proxy) across 21 routed endpoints, backed by 31 PostgreSQL migrations in Supabase, an Apple App Attest / session trust boundary, on-device Apple Foundation Models, and an Apple Private Cloud Compute trip Q&A service.",
    deepDives: [
      {
        title: "Real-World Pricing (9.3% → 92.5%) & Budget-Proof Math",
        summary:
          "Made sure every price shown in the app traces back to real collected data, and never changes just because a traveler enters a higher or lower budget.",
        bullets: [
          "Audited 2,539 existing price records and found only 9.3% had verifiable sources. Added PostgreSQL database rules that reject any price missing a real source quote or clear pricing method.",
          "Rebuilt the flight and stay data pipelines to raise verified price coverage to 92.5%. When real data is missing, the app hides the number instead of guessing ('estimates, never quotes').",
          "Tested user budgets from $500 to $20,000 across 1,280+ automated Vitest checks to prove a city's estimated cost stays identical no matter how much someone says they want to spend.",
        ],
        codeNote:
          "Rule: estimate(city, budgetA) === estimate(city, budgetB): your budget only filters what fits, never bends the price",
      },
      {
        title: "App Security, Abuse Protection & 51% Leaner AI Calls",
        summary:
          "Protected paid AI endpoints against fake requests and bots while cutting upfront AI token usage in half so recommendations arrive faster.",
        bullets: [
          "Verified genuine iOS installs with Apple App Attest so only real copies of the app can open short 10-minute sessions, blocking API abuse without forcing users to create an account.",
          "Layered Cloudflare device-level rate limits, Turnstile bot checks on web requests, and a daily safety cap on fallback access so operating costs stay predictable.",
          "Loaded full details for backup destinations only when tapped (lazy loading), cutting upfront AI token output by ~51% (3,220 down to 1,588 tokens) while still pricing all 3 options upfront.",
        ],
      },
      {
        title: "Hybrid Private Intelligence: Apple PCC Concierge & On-Device AFM",
        summary:
          "Split AI responsibilities cleanly by privacy, latency, and grounding requirements instead of pushing every prompt to a third-party cloud endpoint.",
        bullets: [
          "Added 'Ask anything about <city>' powered by Apple Private Cloud Compute (TripGrounding + GeneratedContentGuard), answering neighborhood, weather, and itinerary questions by quoting the trip's own estimates with zero provider retention.",
          "Delegated lightweight helper tasks (interest suggestions, packing reasons, and weather copy rewrites) to on-device Apple Foundation Models with zero network egress.",
          "Shipped ecosystem integrations including Spotlight & Siri AppIntents indexing, SwiftData + /v1/trips/sync cloud continuity, date holds, shareable reveals, and APNs price watches (/v1/watches).",
        ],
      },
      {
        title: "'The Window' 2.0: Tactile Haptics, Soundscape & Visual Craft",
        summary:
          "Designed Trippé to feel like stepping into a place before you pack, pairing warm Cream and Dusk rooms and custom clay art with responsive haptics, subtle selection sounds, and ambient music on the final reveal.",
        bullets: [
          "Built the 60-30-10 Daylight (#F6F0E9 cream) and Dusk (#17130F warm charcoal) WindowColors system with unscrimmed full-bleed photography and 43 custom 3D clay signifiers.",
          "Crafted an immersive 25-cue sensory layer (-16 to -18 LUFS): picking a vibe plays a 1-second portal whisper paired with synchronized tactile haptics, arrival and save moments fire matched audio+haptic cues, and the final recommendation page gently fades in an ambient musical soundscape tuned to the destination's mood, while always respecting the silent switch and never interrupting the user's own music.",
          "Backed the experience with automated WCAG contrast checks (ContrastAuditTests), Reduce Motion support, 117 Swift test suites, and strict TypeScript-to-Swift payload validation so UI and backend stay in sync.",
        ],
      },
    ],
    takeaways: [
      "Refusing to display unverified numbers turns AI outputs into trustworthy engineering systems.",
      "Schema constraints in PostgreSQL and off-main-thread contrast/contract tests catch regressions long before users see them.",
      "Separating creative discovery, deterministic pricing, on-device AFM helpers, and Private Cloud Compute Q&A keeps cost, latency, and privacy aligned.",
    ],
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
    category: "iPadOS / iOS · Persistence · Sync Hardening",
    period: "Oct – Nov 2026",
    role: "Backend/Persistence, CloudKit Sync, CI Guardrails & Sealing Polish",
    team: "6-person team (Sunrise Challenge)",
    tagline:
      "An iPad-first family app guiding parents and children from story-based conversations to sealed digital-habit agreements synced privately via CloudKit.",
    summary:
      "Built in Swift 6.4 with zero third-party packages. Owned the persistence and sync reliability layer: hardening CloudKit + iCloud key-value synchronization from launch, proving v0-to-v1 SwiftData schema migrations, enforcing CI build guardrails, and polishing multi-modal deal sealing and accessibility.",
    stack: [
      "Swift 6.4",
      "SwiftUI",
      "SwiftData",
      "CloudKit",
      "NSUbiquitousKeyValueStore",
      "Apple Vision",
      "Swift Testing",
      "GitHub Actions",
    ],
    metrics: [
      { value: "Swift 6.4", label: "Strict concurrency", note: "Default @MainActor isolation" },
      { value: "v0 → v1", label: "Verified migration", note: "Automated SwiftData store tests" },
      { value: "3 modes", label: "Deal sealing UX", note: "Vision photo · Dual-thumb · Ink" },
      { value: "0", label: "Third-party SDKs", note: "Pure Apple frameworks" },
    ],
    highlights: [
      "Hardened CloudKit + iCloud KVS sync from app launch with graceful local-only fallback when entitlements or network are absent.",
      "Proved via Swift Testing that unversioned stores migrate cleanly to Schema v1 and failed saves leave zero partial state.",
      "Built CI & scripts/check.sh guardrails stripping personal signing overrides while polishing Vision photo sealing and VoiceOver accessibility.",
    ],
    problem:
      "Building an offline-first family app with private iCloud sync across parent and child devices creates subtle failure modes: unversioned local SwiftData stores crashing on schema evolution, temporary iCloud outages wiping download UI state, and multi-developer Xcode signing overrides breaking CI.",
    architectureSummary:
      "Designed for iPad landscape first on iOS 27 with zero external dependencies. Local child profiles and deals live in SwiftData backed by a private family CloudKit container, while onboarding and settings sync via NSUbiquitousKeyValueStore. Bundled JSON drives stories, quizzes, sorting games, and leveled audio narration.",
    deepDives: [
      {
        title: "CloudKit Hardening & Zero-Data-Loss Persistence Tests",
        summary:
          "Made local storage and private iCloud sync resilient across offline states, temporary outages, and schema upgrades.",
        bullets: [
          "Watched CloudKit sync state from launch while preserving downloaded state across transient network failures.",
          "Implemented automatic local-only store fallback so debug builds and non-entitled environments boot without crashing.",
          "Wrote deterministic SchemaTests, FamilyStoreTests, and StoreTests proving unversioned stores open cleanly under v1 and failed saves leave no orphan records.",
        ],
      },
      {
        title: "Multi-Modal Deal Sealing & Accessibility Polish",
        summary:
          "Refined the interactive sealing climax where parent and child commit together on screen.",
        bullets: [
          "Polished on-device Apple Vision family-photo sealing (requiring detected adult + child faces before sealing, with clear actionable feedback).",
          "Tuned simultaneous dual-thumb fingerprint sealing (requiring both thumbs held together to fill the canvas) and dual signature capture.",
          "Audited VoiceOver labels, Dynamic Type scaling, and leveled story narration/SFX audio balances across onboarding tour, profiles, and check-ins.",
        ],
      },
      {
        title: "Multi-Developer CI & Xcode Project Hygiene",
        summary:
          "Eliminated common team friction in a 6-contributor Xcode repository.",
        bullets: [
          "Removed hardcoded DEVELOPMENT_TEAM identifiers from project.pbxproj and wired Config/Local.xcconfig overrides for local bundle/container testing.",
          "Added automated checks in scripts/check.sh and GitHub Actions CI rejecting accidental personal signing diffs before merge.",
        ],
      },
    ],
    takeaways: [
      "Sync bugs happen at boundaries: schema upgrades, partial saves, and temporary offline transitions.",
      "Zero third-party dependencies keeps Swift 6.4 strict-concurrency builds fast, auditable, and privacy-clean for children's apps.",
      "Automated repo guardrails protect multi-developer velocity far better than team reminders.",
    ],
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
    category: "Applied AI · Systems Benchmarking · iPadOS",
    period: "2026",
    role: "Decision Engine, Cloud Judge & Empirical Benchmark Owner",
    team: "5-person team (Apple Developer Academy)",
    tagline:
      "A smart recycling kiosk where the real engineering breakthrough was measuring our own on-device model honestly enough to stop trusting it blindly.",
    summary:
      "Built for Bali-specific waste sorting categories (Organic, Residual, Recyclable) pairing an on-device Core ML YOLOv8 detector with a confidence BeliefEngine and an auditable Private Cloud Compute (PCC) arbiter, cutting image inference latency by ~81% along the way.",
    stack: [
      "Swift",
      "SwiftUI",
      "YOLOv8",
      "Core ML",
      "Apple Vision",
      "Apple Foundation Models",
      "Private Cloud Compute",
      "XCTest",
    ],
    metrics: [
      { value: "~81%", label: "Latency reduction", note: "6–8s down to ~1.3s" },
      { value: "38.5% → 100%", label: "Policy reasoning accuracy", note: "On-device AFM vs. PCC Judge" },
      { value: "3-axis", label: "Benchmark harness", note: "Object · Material · Policy" },
      { value: "448px", label: "Unified crop size", note: "Resolved 1,024px mismatch" },
    ],
    highlights: [
      "Engineered the BeliefEngine and PCCJudge trigger policy routing uncertain residual classifications for silent cloud second-opinions.",
      "Built a 3-axis bake-off harness proving on-device Apple Foundation Models collapsed to 38.5% on local sorting policy vs. 100% on Private Cloud Compute.",
      "Profiled and resolved a 1,024px vs. 448px preprocessing crop mismatch (cutting inference from 6–8s to ~1.3s) and isolated an iOS beta Mach trap.",
    ],
    problem:
      "Waste-sorting rules in Bali depend on local contamination and material policy (e.g., soiled wrappers vs. clean recyclables), not just object labels. Running raw object detection or an unchecked small on-device language model produced silent misclassifications and 6–8 second stalls.",
    architectureSummary:
      "The kiosk runs an on-device YOLOv8 segmentation pipeline fed through a multi-frame BeliefEngine. When confidence drops or items route toward residual waste, an explicit trigger policy invokes Apple's Private Cloud Compute as a log-only second-opinion judge for human audit and training-data mining.",
    deepDives: [
      {
        title: "Empirical Benchmark: On-Device AFM vs. Private Cloud Compute",
        summary:
          "Designed a controlled bake-off (BinDecisionBakeOffTests) scoring candidate bin-decision strategies across identical real Academy waste captures.",
        bullets: [
          "Evaluated models independently on three axes: object recognition, material identification, and Bali-specific sorting policy compliance.",
          "Observed on-device Apple Foundation Models achieve only 38.5% policy accuracy under local sorting rules, whereas Private Cloud Compute hit 100%.",
          "Kept the PCC judge strictly log-only (never altering live kiosk latency) while preserving auditable JSON verdicts (Constitution III: zero fabricated answers on timeouts).",
        ],
      },
      {
        title: "81% Latency Drop: The 1,024px vs. 448px Crop Mismatch",
        summary:
          "Tracked down why diagnostic vision sessions stalled near the 10-second timeout while production specs targeted interactive kiosk speeds.",
        bullets: [
          "Discovered the evaluation smoke screen (PhotoSortView) was dispatching 1,024px crops to PCC (6–8s, timing out under load) while the live pipeline expected 448px crops.",
          "Unified both pipelines on shared preprocessing constants and normalized 8-bit sRGB JPEG encoding, dropping round-trip judge latency to ~1.3s.",
        ],
      },
      {
        title: "Hardening Beta Framework Traps (PCCVisionGate)",
        summary:
          "Bisected a reproducible uncatchable Mach trap (EXC_BAD_ACCESS) inside FoundationModels attachment construction during early OS betas.",
        bullets: [
          "Isolated text probes vs. image attachments, verified binary entitlements and .vision runtime capabilities, and traced the trap to Xcode/OS beta SDK drift.",
          "Added an opt-in PCCVisionGate defaulting OFF so unstable attachment paths cannot crash live kiosks, keeping failures observable and recoverable.",
        ],
      },
    ],
    takeaways: [
      "On-device models are great for perception, but policy reasoning often needs larger models backed by empirical measurement.",
      "Diagnostic tools must share the exact preprocessing constants of production paths or benchmarks lie.",
      "Unrecoverable native traps require architectural gates at the boundary, not wishful try/catch blocks.",
    ],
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
  {
    slug: "security-assessment",
    index: "04",
    title: "Independent Security Assessment",
    subtitle: "Evidence-Led External Review of a Production EdTech Platform",
    category: "Application Security · API Trust Boundaries · Responsible Disclosure",
    period: "Oct – Nov 2026",
    role: "Solo Independent Security Researcher",
    team: "Solo (Read-only external assessment & retest)",
    tagline:
      "A read-only external security audit uncovering 20 severity-ranked flaws across login rate limiting, BOLA trust boundaries, and PII exposure, ending in verified fixes.",
    summary:
      "Audited the public Next.js bundle, NGINX reverse proxy, ASP.NET Core JSON API surface, DNS/email authentication, and one self-held authenticated account. Delivered a 20-item CVSS-ranked report separating reproduced exposures from unverified hypotheses, then retested to verify sensitive field removal.",
    stack: [
      "HTTP API Auditing",
      "NGINX Rate-Limiting",
      "ASP.NET Core Surface",
      "BOLA / IDOR Review",
      "JWT & CSP Analysis",
      "DNS / SPF / DMARC",
      "CVSS Threat Modeling",
    ],
    metrics: [
      { value: "20", label: "Ranked findings", note: "Evidence separated from unverified risks" },
      { value: "0", label: "Production writes", note: "100% read-only external probes" },
      { value: "BOLA", label: "Critical exposure class", note: "Cross-boundary session & PII fields" },
      { value: "Verified", label: "Retest remediation", note: "Email, link & rate fields stripped" },
    ],
    highlights: [
      "Flagged IP-keyed-only NGINX login throttling vulnerable to distributed stuffing while locking out legitimate mobile CGNAT users.",
      "Identified unthrottled account-lookup endpoints leaking first names and roles alongside over-fetched PII in authenticated responses.",
      "Delivered a 20-item severity-ranked disclosure report and verified in retesting that exposed emails, meeting links, and pay rates were removed.",
    ],
    problem:
      "A production education platform serving students, parents, and educators had weak boundaries between client bundles, edge rate-limiting, and API response serialization. That left it open to credential stuffing, mass user enumeration, and unintended data leakage.",
    architectureSummary:
      "Using strictly non-destructive, read-only requests against public endpoints, client JavaScript chunks, DNS records, and a single user-owned account, I mapped the trust boundary from NGINX ingress down through ASP.NET Core JWT authorization and response DTO serialization. Every finding below is anonymized.",
    deepDives: [
      {
        title: "Ingress & Authentication Surface Gaps",
        summary:
          "Mapped how edge rate limits and unauthenticated auth endpoints interacted under realistic threat models.",
        bullets: [
          "Observed NGINX limit_req login throttling keyed solely on client IP: easily bypassed by distributing guesses across IPs while triggering false lockouts for users sharing carrier-grade NAT.",
          "Identified unthrottled pre-login account-check and password-reset endpoints leaking registration status, first names, and role identifiers across predictable phone-number ranges.",
          "Reviewed legacy weak numeric passwords, non-changeable password flows, browser-side JWT storage, permissive Content-Security-Policy headers, and incomplete email authentication.",
        ],
      },
      {
        title: "BOLA, Over-Fetched DTOs & Rate Discrepancies",
        summary:
          "Audited authenticated API responses for tenant-boundary enforcement and principle-of-least-privilege serialization.",
        bullets: [
          "Flagged student/parent personal data exposed inside authenticated session and earnings history payloads beyond what the UI required.",
          "Detected silent discrepancies between educator teaching rates displayed in the interface and underlying payout records returned by the API.",
          "Verified public directory responses unnecessarily serialized private email addresses, meeting-room URLs, and compensation metadata.",
        ],
      },
      {
        title: "Evidence Discipline & Verified Remediation",
        summary:
          "Structured the disclosure so engineering leadership could triage high-leverage fixes immediately without noise.",
        bullets: [
          "Strictly separated reproduced findings with raw HTTP proof from unverified architectural risks requiring white-box verification.",
          "Delivered a 20-item CVSS-ranked report with concrete NGINX, DTO-projection, and account-lockout remediation patches.",
          "Platform leadership acknowledged the report and rolled out fixes; follow-up retesting confirmed exposed email, meeting-link, and rate fields were stripped from public responses.",
        ],
      },
    ],
    takeaways: [
      "Per-IP rate limiting without account-level velocity controls fails both security and mobile UX.",
      "API serializers (DTOs) must explicitly whitelist fields rather than leaking ORM entities or internal pricing.",
      "Responsible disclosure works best when every report item pairs minimal proof with actionable, drop-in fixes.",
    ],
    links: [],
    cardVisual: {
      image: "ledger",
      alt: "Anonymized 20-finding security severity breakdown and verified post-retest payload diff",
      aspect: "ledger",
    },
  },
  {
    slug: "backend-foundations",
    index: "05",
    title: "DVLD & Backend Fundamentals",
    subtitle: "3-Tier Licensing System & 21-Month Systems Engineering Foundation",
    category: "C# / .NET · SQL Server · C++ & DS&A",
    period: "2024 – Feb 2026",
    role: "Solo Developer & Author",
    team: "Solo",
    tagline:
      "Twenty-one months of C++, hand-built data structures, SQL, and C#/.NET before shipping a single app, culminating in a strict 3-tier licensing management system.",
    summary:
      "Instead of skipping straight to frameworks, I spent nearly two years working through 25 structured courses, 1,329 algorithmic problems, and hand-built data structures, documenting every stage in one public repository capped by DVLD: a 45-view C#/.NET + SQL Server system with zero SQL injection and strict tier boundaries.",
    stack: [
      "C#",
      ".NET Framework",
      "SQL Server",
      "Asynchronous ADO.NET",
      "WinForms",
      "C++",
      "Data Structures",
      "SOLID & Unit Testing",
    ],
    metrics: [
      { value: "45 · 0", label: "UI views & leaked SQL", note: "Zero SQL in Presentation or BLL" },
      { value: "92 · 222", label: "Query sites & bound params", note: "100% parameterized async ADO.NET" },
      { value: "1,329", label: "Algorithmic problems", note: "Across C++ & C# fundamentals" },
      { value: "25 · 18", label: "Courses & working projects", note: "21 months of public commits" },
    ],
    highlights: [
      "Built DVLD across strictly isolated Presentation, Business Logic, and Data Access layers with 92 async query sites and 222 bound SQL parameters.",
      "Implemented Vision → Written → Street test gating, license renewals, replacements, detainment/release workflows, and RBAC.",
      "Hand-wrote core C++ data structures from scratch: linked lists, dynamic arrays, stacks, queues, hash maps, trees, graphs, and heaps.",
    ],
    problem:
      "Jumping straight into high-level web ORMs often leaves engineers unable to answer why a query locks, why an abstraction leaks, or how memory and data structures behave underneath. I wanted rock-solid procedural, relational, and architectural instincts first.",
    architectureSummary:
      "The 21-month roadmap progresses systematically from C++ memory, bitwise permissions, and custom data structures into SQL Server schema design, ADO.NET, SOLID principles, and REST APIs. Its capstone, DVLD, enforces a strict 3-tier boundary where WinForms never touches SQL and ADO.NET never embeds business rules.",
    deepDives: [
      {
        title: "DVLD: Strict 3-Tier Architecture & Parameterized Data Access",
        summary:
          "Architected a full government-style licensing department workflow backed by a normalized SQL Server schema.",
        bullets: [
          "Separated 45 WinForms views (DVLD) from domain validation (DVLD_Buisness) and database operations (DVLD_DataAccess).",
          "Audited the Data Access layer across 92 async ADO.NET command sites using 222 parameterized bindings, with zero raw string interpolation and zero SQL inside UI or business classes.",
          "Enforced real-world domain invariants: sequential test progression (Vision → Written → Street), active-license deduplication, detainment/release fee tracking, and international permit issuance.",
        ],
      },
      {
        title: "C++ & Hand-Built Data Structures Foundation",
        summary:
          "Solved 1,329 problems and wrote reusable libraries before leaning on managed collections.",
        bullets: [
          "Built custom C++ string/date libraries, bitwise permission masks, and multi-iteration console banking/ATM persistence workflows.",
          "Implemented linked lists, dynamic arrays, stacks, queues, hash maps, trees, graphs, and heaps from scratch to internalize time/space trade-offs.",
          "Recorded a 10-minute technical YouTube walkthrough breaking down DVLD's 3-tier isolation, async patterns, and relational schema.",
        ],
      },
    ],
    takeaways: [
      "Understanding memory, relational normalization, and SQL binding firsthand makes every modern framework trivial to pick up.",
      "Strict tier boundaries prevent UI convenience shortcuts from turning into unmaintainable business logic.",
      "Public commit consistency over 21 months built the discipline required to ship complex products later.",
    ],
    links: [
      {
        label: "Roadmap & DVLD Repo",
        href: "https://github.com/mo7morad/BackEnd-Fundamentals-RoadMap",
        kind: "github",
      },
      {
        label: "DVLD 10-Min Walkthrough",
        href: "https://www.youtube.com/watch?v=h2-xbE6Wk3k",
        kind: "video",
      },
    ],
    cardVisual: {
      image: "/images/dvld/db-schema.png",
      alt: "Normalized SQL Server relational database schema diagram for the DVLD licensing system",
      aspect: "diagram",
    },
  },
];

export const LAB_PROJECTS: LabProject[] = [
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
    category: "Developer Tooling · CLI & iOS",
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
