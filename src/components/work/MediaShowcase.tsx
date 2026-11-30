"use client";

import {
  CheckCircle2,
  Expand,
  Fingerprint,
  Lock,
  Moon,
  Pause,
  PenTool,
  Play,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DigitaleStoryVideo } from "@/components/work/DigitaleStoryVideo";
import {
  TRIPPE_DEMO_CHAPTERS,
  TrippeDemoVideo,
  type TrippeDemoVideoHandle,
} from "@/components/work/TrippeDemoVideo";
import type { ProjectSlug } from "@/data/projects";

const TRIPPE_DAYLIGHT_SCREENS = [
  {
    id: "result",
    label: "Result Hero",
    src: "/images/trippe/result-hero-v2.webp",
    caption: "Unscrimmed PlaceWindow photography paired with local time and benchmark fare preview.",
  },
  {
    id: "home",
    label: "Gateway",
    src: "/images/trippe/home.webp",
    caption: "'Your Next Adventure?' home gateway on calm warm cream (#F6F0E9) with saved trips.",
  },
  {
    id: "vibe",
    label: "Vibe Grid",
    src: "/images/trippe/vibe.webp",
    caption: "Tactile vibe picker pairing custom 3D clay signifiers with apricot selection rings.",
  },
  {
    id: "sentence",
    label: "Trip Sentence",
    src: "/images/trippe/sentence.webp",
    caption: "Natural-language trip summary where every underlined token opens a direct edit sheet.",
  },
  {
    id: "why",
    label: "Why It Fits",
    src: "/images/trippe/why.webp",
    caption: "Swipeable rationale cards linking destination traits directly to your chosen vibe and interests.",
  },
  {
    id: "day",
    label: "Perfect Day",
    src: "/images/trippe/day.webp",
    caption: "Morning, afternoon, and evening itinerary sheet built around local atmosphere.",
  },
  {
    id: "weather",
    label: "Weather",
    src: "/images/trippe/weather.webp",
    caption: "Monthly climate outlook with daylight hours, packing hints, and calendar date holds.",
  },
  {
    id: "spending",
    label: "Estimated Spend",
    src: "/images/trippe/spending.webp",
    caption: "Source-grounded category breakdown labelled 'Estimated', never unverified quotes.",
  },
];

const TRIPPE_DUSK_SCREENS = [
  {
    id: "dusk-result",
    label: "Saved Result",
    src: "/images/trippe/dusk-result.webp",
    caption: "Live Dusk appearance (#17130F) showing saved passport stamp and unscrimmed PlaceWindow.",
  },
  {
    id: "dusk-home",
    label: "Gateway",
    src: "/images/trippe/dusk-home.webp",
    caption: "Warm charcoal Dusk gateway captured directly from the iPhone 17 simulator.",
  },
  {
    id: "dusk-who",
    label: "Who's Going",
    src: "/images/trippe/dusk-who.webp",
    caption: "All four companion modes rendered with bespoke clay signifier art on Dusk paper cards.",
  },
  {
    id: "dusk-why",
    label: "Why & Experience",
    src: "/images/trippe/dusk-why.webp",
    caption: "Audio ambient bed caption, clay-chip filters, and What It's Like experience preview.",
  },
  {
    id: "dusk-concierge",
    label: "PCC Concierge",
    src: "/images/trippe/dusk-concierge.webp",
    caption: "'Ask anything about Fez' powered by Apple Private Cloud Compute, quoting the trip's estimates.",
  },
  {
    id: "dusk-spending",
    label: "Cost Ledger",
    src: "/images/trippe/dusk-spending.webp",
    caption: "Budget headroom bar and source-checked flight, stay, food, and activity estimates.",
  },
];

const TRIPPE_SIGNIFIERS = [
  { src: "/images/trippe/signifiers/vibe-beach.png", label: "Beach Vibe" },
  { src: "/images/trippe/signifiers/vibe-nature.png", label: "Nature Vibe" },
  { src: "/images/trippe/signifiers/who-couple.png", label: "Couple" },
  { src: "/images/trippe/signifiers/timing-month.png", label: "Month Window" },
  { src: "/images/trippe/signifiers/budget-comfortable.png", label: "Comfortable Tier" },
];

