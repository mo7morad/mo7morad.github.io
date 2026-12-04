"use client";

import {
  Camera,
  CheckCircle2,
  Database,
  Expand,
  Fingerprint,
  Moon,
  Pause,
  PenTool,
  Play,
  Smartphone,
  Sparkles,
  Sun,
  Video,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { DigitaleStoryVideo } from "@/components/work/DigitaleStoryVideo";
import {
  SORTLA_DEMO_CHAPTERS,
  SortlaDemoVideo,
  type SortlaDemoVideoHandle,
} from "@/components/work/SortlaDemoVideo";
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
  { src: "/images/trippe/signifiers/vibe-beach.webp", label: "Beach Vibe" },
  { src: "/images/trippe/signifiers/vibe-nature.webp", label: "Nature Vibe" },
  { src: "/images/trippe/signifiers/who-couple.webp", label: "Couple" },
  { src: "/images/trippe/signifiers/timing-month.webp", label: "Month Window" },
  { src: "/images/trippe/signifiers/budget-comfortable.webp", label: "Comfortable Tier" },
];

const TRIPPE_BACKEND_ROUTES = [
  { method: "GET", path: "/health", gate: "Public", purpose: "Uptime check" },
  { method: "GET", path: "/v1/app-attest/challenge", gate: "Public", purpose: "Mint single-use App Attest challenge" },
  { method: "POST", path: "/v1/app-attest/session", gate: "Public", purpose: "Verify attestation, issue 10m X-Trippy-Session" },
  { method: "POST", path: "/v1/web-session", gate: "Public", purpose: "Turnstile check, issue signed browser cookie" },
  { method: "POST", path: "/v1/recommendation/stream", gate: "Edge Gate", purpose: "SSE stream: vibe discovery + grounded pricing" },
  { method: "POST", path: "/v1/recommendation/elaborate", gate: "Edge Gate", purpose: "On-demand copy for promoted runner-up option" },
  { method: "POST", path: "/v1/trips/sync", gate: "Edge Gate + JWT", purpose: "Cloud sync for saved trips & date holds" },
  { method: "POST / GET / DELETE", path: "/v1/watches", gate: "Edge Gate + JWT", purpose: "APNs price watch alerts per destination" },
  { method: "POST / GET", path: "/v1/share (/:id)", gate: "Edge Gate", purpose: "Create and fetch shareable reveal snapshots" },
  { method: "GET", path: "/v1/flights · /accommodation · /cities", gate: "Edge Gate", purpose: "Source-grounded fare, stay, and city cost data" },
];

const TRIPPE_SQL_EXCERPT = `-- Migration 0006: Layer 0 append-only price provenance (Supabase Postgres)
create table if not exists public.price_observation (
  id             bigint generated always as identity primary key,
  observed_at    timestamptz   not null default now(),
  city_id        text          not null,
  item_class     text          not null check (item_class in (
                   'meal_street', 'meal_casual', 'meal_nice', 'coffee',
                   'transit_single', 'taxi_10km', 'attraction_entry', 'day_tour',
                   'lodging_hostel_bed', 'lodging_3star', 'lodging_4star')),
  local_amount   numeric(12,2) not null check (local_amount >= 0),
  local_currency text          not null check (char_length(local_currency) = 3),
  usd_amount     numeric(10,2) not null check (usd_amount >= 0),
  fx_rate_used   numeric(18,8) not null check (fx_rate_used > 0),
  source_url     text          not null,
  -- Non-empty verbatim quote: rows without a traceable source span are rejected.
  source_quote   text          not null check (char_length(source_quote) > 0),
  method         text          not null check (method in ('exa_answer', 'manual', 'api'))
);
alter table public.price_observation enable row level security;`;

const TRIPPE_ELABORATE_CONTRACT = `{
  "endpoint": "POST /v1/recommendation/elaborate",
  "auth": "X-Trippy-Session (App Attest) or signed Turnstile session",
  "request": {
    "tripInput": { "vibe": "beach", "who": "couple", "budgetUsd": 3000 },
    "destination": { "destinationName": "Cartagena", "country": "Colombia" }
  },
  "response_200": {
    "tripTitle": "string",
    "sensoryCards": [{ "title": "string", "body": "string" }],
    "dayInLife": { "morning": "string", "afternoon": "string", "evening": "string" },
    "highlights": ["string"]
  }
}`;

