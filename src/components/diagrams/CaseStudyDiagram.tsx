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
  designChoice: string;
  guardrail: string;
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
        subtitle: "iOS 26 · Daylight / Dusk",
        layer: "Presentation & Client Contract",
        designChoice:
          "Strictly decodes Worker JSON contracts across Daylight/Dusk color tokens, 43 clay signifiers, Spotlight AppIntents, and on-device Foundation Models helpers.",
        guardrail:
          "Contract tests catch JSON schema drift, automated WCAG audits guard contrast, and SSE milestones avoid opaque loading stalls.",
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
        designChoice:
          "Zero-framework table router verifying Apple App Attest sessions (hashed keyId rate limits), Turnstile cookies, and lazy backup-option elaboration (-51% upfront tokens).",
        guardrail:
          "Blocks API spoofing and caps daily spend; lazy elaboration resends the base prompt if a stub option is promoted inline.",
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
        designChoice:
          "Cloud LLM inference picks destinations while Apple Private Cloud Compute answers 'Ask anything about <city>' strictly from grounded trip estimates.",
        guardrail:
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
        designChoice:
          "Enforces schema-level non-empty quote constraints across harvested observations (92.5% verbatim quotes) plus trip sync and price watches.",
        guardrail:
          "Database check constraints reject empty quotes or unverified extraction methods before rows can land in production.",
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
        layer: "Budget-Independent Pricing",
        designChoice:
          "Property-based sweeps ($500–$20,000 budgets) verify destination prices remain identical regardless of user budget and omit unverified categories.",
        guardrail:
          "Guarantees budget-independent unit pricing and drops missing categories rather than inventing numbers.",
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
        designChoice:
          "Guides parent and child through bundled JSON stories, quizzes, sorting games, and VoiceOver-accessible controls with zero third-party SDKs.",
        guardrail:
          "Eliminates data races via strict actor isolation and keeps a children's app free of ad or tracking dependencies.",
      },
      {
        id: "seal",
        x: 270,
        y: 92,
        w: 170,
        h: 92,
        title: "Sealing Engine",
        subtitle: "Vision + Core ML · Thumbs · Ink",
        layer: "Interactive Commitment",
        designChoice:
          "Pairs Vision face detection (2 faces) with a custom 6.7 KB FairFace Core ML classifier (0.8 confidence bar), alongside dual-thumb hold and dual signature pads.",
        guardrail:
          "Runs 100% on-device; 0.8 threshold keeps false seals low (3.8% children, 5.5% adults) at the cost of higher retakes on darker-skinned adults.",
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
        designChoice:
          "Automated Swift Testing migration and rollback suites verify unversioned stores migrate cleanly to v1 and failed saves leave zero orphan state.",
        guardrail:
          "Prevents launch crashes on schema evolution and stops partial deal records on failed writes.",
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
        designChoice:
          "Watches sync state from launch, preserves downloaded records across transient outages, and syncs settings via iCloud key-value storage.",
        guardrail:
          "Keeps family deals reliable across offline transitions without wiping UI download progress.",
        accent: "emerald",
      },
      {
        id: "ci",
        x: 794,
        y: 164,
        w: 168,
        h: 90,
        title: "Agentic Hooks & CI",
        subtitle: "AGENTS.md · check.sh",
        layer: "Workflow & Build Safety",
        designChoice:
          "PostToolUse scripts/check.sh hook and xcode-27 CI enforce AGENTS.md architecture, privacy, and signing rules while local-only storage falls back cleanly without iCloud.",
        guardrail:
          "Blocks hardcoded styles, children's PII logs, and personal DEVELOPMENT_TEAM overrides before code ever reaches human PR review.",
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
        designChoice:
          "Diagnostic and live pipelines share identical 448px 8-bit sRGB JPEG crop constants (~1.3s diagnostic PCC round-trip vs. 6–8s at 1,024px).",
        guardrail:
          "Eliminates the ~80% diagnostic round-trip slowdown and near-10s timeouts caused by oversized test crops.",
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
        designChoice:
          "Runs real-time segmentation locally on iPadOS trained by teammates on Academy waste captures with zero external egress.",
        guardrail:
          "Keeps kiosk responsiveness instant even when cloud judging is unavailable or gated off.",
      },
      {
        id: "belief",
        x: 494,
        y: 92,
        w: 166,
        h: 92,
        title: "BeliefEngine",
        subtitle: "Recency & Lid Gates",
        layer: "Decision & Trigger Policy",
        designChoice:
          "Aggregates frame detections with recency weighting, enforces fail-closed AprilTag lid gating, and triggers silent second-opinions on uncertain items.",
        guardrail:
          "Stops single-frame flicker on boundary items, while trading off sensitivity to 3-second hand occlusions documented in replay tests.",
        accent: "blue",
      },
      {
        id: "afm",
        x: 754,
        y: 18,
        w: 206,
        h: 86,
        title: "On-Device AFM",
        subtitle: "5/13 Policy (n=13)",
        layer: "Local Reasoning Baseline",
        designChoice:
          "Compared head-to-head across 13 real waste photos on object (61.5%), material (46.2%), and Bali sorting policy (38.5%).",
        guardrail:
          "Empirical testing proved small on-device models failed regional contamination rules before shipping to users.",
        accent: "amber",
      },
      {
        id: "pcc",
        x: 754,
        y: 164,
        w: 206,
        h: 90,
        title: "PCCJudge Arbiter",
        subtitle: "13/13 Policy · Log-Only",
        layer: "Private Cloud Compute",
        designChoice:
          "Protected by an opt-in vision feature gate (default OFF during OS beta drift); logs auditable JSON verdicts and 448px crops for retraining.",
        guardrail:
          "Forbids fabricated answers on timeouts and avoids uncatchable beta Mach traps on attachment calls.",
        accent: "emerald",
      },
    ],
    edges: [
      { from: "camera", to: "yolo", label: "448px Crop" },
      { from: "yolo", to: "belief", label: "Masks" },
      { from: "belief", to: "afm", dashed: true, label: "n=13 Eval" },
      { from: "belief", to: "pcc", label: "Uncertain" },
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
    <div className="surface-static rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-borderSubtle pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
            Interactive System Architecture
          </p>
          <p className="mt-1 text-sm text-inkSecondary">{spec.caption}</p>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-inkMuted">
          <Cpu className="h-3.5 w-3.5 text-inkSecondary" aria-hidden="true" />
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
                  fontSize="9.8"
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

          {/* Layer 3: Edge Labels */}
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
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-elevated text-inkSecondary">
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
              <p className="font-mono text-xs uppercase tracking-wider text-inkMuted">
                Design Choice
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                {activeNode.designChoice}
              </p>
            </div>
            <div className="rounded-lg border border-borderSubtle bg-surface p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-statusSuccess">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Guardrail &amp; Trade-off
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                {activeNode.guardrail}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