const SORTLA_VIEWS = [
  {
    id: "station",
    label: "Kiosk Hardware",
    src: "/images/sortla/station.jpg",
    caption: "Physical 3-bin Academy kiosk station with overhead mounted iPad.",
  },
  {
    id: "ipad",
    label: "Live Kiosk",
    src: "/images/sortla/live-kiosk.jpg",
    caption: "Live 3-bin Academy kiosk station in action sorting organic, residual, and recyclable waste.",
  },
  {
    id: "custom",
    label: "YOLOv8 Dataset",
    src: "/images/sortla/yolo-dataset.jpg",
    caption: "Real 448px Academy waste crops pairing YOLOv8s-seg detections with Private Cloud Compute teacher verdicts.",
  },
  {
    id: "private",
    label: "Private Cloud Judge",
    src: "/images/sortla/pcc-judge.png",
    caption: "PCC vs. AFM diagnostic harness benchmarking Private Cloud Compute (~30B+ params) against on-device models.",
  },
  {
    id: "exhibition",
    label: "Exhibition Team",
    src: "/images/sortla/exhibition-team.jpg",
    caption: "Sortla team and Academy mentor at the Apple Developer Academy exhibition beside the live kiosk.",
  },
];

const SECURITY_FINDING_GROUPS = [
  {
    severity: "High",
    count: 4,
    barColor: "bg-rose-500",
    summary: "BOLA PII exposure, IP-only login throttling, unthrottled enumeration",
  },
  {
    severity: "Medium",
    count: 8,
    barColor: "bg-amber-500",
    summary: "Rate vs. payout discrepancies, reset oracle, browser JWT exposure",
  },
  {
    severity: "Low / Hardening",
    count: 8,
    barColor: "bg-sky-500",
    summary: "Permissive CSP directives, incomplete SPF/DMARC, role metadata leaks",
  },
];