const SORTLA_VIEWS = [
  {
    id: "station",
    label: "Kiosk Hardware",
    src: "/images/sortla/station.webp",
    caption: "Physical 3-bin Academy kiosk station with overhead mounted iPad.",
  },
  {
    id: "ipad",
    label: "Live Kiosk",
    src: "/images/sortla/live-kiosk.webp",
    caption: "Live 3-bin Academy kiosk station in action sorting organic, residual, and recyclable waste.",
  },
  {
    id: "custom",
    label: "YOLOv8 Dataset",
    src: "/images/sortla/yolo-dataset.webp",
    caption: "Real 448px Academy waste crops pairing YOLOv8s-seg detections with Private Cloud Compute teacher verdicts.",
  },
  {
    id: "private",
    label: "Private Cloud Judge",
    src: "/images/sortla/pcc-judge.webp",
    caption: "PCC vs. AFM diagnostic harness benchmarking Private Cloud Compute against on-device Apple Foundation Models.",
  },
  {
    id: "exhibition",
    label: "Exhibition Team",
    src: "/images/sortla/exhibition-team.webp",
    caption: "Sortla team and Academy mentor at the Apple Developer Academy exhibition beside the live kiosk.",
  },
];

const SORTLA_FRAME_EVIDENCE = [
  {
    id: "organic-lock",
    badge: "ORGANIC · 89%",
    tone: "emerald" as const,
    title: "Food waste class lock",
    src: "/images/sortla/detect-organic.webp",
    caption: "Clean overhead segmentation isolates biodegradable food scraps inside a green bounding box.",
    lightboxLabel: "Sortla · Organic Food Waste Detection (89%)",
  },
  {
    id: "recyclable-lock",
    badge: "RECYCLABLE · 96%",
    tone: "amber" as const,
    title: "Clean paper & cardboard",
    src: "/images/sortla/detect-recyclable.webp",
    caption: "High-confidence recyclable detection while a second plastic bag remains visible in frame.",
    lightboxLabel: "Sortla · Recyclable Cardboard Detection (96%)",
  },
  {
    id: "residual-lock",
    badge: "RESIDUAL · 89%",
    tone: "neutral" as const,
    title: "Non-recyclable packaging",
    src: "/images/sortla/detect-residual.webp",
    caption: "Tracks small residual foam and packaging items cleanly across hand motion toward the bin.",
    lightboxLabel: "Sortla · Residual Packaging Detection (89%)",
  },
  {
    id: "boundary-flip",
    badge: "FLIP · 61% -> 90%",
    tone: "warning" as const,
    title: "Single-frame can ambiguity",
    src: "/images/sortla/detect-boundary-flip.webp",
    caption: "Rotated aluminum can briefly reads 61% residual before BeliefEngine locks 88% to 90% recyclable.",
    lightboxLabel: "Sortla · Boundary Ambiguity Frame (Residual 61% Before Recyclable Lock)",
  },
];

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
        <img src={item.src} alt={item.alt} decoding="async" className="h-auto w-full rounded-xl object-contain" />
      </div>
    </div>
  );
}

