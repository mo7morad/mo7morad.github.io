"use client";

import { Cpu, Info, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { ProjectSlug } from "@/data/projects";

interface DiagramNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  layer: string;
  invariant: string;
  failurePrevented: string;
  accent?: "blue" | "emerald" | "amber";
}

interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

interface DiagramSpec {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const DIAGRAMS: Record<ProjectSlug, DiagramSpec> = {
  trippe: {
    caption:
      "Trippé 2.0 request & provenance flow separating destination discovery and Private Cloud Compute Q&A from schema-enforced cost arithmetic.",
    nodes: [
      {
        id: "ios",
        x: 18,
        y: 92,
        w: 164,
        h: 92,
        title: "SwiftUI 2.0 Client",
        subtitle: "iOS 26 · WindowColors",
        layer: "Presentation & Client Contract",
        invariant:
          "RecommendationMapper strictly decodes Worker contracts across Daylight/Dusk tokens, 43 clay signifiers, Spotlight AppIntents, and on-device AFM helpers.",
        failurePrevented:
          "Eliminates silent JSON contract drift, contrast regressions (ContrastAuditTests), and opaque loading stalls during SSE trip generation.",
      },
      {
        id: "worker",
        x: 270,
        y: 92,
        w: 178,
        h: 92,
        title: "Cloudflare Worker",
        subtitle: "21 Routes · App Attest",
        layer: "Edge Compute & Auth Boundary",
        invariant:
          "Zero-framework table router verifying Apple App Attest sessions (sha256(keyId) rate limits), Turnstile cookies, and lazy elaboration (-51% upfront tokens).",
        failurePrevented:
          "Stops API spoofing and budget caps abuse while keeping client budgets strictly isolated from unit pricing.",
        accent: "blue",
      },
      {
        id: "llm",
        x: 534,
        y: 18,
        w: 180,
        h: 86,
        title: "Discovery & PCC",
        subtitle: "Cloud LLM + Apple PCC",
        layer: "Curation & Private Concierge",
        invariant:
          "Cloud LLM inference picks destinations while Apple Private Cloud Compute answers 'Ask anything about <city>' strictly from grounded trip estimates.",
        failurePrevented:
          "Stops hallucinated fares from ever reaching users and keeps follow-up trip questions unretained via Apple PCC.",
        accent: "amber",
      },
      {
        id: "postgres",
        x: 534,
        y: 164,
        w: 180,
        h: 90,
        title: "Supabase Postgres",
        subtitle: "31 Migrations · Ledger",
        layer: "Append-Only Price Provenance",
        invariant:
          "Enforces schema-level non-empty quote constraints across harvested observations (92.5% verified) plus /v1/trips/sync and /v1/watches state.",
        failurePrevented:
          "Database constraints reject untraceable or ungrounded cost imports before they ever reach production APIs.",
        accent: "emerald",
      },
      {
        id: "verifier",
        x: 798,
        y: 92,
        w: 164,
        h: 92,
        title: "Cost Engine",
        subtitle: "1,280+ Tests · Vitest",
        layer: "Invariant Pricing Pipeline",
        invariant:
          "Property-based sweeps ($500–$20,000 budgets) verify destination prices remain invariant and omit unverified categories ('estimates, never quotes').",
        failurePrevented:
          "Guarantees zero budget leakage into pricing math and drops estimates rather than fabricating missing quotes.",
        accent: "emerald",
      },
    ],
    edges: [
      { from: "ios", to: "worker", label: "Attest / SSE" },
      { from: "worker", to: "llm", label: "Vibe Input" },
      { from: "worker", to: "postgres", label: "Query" },
      { from: "llm", to: "verifier", dashed: true, label: "City IDs" },
      { from: "postgres", to: "verifier", label: "Quotes" },
    ],
  },
  sortla: {
    caption:
      "Hybrid on-device perception + log-only Private Cloud Compute judge architecture.",
    nodes: [
      {
        id: "camera",
        x: 18,
        y: 92,
        w: 156,
        h: 92,
        title: "Kiosk Camera",
        subtitle: "448px Shared Crop",
        layer: "Image Preprocessing",
        invariant:
          "Diagnostic and live kiosk flows share identical 448px 8-bit sRGB JPEG crop constants (~1.3s round-trip vs. 6–8s at 1,024px).",
        failurePrevented:
          "Resolves the ~81% latency mismatch and timeout straddling caused by oversized smoke-test crops.",
      },
      {
        id: "yolo",
        x: 256,
        y: 92,
        w: 156,
        h: 92,
        title: "Core ML YOLOv8",
        subtitle: "On-Device Detector",
        layer: "Edge Perception",
        invariant:
          "Runs real-time segmentation locally on iPadOS trained on actual Academy waste specimens with zero external egress.",
        failurePrevented:
          "Keeps kiosk responsiveness instant even when cloud judging is unavailable or gated off.",
      },
      {
        id: "belief",
        x: 494,
        y: 92,
        w: 166,
        h: 92,
        title: "BeliefEngine",
        subtitle: "Confidence & Policy",
        layer: "Decision & Trigger Policy",
        invariant:
          "Aggregates frame detections into stable sorting beliefs and triggers silent second-opinions only when residual uncertainty spikes.",
        failurePrevented:
          "Prevents single-frame flicker and isolates uncertain cases instead of over-calling cloud models.",
        accent: "blue",
      },
      {
        id: "afm",
        x: 754,
        y: 18,
        w: 206,
        h: 86,
        title: "On-Device AFM",
        subtitle: "38.5% Policy Accuracy",
        layer: "Local Reasoning Baseline",
        invariant:
          "Benchmarked head-to-head in BinDecisionBakeOffTests across object, material, and Bali local sorting rules.",
        failurePrevented:
          "Empirical testing revealed small on-device models collapsed on regional contamination nuances before production rollout.",
        accent: "amber",
      },
      {
        id: "pcc",
        x: 754,
        y: 164,
        w: 206,
        h: 90,
        title: "PCCJudge Arbiter",
        subtitle: "100% Policy · Log-Only",
        layer: "Private Cloud Compute",
        invariant:
          "Protected by PCCVisionGate (default OFF during OS beta drift); records auditable JSON verdicts with zero invented answers.",
        failurePrevented:
          "Avoids uncatchable beta Mach traps (EXC_BAD_ACCESS) and preserves clean ground-truth audit datasets.",
        accent: "emerald",
      },
    ],
    edges: [
      { from: "camera", to: "yolo", label: "448px Crop" },
      { from: "yolo", to: "belief", label: "Masks" },
      { from: "belief", to: "afm", dashed: true, label: "Bake-Off" },
      { from: "belief", to: "pcc", label: "Uncertain" },
    ],
  },
  digitale: {
    caption:
      "Swift 6.4 @MainActor app architecture with CloudKit sync hardening, local fallback, and multi-modal deal sealing.",
    nodes: [
      {
        id: "ui",
        x: 18,
        y: 92,
        w: 164,
        h: 92,
        title: "SwiftUI Views",
        subtitle: "iPad Landscape-First",
        layer: "Swift 6.4 @MainActor",
        invariant:
          "Guides parent & child through bundled JSON stories, quizzes, sorting games, and VoiceOver-accessible controls with zero 3rd-party SDKs.",
        failurePrevented:
          "Removes data races via strict actor isolation and keeps children's apps free from ad/tracking dependencies.",
      },
      {
        id: "seal",
        x: 270,
        y: 92,
        w: 170,
        h: 92,
        title: "Sealing Engine",
        subtitle: "Vision · Thumbs · Ink",
        layer: "Interactive Commitment",
        invariant:
          "Enforces real dual commitment: Apple Vision adult+child verification, simultaneous two-thumb progress, or dual signature boxes.",
        failurePrevented:
          "Prevents accidental one-sided deal sealing without both parent and child present.",
        accent: "blue",
      },
      {
        id: "store",
        x: 528,
        y: 92,
        w: 172,
        h: 92,
        title: "SwiftData Store",
        subtitle: "v0 -> v1 Migration",
        layer: "Local Persistence Boundary",
        invariant:
          "Verified via SchemaTests & FamilyStoreTests: unversioned stores migrate cleanly to v1 and failed saves leave zero orphan state.",
        failurePrevented:
          "Stops app-launch crashes on schema upgrades and eliminates duplicate/partial deal records on save failure.",
        accent: "emerald",
      },
      {
        id: "cloudkit",
        x: 794,
        y: 18,
        w: 168,
        h: 86,
        title: "Private CloudKit",
        subtitle: "Sync + KVS Settings",
        layer: "Family iCloud Sync",
        invariant:
          "Watches sync state from launch, preserves downloaded records across transient outages, and syncs settings via iCloud KVS.",
        failurePrevented:
          "Keeps family deals reliable across offline transitions without wiping UI download progress.",
        accent: "emerald",
      },
      {
        id: "ci",
        x: 794,
        y: 164,
        w: 168,
        h: 90,
        title: "Local Fallback & CI",
        subtitle: "check.sh · Guardrails",
        layer: "Build & Release Safety",
        invariant:
          "Falls back gracefully to local-only storage without entitlements; CI & check.sh reject personal DEVELOPMENT_TEAM overrides.",
        failurePrevented:
          "Unblocks developer builds without paid team profiles and prevents signing regressions on shared PRs.",
        accent: "amber",
      },
    ],
    edges: [
      { from: "ui", to: "seal", label: "Session" },
      { from: "seal", to: "store", label: "Atomic Save" },
      { from: "store", to: "cloudkit", label: "iCloud Sync" },
      { from: "store", to: "ci", dashed: true, label: "Fallback" },
    ],
  },
  "security-assessment": {
    caption:
      "Read-only black-box trust-boundary map across ingress, authentication, API serialization, and verified remediation.",
    nodes: [
      {
        id: "surface",
        x: 20,
        y: 92,
        w: 170,
        h: 92,
        title: "External Surface",
        subtitle: "JS Bundle · DNS · CSP",
        layer: "Public Reconnaissance",
        invariant:
          "Inspected public client bundles, permissive CSP headers, browser JWT storage, and incomplete SPF/DMARC domain authentication.",
        failurePrevented:
          "Surfaces leaked role maps, portal routes, and spoofing risks without running intrusive scanners.",
      },
      {
        id: "nginx",
        x: 280,
        y: 92,
        w: 170,
        h: 92,
        title: "NGINX Edge",
        subtitle: "IP-Keyed limit_req",
        layer: "Ingress & Rate-Limiting",
        invariant:
          "Identified IP-only login throttling alongside unthrottled phone-lookup & password-reset endpoints leaking user registration status.",
        failurePrevented:
          "Pinpointed distributed stuffing bypasses and false-positive lockouts affecting shared mobile CGNAT subscribers.",
        accent: "amber",
      },
      {
        id: "api",
        x: 540,
        y: 92,
        w: 170,
        h: 92,
        title: "REST API Surface",
        subtitle: "BOLA · Session DTOs",
        layer: "Authorization & Serialization",
        invariant:
          "Audited authenticated responses on a self-held account: flagged student/parent PII leakage and displayed vs. recorded rate mismatches.",
        failurePrevented:
          "Demonstrated real over-fetching exposures using zero production writes or unauthorized modifications.",
        accent: "blue",
      },
      {
        id: "retest",
        x: 800,
        y: 92,
        w: 164,
        h: 92,
        title: "20-Item Retest",
        subtitle: "Disclosed & Verified",
        layer: "Responsible Disclosure",
        invariant:
          "Delivered severity-ranked CVSS evidence separating proven exposures from unverified vectors; retest verified field removal.",
        failurePrevented:
          "Confirmed exposed email, meeting-link, and rate fields were stripped from public API responses post-fix.",
        accent: "emerald",
      },
    ],
    edges: [
      { from: "surface", to: "nginx", label: "Read-Only" },
      { from: "nginx", to: "api", label: "Auth & Roles" },
      { from: "api", to: "retest", label: "Fix & Retest" },
    ],
  },
  "backend-foundations": {
    caption:
      "21-month progression from C++ memory & custom DS&A into strict 3-tier C#/.NET + parameterized SQL Server architecture.",
    nodes: [
      {
        id: "cpp",
        x: 20,
        y: 92,
        w: 170,
        h: 92,
        title: "C++ & Custom DS&A",
        subtitle: "1,329 Problems Solved",
        layer: "21-Month Foundation",
        invariant:
          "Implemented linked lists, dynamic arrays, stacks, queues, hash maps, trees, graphs, heaps, and bitwise permissions from scratch.",
        failurePrevented:
          "Builds intuitive mastery over memory, algorithmic complexity, and file persistence before reaching for ORMs.",
      },
      {
        id: "pl",
        x: 280,
        y: 92,
        w: 170,
        h: 92,
        title: "Presentation Layer",
        subtitle: "45 WinForms · 0 SQL",
        layer: "DVLD Tier 1 (UI)",
        invariant:
          "Manages driver, application, and test workflows across 45 forms with zero direct database references or inline SQL strings.",
        failurePrevented:
          "Prevents UI convenience coupling from leaking data credentials or business invariants into form code-behind.",
      },
      {
        id: "bll",
        x: 540,
        y: 92,
        w: 170,
        h: 92,
        title: "Business Layer",
        subtitle: "Rules · RBAC · State",
        layer: "DVLD Tier 2 (Domain)",
        invariant:
          "Enforces Vision -> Written -> Street test locks, duplicate license checks, detainment/release rules, and fee computation.",
        failurePrevented:
          "Centralizes domain invariants so multiple application forms share identical validation and state transitions.",
        accent: "blue",
      },
      {
        id: "dal",
        x: 800,
        y: 92,
        w: 164,
        h: 92,
        title: "Data Access + SQL",
        subtitle: "92 Sites · 222 Params",
        layer: "DVLD Tier 3 (ADO.NET)",
        invariant:
          "Executes parameterized async ADO.NET queries across normalized SQL Server tables with zero string-concatenated SQL.",
        failurePrevented:
          "Eliminates SQL injection surfaces and isolates relational schema evolution behind clean repository methods.",
        accent: "emerald",
      },
    ],
    edges: [
      { from: "cpp", to: "pl", dashed: true, label: "25 Courses" },
      { from: "pl", to: "bll", label: "Typed Models" },
      { from: "bll", to: "dal", label: "Async Calls" },
    ],
  },
};

export function CaseStudyDiagram({ slug }: { slug: ProjectSlug }) {
  const spec = DIAGRAMS[slug];
  const [activeId, setActiveId] = useState<string>(spec.nodes[0]?.id ?? "");
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const activeNode = spec.nodes.find((n) => n.id === activeId) ?? spec.nodes[0];

  const getStroke = (accent?: DiagramNode["accent"], selected?: boolean) => {
    if (selected) return "var(--accent)";
    if (accent === "emerald") return "rgba(16, 185, 129, 0.45)";
    if (accent === "amber") return "rgba(245, 158, 11, 0.45)";
    if (accent === "blue") return "var(--accent-warm)";
    return "var(--border-strong)";
  };

  const getNodeCenter = (node: DiagramNode) => ({
    cx: node.x + node.w / 2,
    cy: node.y + node.h / 2,
    right: node.x + node.w,
    left: node.x,
  });

  const computedEdges = spec.edges
    .map((edge) => {
      const fromNode = spec.nodes.find((n) => n.id === edge.from);
      const toNode = spec.nodes.find((n) => n.id === edge.to);
      if (!fromNode || !toNode) return null;
      const a = getNodeCenter(fromNode);
      const b = getNodeCenter(toNode);
      const highlighted = edge.from === activeId || edge.to === activeId;
      const startX = a.right;
      const startY = a.cy;
      const endX = b.left - 4;
      const endY = b.cy;
      const midX = (startX + endX) / 2;
      const midY = (startY + endY) / 2;
      const d = `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
      return { edge, highlighted, d, midX, midY };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-borderSubtle pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Interactive System Architecture
          </p>
          <p className="mt-1 text-sm text-inkSecondary">{spec.caption}</p>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-inkMuted">
          <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          Click any node to inspect
        </span>
      </div>

      <div className="mt-5 overflow-x-auto pb-2">
        <svg
          viewBox="0 0 980 274"
          role="img"
          aria-label={`System architecture diagram: ${spec.caption}`}
          className="h-auto w-full min-w-[700px]"
        >
          <defs>
            <marker
              id={`arrow-${slug}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <marker
              id={`arrow-active-${slug}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Layer 1: Connector Curves */}
          {computedEdges.map(({ edge, highlighted, d }) => (
            <path
              key={`${edge.from}-${edge.to}`}
              d={d}
              fill="none"
              stroke={highlighted ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth={highlighted ? 2.2 : 1.5}
              strokeDasharray={edge.dashed ? "5 5" : undefined}
              markerEnd={`url(#${highlighted ? `arrow-active-${slug}` : `arrow-${slug}`})`}
            />
          ))}

          {/* Layer 2: Interactive Nodes */}
          {spec.nodes.map((node, nodeIdx) => {
            const selected = node.id === activeId;
            const focused = node.id === focusedId;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={`Inspect ${node.title}: ${node.subtitle}`}
                onClick={() => setActiveId(node.id)}
                onFocus={() => setFocusedId(node.id)}
                onBlur={() => setFocusedId((prev) => (prev === node.id ? null : prev))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    const nextNode = spec.nodes[(nodeIdx + 1) % spec.nodes.length];
                    setActiveId(nextNode.id);
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prevNode =
                      spec.nodes[(nodeIdx - 1 + spec.nodes.length) % spec.nodes.length];
                    setActiveId(prevNode.id);
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    setActiveId(spec.nodes[0].id);
                  } else if (e.key === "End") {
                    e.preventDefault();
                    setActiveId(spec.nodes[spec.nodes.length - 1].id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {focused && (
                  <rect
                    x={node.x - 4}
                    y={node.y - 4}
                    width={node.w + 8}
                    height={node.h + 8}
                    rx="17"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                )}
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="14"
                  fill={selected ? "var(--bg-elevated)" : "var(--bg-surface)"}
                  stroke={getStroke(node.accent, selected)}
                  strokeWidth={selected ? 2.2 : 1.25}
                />
                {selected && (
                  <rect
                    x={node.x + 12}
                    y={node.y}
                    width={node.w - 24}
                    height="3"
                    rx="1.5"
                    fill="var(--accent)"
                  />
                )}
                <text
                  x={node.x + 14}
                  y={node.y + 34}
                  fill="var(--text-primary)"
                  fontSize="13.5"
                  fontWeight="600"
                  fontFamily="var(--font-inter), sans-serif"
                >
                  {node.title}
                </text>
                <text
                  x={node.x + 14}
                  y={node.y + 56}
                  fill="var(--text-muted)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono), monospace"
                >
                  {node.subtitle}
                </text>
                <text
                  x={node.x + 14}
                  y={node.y + 77}
                  fill={selected ? "var(--accent)" : "var(--text-secondary)"}
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                >
                  {selected ? "Inspecting node" : "Click to inspect"}
                </text>
              </g>
            );
          })}

          {/* Layer 3: Edge Labels (drawn last inside wide gaps so nothing clips) */}
          {computedEdges.map(({ edge, highlighted, midX, midY }) => {
            if (!edge.label) return null;
            const pillW = Math.max(58, Math.round(edge.label.length * 6.1 + 14));
            return (
              <g
                key={`label-${edge.from}-${edge.to}`}
                transform={`translate(${midX}, ${midY})`}
                className="pointer-events-none"
              >
                <rect
                  x={-pillW / 2}
                  y="-10"
                  width={pillW}
                  height="20"
                  rx="6"
                  fill="var(--bg-canvas)"
                  stroke={highlighted ? "var(--accent)" : "var(--border-subtle)"}
                />
                <text
                  textAnchor="middle"
                  y="3"
                  fill={highlighted ? "var(--accent)" : "var(--text-muted)"}
                  fontSize="9.5"
                  fontFamily="var(--font-mono), monospace"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Node Inspector Panel */}
      {activeNode && (
        <div className="mt-4 rounded-xl border border-borderSubtle bg-elevatedSoft p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5" aria-live="polite">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accentSoft text-accent">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-inkPrimary">
                  {activeNode.title}
                </h3>
                <p className="font-mono text-xs text-inkMuted">{activeNode.layer}</p>
              </div>
            </div>
            <div role="tablist" aria-label="Architecture nodes" className="flex flex-wrap gap-1.5">
              {spec.nodes.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  role="tab"
                  aria-selected={n.id === activeId}
                  onClick={() => setActiveId(n.id)}
                  className={`min-h-[36px] rounded-lg px-2.5 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    n.id === activeId
                      ? "bg-accent text-accentInk"
                      : "border border-borderSubtle bg-surface text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                  }`}
                >
                  {n.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-borderSubtle bg-surface p-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Engineering Invariant
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                {activeNode.invariant}
              </p>
            </div>
            <div className="rounded-lg border border-borderSubtle bg-surface p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Failure Mode Prevented
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                {activeNode.failurePrevented}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