export function SecurityAuditVisual({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<"diff" | "boundary" | "timeline">("diff");

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderSubtle bg-elevatedSoft px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-inkPrimary">
          <ShieldAlert className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Anonymized Assessment Ledger</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Read-Only · Verified Retest
        </span>
      </div>

      <div className="min-w-0 max-w-full p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {SECURITY_FINDING_GROUPS.map((g) => (
            <div
              key={g.severity}
              className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-inkMuted">{g.severity}</span>
                <span className="font-mono text-sm font-semibold tabular-nums text-inkPrimary">
                  {g.count}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-borderSubtle">
                <div
                  className={`h-full rounded-full ${g.barColor}`}
                  style={{ width: `${Math.round((g.count / 20) * 100)}%` }}
                />
              </div>
              {!compact && (
                <p className="mt-2 text-xs leading-snug text-inkSecondary">
                  {g.summary}
                </p>
              )}
            </div>
          ))}
        </div>

        <div role="tablist" aria-label="Security assessment views" className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              { id: "diff", label: "Retest Payload Diff" },
              { id: "boundary", label: "Trust Boundary Notes" },
              { id: "timeline", label: "Disclosure Log" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                tab === item.id
                  ? "bg-accent text-accentInk"
                  : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "diff" && (
          <div className="mt-3 min-w-0 max-w-full overflow-hidden rounded-xl border border-borderSubtle bg-[#0D1119] p-3.5 font-mono text-xs text-zinc-200">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-[11px] text-zinc-400">
              <span className="truncate">GET /api/v1/public/educators/[id] (Redacted)</span>
              <span className="shrink-0 text-emerald-400">post-disclosure retest</span>
            </div>
            <pre className="mt-2.5 max-w-full overflow-x-auto leading-relaxed">
{`{
  "educatorId": "edu_8412",
  "displayName": "Instructor A",
- "email": "instructor.a@example.edu",
- "meetingLink": "https://meet.example.internal/r/902",
- "hourlyRate": 240,
  "subjects": ["English", "Conversation"],
  "status": "active"
}`}
            </pre>
            <p className="mt-2 border-t border-white/10 pt-2 text-[11px] text-emerald-400">
              Retest verified: exposed email, live meeting-link, and rate fields stripped from unauthenticated responses.
            </p>
          </div>
        )}

        {tab === "boundary" && (
          <div className="mt-3 space-y-2 rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5 text-xs text-inkSecondary">
            <p>
              <strong className="text-inkPrimary">NGINX IP-only throttling:</strong>{" "}
              Login limits keyed solely by client IP fail against distributed credential stuffing while falsely locking legitimate subscribers sharing carrier-grade NAT.
            </p>
            <p>
              <strong className="text-inkPrimary">Authenticated over-fetching:</strong>{" "}
              Session & earnings endpoints exposed student/parent records plus discrepancies between UI-shown hourly rates and backend payout rows.
            </p>
          </div>
        )}

        {tab === "timeline" && (
          <div className="mt-3 space-y-2 rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5 font-mono text-xs text-inkSecondary">
            <div className="flex items-center justify-between">
              <span>01. Read-only external review</span>
              <span className="text-inkMuted">Oct 2026</span>
            </div>
            <div className="flex items-center justify-between">
              <span>02. 20-item severity-ranked report</span>
              <span className="text-inkMuted">Nov 2026</span>
            </div>
            <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400">
              <span>03. Owner ack + retest confirmed fixes</span>
              <span>Nov 2026</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface LightboxItem {
  src: string;
  alt: string;
  label: string;
}

function LightboxModal({
  item,
  onClose,
}: {
  item: LightboxItem | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevActive?.focus?.();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.label}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative max-h-[90vh] max-w-6xl overflow-auto overscroll-contain rounded-2xl bg-surface p-3 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between gap-3 px-1">
          <p className="font-mono text-xs text-inkSecondary">{item.label}</p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${item.label}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-white transition-[transform,background-color] duration-150 hover:bg-zinc-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <img src={item.src} alt={item.alt} className="h-auto w-full rounded-xl object-contain" />
      </div>
    </div>
  );
}

const TRIPPE_ALL_SCREENS = [...TRIPPE_DAYLIGHT_SCREENS, ...TRIPPE_DUSK_SCREENS];

export function MediaShowcase({ slug }: { slug: ProjectSlug }) {
  const [trippeMode, setTrippeMode] = useState<"demo" | "daylight" | "dusk">("demo");
  const [trippeIdx, setTrippeIdx] = useState(0);
  const [trippeChapterIdx, setTrippeChapterIdx] = useState(0);
  const [trippePlaying, setTrippePlaying] = useState(false);
  const trippeVideoRef = useRef<TrippeDemoVideoHandle | null>(null);
  const [sortlaIdx, setSortlaIdx] = useState(0);
  const [digitaleTab, setDigitaleTab] = useState<"seal" | "story" | "sync">("seal");
  const [dvldTab, setDvldTab] = useState<"schema" | "cli">("schema");
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    if (slug !== "trippe") return;
    const sources = [
      ...TRIPPE_ALL_SCREENS.map((s) => s.src),
      "/images/trippe/icon.png",
      "/images/trippe/icon-dark.png",
      "/images/trippe/demo-poster.webp",
    ];
    sources.forEach((src) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
      void img.decode?.().catch(() => {});
    });
  }, [slug]);

  if (slug === "trippe") {
    const screens = trippeMode === "daylight" ? TRIPPE_DAYLIGHT_SCREENS : TRIPPE_DUSK_SCREENS;
    const active = screens[trippeIdx] ?? screens[0];
    const activeChapter = TRIPPE_DEMO_CHAPTERS[trippeChapterIdx] ?? TRIPPE_DEMO_CHAPTERS[0];

    const handleTrippeTimeUpdate = (seconds: number) => {
      let nextIdx = 0;
      for (let i = TRIPPE_DEMO_CHAPTERS.length - 1; i >= 0; i -= 1) {
        if (seconds >= TRIPPE_DEMO_CHAPTERS[i].time) {
          nextIdx = i;
          break;
        }
      }
      setTrippeChapterIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    return (
      <>
        <div className="surface-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle pb-4">
            <div className="flex items-center gap-3">
              <img
                src={trippeMode === "dusk" ? "/images/trippe/icon-dark.png" : "/images/trippe/icon.png"}
                alt={`Trippé 2.0 ${trippeMode === "dusk" ? "dusk" : "daylight"} app icon`}
                className="h-10 w-10 rounded-xl border border-borderSubtle object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-inkPrimary">
                  Trippé 2.0 (&quot;The Window&quot;) ·{" "}
                  {trippeMode === "demo" ? "Live App Walkthrough" : "iOS Product Screens"}
                </p>
                <p className="text-xs text-inkMuted">
                  {trippeMode === "demo"
                    ? "Daylight (#F6F0E9 Cream) · Recorded Live on iPhone 17 Simulator"
                    : trippeMode === "daylight"
                    ? "Daylight (#F6F0E9 Cream) · 2.0 Release Screenshots"
                    : "Dusk (#17130F Charcoal) · Live Device Hub Capture"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Trippé 2.0 showcase view"
                className="inline-flex flex-wrap rounded-xl border border-borderSubtle bg-elevated p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setTrippeMode("demo")}
                  aria-pressed={trippeMode === "demo"}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 font-mono text-xs transition-[transform,background-color,color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    trippeMode === "demo"
                      ? "bg-accent text-accentInk"
                      : "text-inkSecondary hover:text-inkPrimary"
                  }`}
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTrippeMode("daylight");
                    setTrippeIdx(0);
                  }}
                  aria-pressed={trippeMode === "daylight"}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 font-mono text-xs transition-[transform,background-color,color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    trippeMode === "daylight"
                      ? "bg-accent text-accentInk"
                      : "text-inkSecondary hover:text-inkPrimary"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Daylight (8)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTrippeMode("dusk");
                    setTrippeIdx(0);
                  }}
                  aria-pressed={trippeMode === "dusk"}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 font-mono text-xs transition-[transform,background-color,color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    trippeMode === "dusk"
                      ? "bg-accent text-accentInk"
                      : "text-inkSecondary hover:text-inkPrimary"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dusk (6)</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxItem({
                    src: "/images/trippe/panorama-preview.webp",
                    alt: "Trippé 2.0 continuous 8-card App Store screenshot panorama with clay signifiers",
                    label: "Trippé 2.0 · 8-Card App Store Panorama",
                  })
                }
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-borderSubtle bg-surface px-3 font-mono text-xs text-inkPrimary transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-elevated active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Expand className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>8-Card Panorama</span>
              </button>
            </div>
          </div>

          {trippeMode === "demo" ? (
            <>
              {/* Synced Chapter Switcher */}
              <div
                role="tablist"
                aria-label="Trippé walkthrough chapters"
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {TRIPPE_DEMO_CHAPTERS.map((chapter, idx) => (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === trippeChapterIdx}
                    onClick={() => {
                      setTrippeChapterIdx(idx);
                      trippeVideoRef.current?.seekTo(chapter.time);
                    }}
                    className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      idx === trippeChapterIdx
                        ? "bg-accent text-accentInk"
                        : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                    }`}
                  >
                    {chapter.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid items-center gap-6 lg:grid-cols-[260px_1fr]">
                <div className="mx-auto w-full max-w-[240px] rounded-[2.2rem] border-[6px] border-zinc-800 bg-black p-2 shadow-device dark:border-zinc-700">
                  <TrippeDemoVideo
                    ref={trippeVideoRef}
                    onTimeUpdate={handleTrippeTimeUpdate}
                    onPlayingChange={setTrippePlaying}
                    className="overflow-hidden rounded-[1.6rem]"
                  />
                </div>

                <div className="min-w-0 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-accent">
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      Live Capture · iPhone 17 Simulator · {activeChapter.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => trippeVideoRef.current?.togglePlayback()}
                      aria-pressed={trippePlaying}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-borderSubtle bg-elevated px-3 font-mono text-xs text-inkPrimary transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {trippePlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="text-xl font-semibold text-inkPrimary">
                    {activeChapter.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-inkSecondary">
                    {activeChapter.description}
                  </p>

                  {/* Clay Signifiers + 60-30-10 Token Preview */}
                  <div className="rounded-xl border border-[#EEB88C] bg-[#F6F0E9] p-3.5 text-[#1E1A16]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                        The Window · 60-30-10 Tokens &amp; Clay Signifiers
                      </span>
                      <span className="font-mono text-[11px] opacity-75">
                        #F6F0E9 Cream · #1E1A16
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-5 gap-2">
                      {TRIPPE_SIGNIFIERS.map((sig) => (
                        <div
                          key={sig.label}
                          className="flex flex-col items-center rounded-lg bg-[#FFFDFA] p-1.5 text-center"
                        >
                          <img
                            src={sig.src}
                            alt={sig.label}
                            className="h-10 w-10 object-contain sm:h-11 sm:w-11"
                          />
                          <span className="mt-1 hidden text-[10px] font-medium leading-tight opacity-85 sm:block">
                            {sig.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3">
                      <p className="font-mono text-xs text-inkMuted">Legacy Audit</p>
                      <p className="mt-1 text-lg font-semibold text-inkPrimary">9.3% verified</p>
                      <p className="text-xs text-inkSecondary">Across 2,539 audited rows</p>
                    </div>
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                      <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                        Post-Rebuild
                      </p>
                      <p className="mt-1 text-lg font-semibold text-inkPrimary">92.5% verified</p>
                      <p className="text-xs text-inkSecondary">Schema quote constraints</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Screen Switcher Row */}
              <div role="tablist" aria-label="Trippé screen selector" className="mt-4 flex flex-wrap gap-1.5">
                {screens.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === trippeIdx}
                    onClick={() => setTrippeIdx(idx)}
                    className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      idx === trippeIdx
                        ? "bg-accent text-accentInk"
                        : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 grid items-center gap-6 lg:grid-cols-[260px_1fr]">
                <div className="mx-auto w-full max-w-[240px] rounded-[2.2rem] border-[6px] border-zinc-800 bg-black p-2 shadow-device dark:border-zinc-700">
                  <div className="relative aspect-[1320/2868] w-full overflow-hidden rounded-[1.6rem] bg-black">
                    {TRIPPE_ALL_SCREENS.map((screen) => {
                      const isActive = screen.id === active.id;
                      return (
                        <img
                          key={screen.id}
                          src={screen.src}
                          loading="eager"
                          decoding="async"
                          aria-hidden={!isActive}
                          alt={isActive ? `Trippé 2.0 (${trippeMode}) iOS screen: ${screen.label}` : ""}
                          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${
                            isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="min-w-0 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-accent">
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    {trippeMode === "daylight" ? "Daylight" : "Dusk"} · Screen {trippeIdx + 1} of{" "}
                    {screens.length} · {active.label}
                  </span>
                  <h3 className="text-xl font-semibold text-inkPrimary">{active.caption}</h3>
                  <p className="text-sm leading-relaxed text-inkSecondary">
                    Every figure displayed in the iOS client traces to an append-only PostgreSQL
                    observation record in Supabase, while Private Cloud Compute powers grounded follow-up
                    questions (&quot;Ask anything about the trip&quot;) directly against verified estimates.
                  </p>

                  {/* Clay Signifiers + 60-30-10 Token Preview */}
                  <div
                    className={`rounded-xl border p-3.5 transition-colors ${
                      trippeMode === "daylight"
                        ? "border-[#EEB88C] bg-[#F6F0E9] text-[#1E1A16]"
                        : "border-[#FFD7A6]/35 bg-[#17130F] text-[#F1EEE9]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                        The Window · 60-30-10 Tokens &amp; Clay Signifiers
                      </span>
                      <span className="font-mono text-[11px] opacity-75">
                        {trippeMode === "daylight" ? "#F6F0E9 Cream · #1E1A16" : "#17130F Dusk · #FFD7A6"}
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-5 gap-2">
                      {TRIPPE_SIGNIFIERS.map((sig) => (
                        <div
                          key={sig.label}
                          className={`flex flex-col items-center rounded-lg p-1.5 text-center ${
                            trippeMode === "daylight" ? "bg-[#FFFDFA]" : "bg-[#241E1A]"
                          }`}
                        >
                          <img
                            src={sig.src}
                            alt={sig.label}
                            className="h-10 w-10 object-contain sm:h-11 sm:w-11"
                          />
                          <span className="mt-1 hidden text-[10px] font-medium leading-tight opacity-85 sm:block">
                            {sig.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3">
                      <p className="font-mono text-xs text-inkMuted">Legacy Audit</p>
                      <p className="mt-1 text-lg font-semibold text-inkPrimary">9.3% verified</p>
                      <p className="text-xs text-inkSecondary">Across 2,539 audited rows</p>
                    </div>
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                      <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">Post-Rebuild</p>
                      <p className="mt-1 text-lg font-semibold text-inkPrimary">92.5% verified</p>
                      <p className="text-xs text-inkSecondary">Schema quote constraints</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </>
    );
  }

  if (slug === "sortla") {
    const active = SORTLA_VIEWS[sortlaIdx];
    return (
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle pb-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/sortla/logo.png"
              alt="Sortla Logo"
              className="h-9 w-9 rounded-lg border border-borderSubtle bg-white object-contain p-1"
            />
            <div>
              <p className="text-sm font-semibold text-inkPrimary">
                Kiosk Field Deployment & Empirical Benchmark
              </p>
              <p className="text-xs text-inkMuted">Apple Developer Academy @ BINUS Bali</p>
            </div>
          </div>
          <div role="tablist" aria-label="Sortla evidence views" className="flex flex-wrap gap-1.5">
            {SORTLA_VIEWS.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={idx === sortlaIdx}
                onClick={() => setSortlaIdx(idx)}
                className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  idx === sortlaIdx
                    ? "bg-accent text-accentInk"
                    : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid items-center gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-borderSubtle bg-elevated">
            <img
              src={active.src}
              alt={active.caption}
              className="mx-auto max-h-[380px] w-full object-contain"
            />
          </div>
          <div className="space-y-4">
            <p className="text-base font-medium text-inkPrimary">{active.caption}</p>
            <div className="space-y-3 rounded-xl border border-borderSubtle bg-elevatedSoft p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Measured Bake-Off & Latency Findings
              </p>
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-inkSecondary">On-Device AFM (Bali Sorting Policy)</span>
                  <span className="font-mono text-amber-500">38.5%</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-borderSubtle">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: "38.5%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-inkSecondary">Private Cloud Compute Judge</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">100.0%</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-borderSubtle">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: "100%" }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-borderSubtle pt-3 text-xs">
                <div>
                  <span className="font-mono text-inkMuted">1,024px test crops</span>
                  <p className="mt-0.5 text-sm font-semibold text-inkPrimary">6–8s latency</p>
                </div>
                <div>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">448px unified crops</span>
                  <p className="mt-0.5 text-sm font-semibold text-inkPrimary">~1.3s (-81%)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "digitale") {
    return (
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle pb-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/digitale/icon.png"
              alt="Digitale App Icon"
              className="h-10 w-10 rounded-xl border border-borderSubtle object-cover"
            />
            <div>
              <p className="text-sm font-semibold text-inkPrimary">
                iPad Landscape Family Session & CloudKit Architecture
              </p>
              <p className="text-xs text-inkMuted">Swift 6.4 · SwiftData · Zero 3rd-Party SDKs</p>
            </div>
          </div>
          <div role="tablist" aria-label="Digitale architecture views" className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "seal", label: "3 Seal Modes" },
                { id: "story", label: "Story & Audio" },
                { id: "sync", label: "CloudKit & Tests" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={digitaleTab === t.id}
                onClick={() => setDigitaleTab(t.id)}
                className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  digitaleTab === t.id
                    ? "bg-accent text-accentInk"
                    : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="overflow-hidden rounded-2xl border-4 border-zinc-800 bg-sky-50 shadow-device dark:border-zinc-700">
            <DigitaleStoryVideo aspectClassName="aspect-[1566/1080]" />
            <div className="flex items-center justify-between gap-2 bg-surface px-4 py-2.5 text-xs">
              <span className="font-medium text-inkPrimary">
                Illustrated Stories · Having Fewer Apps &amp; Mindful Sharing
              </span>
              <span className="shrink-0 font-mono text-inkMuted">iPadOS 27</span>
            </div>
          </div>

          {digitaleTab === "seal" && (
            <div className="space-y-3">
              <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-inkPrimary">
                  <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                  Family Photo (Apple Vision)
                </div>
                <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                  Verifies on-device that both an adult and a child appear in the selfie before
                  allowing the family deal to seal.
                </p>
              </div>
              <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-inkPrimary">
                  <Fingerprint className="h-4 w-4 text-accent" aria-hidden="true" />
                  Simultaneous Dual-Thumb Hold
                </div>
                <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                  Requires parent and child thumbs held together on screen to fill the canvas;
                  single-thumb input stalls instead of completing.
                </p>
              </div>
              <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-3.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-inkPrimary">
                  <PenTool className="h-4 w-4 text-accent" aria-hidden="true" />
                  Dual Signature Pads
                </div>
                <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                  Dedicated parent and child drawing boxes preserving the exact edited rule text.
                </p>
              </div>
            </div>
          )}

          {digitaleTab === "story" && (
            <div className="flex flex-col items-start gap-4 rounded-xl border border-borderSubtle bg-elevatedSoft p-4">
              <img
                src="/images/digitale/koko.png"
                alt="Digitale celebration character Koko"
                className="h-20 w-20 rounded-2xl border border-borderSubtle bg-surface object-contain p-1"
              />
              <div>
                <h3 className="text-sm font-semibold text-inkPrimary">
                  Leveled Audio, Narration & Accessibility
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-inkSecondary">
                  Balanced story voice-overs and celebratory sound effects, added VoiceOver
                  accessibility labels across onboarding, profiles, and check-ins, and tested
                  Dynamic Type scaling across iPad landscape and iPhone.
                </p>
              </div>
            </div>
          )}

          {digitaleTab === "sync" && (
            <div className="space-y-2.5 rounded-xl border border-borderSubtle bg-elevatedSoft p-4 font-mono text-xs text-inkSecondary">
              <p className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                SchemaTests: unversioned -&gt; v1 store verified
              </p>
              <p className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                FamilyStoreTests: failed saves leave 0 artifacts
              </p>
              <p className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Local-only fallback when CloudKit unentitled
              </p>
              <p className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                CI check.sh blocks DEVELOPMENT_TEAM overrides
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (slug === "security-assessment") {
    return <SecurityAuditVisual />;
  }

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle pb-4">
        <div>
          <p className="text-sm font-semibold text-inkPrimary">
            DVLD SQL Server Schema & C++ Systems Artifacts
          </p>
          <p className="text-xs text-inkMuted">
            92 async ADO.NET sites · 222 parameterized bindings · 0 SQL in UI/BLL
          </p>
        </div>
        <div role="tablist" aria-label="DVLD artifact views" className="flex gap-1.5">
          <button
            type="button"
            role="tab"
            aria-selected={dvldTab === "schema"}
            onClick={() => setDvldTab("schema")}
            className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              dvldTab === "schema"
                ? "bg-accent text-accentInk"
                : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
            }`}
          >
            SQL Server ER Diagram
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={dvldTab === "cli"}
            onClick={() => setDvldTab("cli")}
            className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              dvldTab === "cli"
                ? "bg-accent text-accentInk"
                : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
            }`}
          >
            C++ ATM / Banking CLI
          </button>
        </div>
      </div>

      {dvldTab === "schema" ? (
        <div className="mt-5">
          <div className="relative overflow-hidden rounded-xl border border-borderSubtle bg-white p-2">
            <img
              src="/images/dvld/db-schema.png"
              alt="Normalized SQL Server relational schema diagram for DVLD"
              className="mx-auto max-h-[420px] w-full object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setLightboxItem({
                  src: "/images/dvld/db-schema.png",
                  alt: "DVLD SQL Server full database diagram",
                  label: "DVLD SQL Server Relational Schema Diagram",
                })
              }
              className="absolute bottom-4 right-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white/95 px-3 text-xs font-medium text-zinc-900 shadow-sm transition-[transform,background-color] duration-150 hover:bg-zinc-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect Full Diagram
            </button>
          </div>
          <p className="mt-3 text-xs text-inkSecondary">
            Normalized tables linking People, Users, Drivers, Applications, Test Appointments,
            Licenses, International Licenses, and Detained Licenses with referential integrity.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid items-center gap-6 sm:grid-cols-[240px_1fr]">
          <div className="overflow-hidden rounded-xl border border-borderSubtle bg-black p-2">
            <img
              src="/images/dvld/atm-cli.png"
              alt="C++ console ATM and banking system upgrade screenshot"
              className="mx-auto max-h-[320px] w-auto object-contain"
            />
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-inkSecondary">
            <h3 className="text-base font-semibold text-inkPrimary">
              From C++ Console Systems to 3-Tier .NET
            </h3>
            <p>
              Before touching WinForms or SQL Server, I wrote multiple iterations of file-backed
              C++ banking & ATM engines, bitwise permission layers, and custom data structures
              across 25 courses and 1,329 algorithmic exercises.
            </p>
          </div>
        </div>
      )}

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