export function MediaShowcase({ slug }: { slug: ProjectSlug }) {
  const [trippeMode, setTrippeMode] = useState<"demo" | "daylight" | "dusk">("demo");
  const [trippeIdx, setTrippeIdx] = useState(0);
  const [trippeChapterIdx, setTrippeChapterIdx] = useState(0);
  const [trippePlaying, setTrippePlaying] = useState(false);
  const [trippeBackendTab, setTrippeBackendTab] = useState<"routes" | "sql" | "contract">("routes");
  const trippeVideoRef = useRef<TrippeDemoVideoHandle | null>(null);
  const [sortlaMode, setSortlaMode] = useState<"live" | "photos">("live");
  const [sortlaChapterIdx, setSortlaChapterIdx] = useState(0);
  const [sortlaPlaying, setSortlaPlaying] = useState(false);
  const sortlaVideoRef = useRef<SortlaDemoVideoHandle | null>(null);
  const [sortlaIdx, setSortlaIdx] = useState(0);
  const [digitaleTab, setDigitaleTab] = useState<"seal" | "story" | "sync" | "workflow">("seal");
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    if (slug !== "trippe" || trippeMode === "demo") return;
    const screens = trippeMode === "daylight" ? TRIPPE_DAYLIGHT_SCREENS : TRIPPE_DUSK_SCREENS;
    screens.forEach((screen) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = screen.src;
    });
  }, [slug, trippeMode]);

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
        <div className="space-y-6">
          <div className="surface-static rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col gap-3 border-b border-borderSubtle pb-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <img
                  src={trippeMode === "dusk" ? "/images/trippe/icon-dark.webp" : "/images/trippe/icon.webp"}
                  alt={`Trippé 2.0 ${trippeMode === "dusk" ? "dusk" : "daylight"} app icon`}
                  width={40}
                  height={40}
                  decoding="async"
                  className="h-10 w-10 shrink-0 rounded-xl border border-borderSubtle object-cover"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-inkPrimary">
                    Trippé 2.0
                  </p>
                  <p className="text-xs text-inkMuted">
                    {trippeMode === "demo"
                      ? "Daylight (#F6F0E9) · Live Walkthrough"
                      : trippeMode === "daylight"
                      ? "Daylight (#F6F0E9) · 8 Release Screens"
                      : "Dusk (#17130F) · 6 Device Captures"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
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

                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
                  <PhoneFrame size="md" className="mx-auto w-full max-w-[304px]">
                    <TrippeDemoVideo
                      ref={trippeVideoRef}
                      onTimeUpdate={handleTrippeTimeUpdate}
                      onPlayingChange={setTrippePlaying}
                    />
                  </PhoneFrame>

                  <div className="min-w-0 space-y-4">
                    <div className="flex min-h-[38px] flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-inkSecondary">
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
                            <span>Play Demo</span>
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
                    <div className="cursor-default rounded-xl border border-[#EEB88C]/75 bg-[#F6F0E9] p-3.5 text-[#1E1A16]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                          Daylight &amp; Dusk Tokens · Clay Signifiers
                        </span>
                        <span className="font-mono text-[11px] opacity-75">
                          #F6F0E9 Cream · #1E1A16
                        </span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-5 gap-2">
                        {TRIPPE_SIGNIFIERS.map((sig) => (
                          <div
                            key={sig.label}
                            className="flex flex-col items-center rounded-lg bg-[#FFFDFA]/80 p-1.5 text-center"
                          >
                            <img
                              src={sig.src}
                              alt={sig.label}
                              width={44}
                              height={44}
                              loading="lazy"
                              decoding="async"
                              className="h-10 w-10 object-contain sm:h-11 sm:w-11"
                            />
                            <span className="mt-1 hidden text-[10px] font-medium leading-tight opacity-85 sm:block">
                              {sig.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <dl className="grid grid-cols-2 divide-x divide-borderSubtle rounded-xl border border-borderSubtle bg-elevatedSoft/55">
                      <div className="p-3.5">
                        <dt className="font-mono text-xs text-inkMuted">Legacy Harvest (2,539 rows)</dt>
                        <dd className="mt-1 text-base font-semibold tabular-nums text-inkPrimary sm:text-lg">9.3% verbatim quotes</dd>
                        <dd className="mt-0.5 text-xs text-inkSecondary">
                          Titles &amp; cookie banners satisfied NOT NULL
                        </dd>
                      </div>
                      <div className="p-3.5">
                        <dt className="font-mono text-xs font-semibold text-statusSuccess">
                          Rebuilt Pipeline
                        </dt>
                        <dd className="mt-1 text-base font-semibold tabular-nums text-inkPrimary sm:text-lg">92.5% verbatim quotes</dd>
                        <dd className="mt-0.5 text-xs text-inkSecondary">
                          7.5% range midpoints · schema-checked
                        </dd>
                      </div>
                    </dl>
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

                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
                  <PhoneFrame
                    size="md"
                    className="mx-auto w-full max-w-[304px]"
                    screenClassName="relative aspect-[1320/2868] w-full"
                  >
                    <img
                      key={active.id}
                      src={active.src}
                      width={720}
                      height={1565}
                      loading="eager"
                      decoding="async"
                      alt={`Trippé 2.0 (${trippeMode}) iOS screen: ${active.label}`}
                      className="h-full w-full object-cover"
                    />
                  </PhoneFrame>

                  <div className="min-w-0 space-y-4">
                    <div className="flex min-h-[38px] flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-inkSecondary">
                        <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                        {trippeMode === "daylight" ? "Daylight" : "Dusk"} · Screen {trippeIdx + 1} of{" "}
                        {screens.length} · {active.label}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxItem({
                            src: active.src,
                            alt: `Trippé 2.0 (${trippeMode}) iOS screen: ${active.label}`,
                            label: `Trippé 2.0 · ${trippeMode === "daylight" ? "Daylight" : "Dusk"} · ${active.label}`,
                          })
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-borderSubtle bg-elevated px-3 font-mono text-xs text-inkPrimary transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <Expand className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>Zoom Screen</span>
                      </button>
                    </div>
                    <h3 className="text-xl font-semibold text-inkPrimary">{active.caption}</h3>
                    <p className="text-sm leading-relaxed text-inkSecondary">
                      Every figure displayed in the iOS client traces to an append-only PostgreSQL
                      observation record in Supabase, while Private Cloud Compute powers grounded follow-up
                      questions (&quot;Ask anything about the trip&quot;) directly against verified estimates.
                    </p>

                    {/* Clay Signifiers + 60-30-10 Token Preview */}
                    <div
                      className={`cursor-default rounded-xl border p-3.5 transition-colors ${
                        trippeMode === "daylight"
                          ? "border-[#EEB88C]/75 bg-[#F6F0E9] text-[#1E1A16]"
                          : "border-[#FFD7A6]/35 bg-[#17130F] text-[#F1EEE9]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                          Daylight &amp; Dusk Tokens · Clay Signifiers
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
                              trippeMode === "daylight" ? "bg-[#FFFDFA]/80" : "bg-[#241E1A]"
                            }`}
                          >
                            <img
                              src={sig.src}
                              alt={sig.label}
                              width={44}
                              height={44}
                              loading="lazy"
                              decoding="async"
                              className="h-10 w-10 object-contain sm:h-11 sm:w-11"
                            />
                            <span className="mt-1 hidden text-[10px] font-medium leading-tight opacity-85 sm:block">
                              {sig.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <dl className="grid grid-cols-2 divide-x divide-borderSubtle rounded-xl border border-borderSubtle bg-elevatedSoft/55">
                      <div className="p-3.5">
                        <dt className="font-mono text-xs text-inkMuted">Legacy Harvest (2,539 rows)</dt>
                        <dd className="mt-1 text-base font-semibold tabular-nums text-inkPrimary sm:text-lg">9.3% verbatim quotes</dd>
                        <dd className="mt-0.5 text-xs text-inkSecondary">
                          Titles &amp; cookie banners satisfied NOT NULL
                        </dd>
                      </div>
                      <div className="p-3.5">
                        <dt className="font-mono text-xs font-semibold text-statusSuccess">
                          Rebuilt Pipeline
                        </dt>
                        <dd className="mt-1 text-base font-semibold tabular-nums text-inkPrimary sm:text-lg">92.5% verbatim quotes</dd>
                        <dd className="mt-0.5 text-xs text-inkSecondary">
                          7.5% range midpoints · schema-checked
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Backend Contract & PostgreSQL Schema Excerpts */}
          <div className="surface-static rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col gap-3 border-b border-borderSubtle pb-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-elevated text-inkSecondary">
                  <Database className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-inkPrimary">
                    Backend Contract &amp; Schema
                  </p>
                  <p className="text-xs text-inkMuted">
                    trippy-proxy · 21 routes, SQL provenance &amp; wire spec
                  </p>
                </div>
              </div>

              <div role="tablist" aria-label="Trippé backend excerpts" className="flex shrink-0 flex-wrap gap-1.5">
                {(
                  [
                    { id: "routes", label: "Routes & Auth (21)" },
                    { id: "sql", label: "Provenance SQL (0006)" },
                    { id: "contract", label: "Elaborate Contract" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={trippeBackendTab === item.id}
                    onClick={() => setTrippeBackendTab(item.id)}
                    className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      trippeBackendTab === item.id
                        ? "bg-accent text-accentInk"
                        : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {trippeBackendTab === "routes" && (
              <div className="mt-4 overflow-x-auto rounded-xl border border-borderSubtle">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-borderSubtle bg-elevatedSoft font-mono text-inkMuted">
                      <th className="px-3.5 py-2.5 font-medium">Method</th>
                      <th className="px-3.5 py-2.5 font-medium">Route</th>
                      <th className="px-3.5 py-2.5 font-medium">Auth Gate</th>
                      <th className="px-3.5 py-2.5 font-medium">Responsibility</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderSubtle">
                    {TRIPPE_BACKEND_ROUTES.map((row) => (
                      <tr key={row.path} className="bg-surface">
                        <td className="px-3.5 py-2 font-mono font-semibold text-inkPrimary">{row.method}</td>
                        <td className="px-3.5 py-2 font-mono text-inkPrimary">{row.path}</td>
                        <td className="px-3.5 py-2 font-mono text-inkMuted">{row.gate}</td>
                        <td className="px-3.5 py-2 text-inkSecondary">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {trippeBackendTab === "sql" && (
              <div className="mt-4 overflow-hidden rounded-xl border border-borderSubtle bg-[#0D1119] p-4 font-mono text-xs text-zinc-200">
                <pre className="overflow-x-auto leading-relaxed">{TRIPPE_SQL_EXCERPT}</pre>
              </div>
            )}

            {trippeBackendTab === "contract" && (
              <div className="mt-4 overflow-hidden rounded-xl border border-borderSubtle bg-[#0D1119] p-4 font-mono text-xs text-zinc-200">
                <pre className="overflow-x-auto leading-relaxed">{TRIPPE_ELABORATE_CONTRACT}</pre>
              </div>
            )}
          </div>
        </div>
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </>
    );
  }

  if (slug === "sortla") {
    const active = SORTLA_VIEWS[sortlaIdx];
    const activeChapter = SORTLA_DEMO_CHAPTERS[sortlaChapterIdx] ?? SORTLA_DEMO_CHAPTERS[0];

    const handleSortlaTimeUpdate = (seconds: number) => {
      let nextIdx = 0;
      for (let i = SORTLA_DEMO_CHAPTERS.length - 1; i >= 0; i -= 1) {
        if (seconds >= SORTLA_DEMO_CHAPTERS[i].time) {
          nextIdx = i;
          break;
        }
      }
      setSortlaChapterIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const badgeToneClass = (tone: (typeof SORTLA_FRAME_EVIDENCE)[number]["tone"]) => {
      switch (tone) {
        case "emerald":
          return "border-emerald-500/35 bg-emerald-500/10 text-statusSuccess";
        case "amber":
          return "border-amber-500/35 bg-amber-500/10 text-statusWarning";
        case "warning":
          return "border-amber-500/45 bg-amber-500/15 text-statusWarning";
        default:
          return "border-borderSubtle bg-elevated text-inkSecondary";
      }
    };

    const sortlaBenchmarkBox = (
      <div className="space-y-3 rounded-xl border border-borderSubtle bg-elevatedSoft p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
          13-Photo Policy Evaluation &amp; Diagnostic PCC Round-Trip
        </p>
        <div>
          <div className="flex justify-between text-xs font-medium">
            <span className="text-inkSecondary">On-Device AFM (Bali Policy, n=13)</span>
            <span className="font-mono text-statusWarning">5/13 · 38.5%</span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-borderSubtle">
            <div className="h-full rounded-full bg-amber-500" style={{ width: "38.5%" }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs font-medium">
            <span className="text-inkSecondary">Private Cloud Compute Judge (n=13)</span>
            <span className="font-mono text-statusSuccess">13/13 · 100%</span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-borderSubtle">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: "100%" }} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-borderSubtle pt-3 text-xs">
          <div>
            <span className="font-mono text-inkMuted">1,024px diagnostic crop</span>
            <p className="mt-0.5 text-sm font-semibold text-inkPrimary">6–8s PCC round-trip</p>
          </div>
          <div>
            <span className="font-mono text-statusSuccess">
              448px unified crop
            </span>
            <p className="mt-0.5 text-sm font-semibold text-inkPrimary">~1.3s (~80% faster)</p>
          </div>
        </div>
      </div>
    );

    return (
      <>
        <div className="space-y-6">
          <div className="surface-static rounded-2xl p-5 sm:p-6">
            <div className="flex flex-col gap-3 border-b border-borderSubtle pb-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <img
                  src="/images/sortla/logo.webp"
                  alt="Sortla Logo"
                  width={36}
                  height={36}
                  decoding="async"
                  className="h-9 w-9 shrink-0 rounded-lg border border-borderSubtle bg-white object-contain p-1"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-inkPrimary">
                    Overhead CV Kiosk &amp; Benchmark
                  </p>
                  <p className="text-xs text-inkMuted">
                    {sortlaMode === "live"
                      ? "Core ML YOLOv8 + AprilTag · Bali"
                      : "Hardware, Crops & PCC Judge · Bali"}
                  </p>
                </div>
              </div>

              <div
                role="group"
                aria-label="Sortla showcase view"
                className="inline-flex shrink-0 flex-wrap rounded-xl border border-borderSubtle bg-elevated p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setSortlaMode("live")}
                  aria-pressed={sortlaMode === "live"}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 font-mono text-xs transition-[transform,background-color,color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    sortlaMode === "live"
                      ? "bg-accent text-accentInk"
                      : "text-inkSecondary hover:text-inkPrimary"
                  }`}
                >
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live CV Feed</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSortlaMode("photos")}
                  aria-pressed={sortlaMode === "photos"}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 font-mono text-xs transition-[transform,background-color,color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    sortlaMode === "photos"
                      ? "bg-accent text-accentInk"
                      : "text-inkSecondary hover:text-inkPrimary"
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Field Photos (5)</span>
                </button>
              </div>
            </div>

            {sortlaMode === "live" ? (
              <>
                <div
                  role="tablist"
                  aria-label="Sortla CV feed chapters"
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {SORTLA_DEMO_CHAPTERS.map((chapter, idx) => (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === sortlaChapterIdx}
                      onClick={() => {
                        setSortlaChapterIdx(idx);
                        sortlaVideoRef.current?.seekTo(chapter.time);
                      }}
                      className={`min-h-[38px] rounded-lg px-3 font-mono text-xs transition-[transform,background-color,color,border-color] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        idx === sortlaChapterIdx
                          ? "bg-accent text-accentInk"
                          : "border border-borderSubtle bg-elevated text-inkSecondary hover:border-borderStrong hover:text-inkPrimary"
                      }`}
                    >
                      {chapter.label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 space-y-6">
                  <div className="mx-auto max-w-[920px] overflow-hidden rounded-2xl border-4 border-zinc-800 bg-zinc-950 shadow-device">
                    <SortlaDemoVideo
                      ref={sortlaVideoRef}
                      onTimeUpdate={handleSortlaTimeUpdate}
                      onPlayingChange={setSortlaPlaying}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-surface px-4 py-3 text-xs">
                      <span className="font-medium text-inkPrimary">
                        Overhead iPad Camera · Core ML YOLOv8 · 24fps
                      </span>
                      <span className="shrink-0 font-mono text-inkMuted">3-Class Bali Policy</span>
                    </div>
                  </div>

                  <div className="grid items-start gap-6 lg:grid-cols-2">
                    <div className="min-w-0 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-borderSubtle bg-elevated px-3 py-1 font-mono text-xs text-inkSecondary">
                          <Video className="h-3.5 w-3.5" aria-hidden="true" />
                          {activeChapter.signal}
                        </span>
                        <button
                          type="button"
                          onClick={() => sortlaVideoRef.current?.togglePlayback()}
                          aria-pressed={sortlaPlaying}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-borderSubtle bg-elevated px-3 font-mono text-xs text-inkPrimary transition-[transform,background-color,border-color] duration-150 hover:border-borderStrong hover:bg-surface active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {sortlaPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Pause</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Play Feed</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="text-lg font-semibold text-inkPrimary [text-wrap:balance]">
                        {activeChapter.headline}
                      </h3>
                      <p className="text-sm leading-relaxed text-inkSecondary [text-wrap:pretty]">
                        {activeChapter.description}
                      </p>
                    </div>

                    {sortlaBenchmarkBox}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div role="tablist" aria-label="Sortla field evidence views" className="mt-4 flex flex-wrap gap-1.5">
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

                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
                  <div className="relative overflow-hidden rounded-2xl border border-borderSubtle bg-elevated">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxItem({
                          src: active.src,
                          alt: active.caption,
                          label: `Sortla · ${active.label}`,
                        })
                      }
                      aria-label={`Inspect ${active.label} full size`}
                      className="group/zoom block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <img
                        src={active.src}
                        alt={active.caption}
                        loading="lazy"
                        decoding="async"
                        className="mx-auto max-h-[500px] w-full object-contain transition-transform duration-150 group-hover/zoom:scale-[1.01]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-borderSubtle bg-surface/90 px-2.5 py-1.5 font-mono text-[11px] text-inkPrimary shadow-sm backdrop-blur-sm">
                        <Expand className="h-3 w-3 text-accent" aria-hidden="true" />
                        Expand full size
                      </span>
                    </button>
                  </div>
                  <div className="space-y-4">
                    <p className="text-base font-medium text-inkPrimary">{active.caption}</p>
                    {sortlaBenchmarkBox}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Card 2: Frame-Level Evidence */}
          <div className="surface-static rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-borderSubtle pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
                  Real-Time Frame Evidence
                </p>
                <h3 className="mt-1 text-base font-semibold text-inkPrimary sm:text-lg">
                  Class locks &amp; boundary ambiguity captured at the kiosk
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-inkMuted">
                Single-frame misreads like the rotated aluminum can (61% residual) motivated
                multi-frame BeliefEngine smoothing and log-only PCC auditing. Click any frame to inspect.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SORTLA_FRAME_EVIDENCE.map((frame) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() =>
                    setLightboxItem({
                      src: frame.src,
                      alt: `${frame.title}: ${frame.caption}`,
                      label: frame.lightboxLabel,
                    })
                  }
                  className="group/frame flex flex-col overflow-hidden rounded-xl border border-borderSubtle bg-elevatedSoft text-left transition-[transform,border-color] duration-150 hover:border-borderStrong active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                    <img
                      src={frame.src}
                      alt={frame.lightboxLabel}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-150 group-hover/frame:scale-[1.03]"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-zinc-950/75 text-white opacity-85 backdrop-blur-sm transition-opacity group-hover/frame:opacity-100">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <span
                      className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${badgeToneClass(
                        frame.tone
                      )}`}
                    >
                      {frame.badge}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-inkPrimary">{frame.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-inkSecondary">
                      {frame.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </>
    );
  }

  return (
    <div className="surface-static rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-borderSubtle pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <img
            src="/images/digitale/icon.webp"
            alt="Digitale App Icon"
            width={40}
            height={40}
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-xl border border-borderSubtle object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-inkPrimary">
              iPad Family Session &amp; CloudKit
            </p>
            <p className="text-xs text-inkMuted">Swift 6.4 · SwiftData · Zero 3rd-Party SDKs</p>
          </div>
        </div>
        <div role="tablist" aria-label="Digitale architecture views" className="flex shrink-0 flex-wrap gap-1.5">
          {(
            [
              { id: "seal", label: "3 Seal Modes" },
              { id: "story", label: "Story & Audio" },
              { id: "sync", label: "CloudKit & Tests" },
              { id: "workflow", label: "Agentic Workflow" },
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

      <div className="mt-6 space-y-6">
        <div className="mx-auto max-w-[820px] overflow-hidden rounded-2xl border-4 border-zinc-800 bg-sky-50 shadow-device">
          <DigitaleStoryVideo aspectClassName="aspect-[1566/1080]" />
          <div className="flex items-center justify-between gap-2 bg-surface px-4 py-3 text-xs">
            <span className="font-medium text-inkPrimary">
              Illustrated Stories · Having Fewer Apps &amp; Mindful Sharing
            </span>
            <span className="shrink-0 font-mono text-inkMuted">iPadOS 27</span>
          </div>
        </div>

        {digitaleTab === "seal" && (
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-inkPrimary">
                <Sparkles className="h-4 w-4 shrink-0 text-inkSecondary" aria-hidden="true" />
                <span>Family Photo (Vision + Core ML)</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-inkSecondary">
                Vision locates exactly 2 faces, crops with 25% padding, and runs a 6.7 KB
                FairFace-trained Core ML classifier (0.8 confidence bar) on-device to verify one
                adult and one child.
              </p>
            </div>
            <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-inkPrimary">
                <Fingerprint className="h-4 w-4 shrink-0 text-inkSecondary" aria-hidden="true" />
                <span>Simultaneous Dual-Thumb Hold</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-inkSecondary">
                Requires parent and child thumbs held together on screen to fill the canvas;
                single-thumb input stalls instead of completing.
              </p>
            </div>
            <div className="rounded-xl border border-borderSubtle bg-elevatedSoft p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-inkPrimary">
                <PenTool className="h-4 w-4 shrink-0 text-inkSecondary" aria-hidden="true" />
                <span>Dual Signature Pads</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-inkSecondary">
                Dedicated parent and child drawing boxes preserving the exact edited rule text.
              </p>
            </div>
          </div>
        )}

        {digitaleTab === "story" && (
          <div className="flex flex-col items-start gap-4 rounded-xl border border-borderSubtle bg-elevatedSoft p-4 sm:flex-row sm:items-center">
            <img
              src="/images/digitale/koko.webp"
              alt="Digitale celebration character Koko"
              width={80}
              height={80}
              loading="lazy"
              decoding="async"
              className="h-20 w-20 shrink-0 rounded-2xl border border-borderSubtle bg-surface object-contain p-1"
            />
            <div>
              <h3 className="text-sm font-semibold text-inkPrimary">
                Leveled Audio, Narration &amp; Accessibility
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
          <div className="grid gap-3 rounded-xl border border-borderSubtle bg-elevatedSoft p-4 font-mono text-xs text-inkSecondary sm:grid-cols-2">
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Swift Testing: unversioned -&gt; v1 store migration verified
            </p>
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Atomic save rollback: failed writes leave 0 orphan rows
            </p>
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Local-only fallback when CloudKit unentitled
            </p>
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Pre-merge CI blocks personal signing overrides
            </p>
          </div>
        )}

        {digitaleTab === "workflow" && (
          <div className="grid gap-3 rounded-xl border border-borderSubtle bg-elevatedSoft p-4 font-mono text-xs text-inkSecondary sm:grid-cols-2">
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              AGENTS.md + CLAUDE.md: &lt;=200-line steps, iOS 27 SDK lookup &amp; human-gated git
            </p>
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              clean-code-guard + ponytail: SOLID/YAGNI, zero swallowed errors or fake returns
            </p>
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              test-guard -&gt; digitale-review: behavior tests, boundary mocks &amp; real SwiftData stores
            </p>
            <p className="flex items-center gap-2 text-statusSuccess">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              PostToolUse scripts/check.sh + xcode-27 CI: blocks raw styles, PII logs &amp; signing diffs
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
