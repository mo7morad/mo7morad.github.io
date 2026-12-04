import { ArrowRight, ExternalLink, FileText, MapPin, Server } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { PROFILE } from "@/data/profile";
import { buildAboutJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mohamed (Moe) Morad: Egyptian software engineer studying CS in Indonesia (3.85 GPA, full scholarship) and training at Apple Developer Academy @ BINUS Bali.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "About Mohamed (Moe) Morad · Software Engineer",
    description:
      "From Cairo and a 21-month C++/SQL/.NET fundamentals roadmap to shipping production cloud APIs, native Apple apps, and applied AI at Apple Developer Academy @ BINUS Bali.",
    url: "/about/",
    type: "profile",
    images: [
      {
        url: "/images/profile-academy.jpg",
        width: 1160,
        height: 920,
        alt: "Mohamed (Moe) Morad at Apple Developer Academy @ BINUS Bali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Mohamed (Moe) Morad · Software Engineer",
    description:
      "Mohamed (Moe) Morad: Egyptian software engineer in Bali, Indonesia (UTC+8). 21 months of systems fundamentals before shipping Trippé, Digitale, and Sortla.",
    images: ["/images/profile-academy.jpg"],
  },
};

const QUICK_FACTS = [
  { label: "Origin", value: "Cairo, Egypt" },
  { label: "Current Base", value: "Bali, Indonesia (UTC+8)" },
  { label: "University", value: "UII Informatics (GPA 3.85/4.00)" },
  { label: "Academy", value: "Apple Developer Academy @ BINUS (2026)" },
  { label: "Languages", value: "Arabic (Native) · English (Fluent)" },
  { label: "Hiring Signal", value: "Backend & Software Engineering · Remote or Relocation" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={buildAboutJsonLd()} />
      {/* Header + Portrait */}
      <div className="grid items-center gap-10 border-b border-borderSubtle pb-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-borderSubtle bg-surface px-3 py-1 font-mono text-xs text-inkSecondary">
            <MapPin className="h-3.5 w-3.5 text-inkMuted" aria-hidden="true" />
            <span>Cairo → Yogyakarta → Bali</span>
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold tracking-[-0.025em] text-inkPrimary [text-wrap:balance] sm:text-5xl">
            Understand why systems hold before rushing to ship them.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-inkSecondary [text-wrap:pretty] sm:text-lg">
            I&apos;m Mohamed (Moe) Morad, an Egyptian software engineer studying Computer Science
            in Indonesia on a 100% merit scholarship and training in the 2026 Apple Developer
            Academy cohort in Bali.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CopyEmailButton email={PROFILE.email} variant="subtle" />
            <Link
              href="/cv/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-inkPrimary px-4 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View Full CV</span>
            </Link>
          </div>
        </div>

        <div className="surface-static overflow-hidden rounded-3xl p-3">
          <img
            src="/images/profile-academy.webp"
            alt="Mohamed Morad at Apple Developer Academy @ BINUS Bali"
            width={960}
            height={762}
            fetchPriority="high"
            decoding="async"
            className="aspect-[1160/920] w-full rounded-2xl object-cover"
          />
          <div className="flex items-center justify-between px-2 pt-3 font-mono text-xs text-inkMuted">
            <span>Apple Developer Academy @ BINUS</span>
            <span>Cohort 2026</span>
          </div>
        </div>
      </div>

      {/* Narrative + Facts */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8 text-base leading-relaxed text-inkSecondary">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-inkPrimary">
              01 · The first program I lost
            </h2>
            <p>
              I started coding at twenty-one with CS50, then built my first real program: a
              Python download manager with a Tkinter window and an overly optimistic progress
              bar. Eventually the laptop failed with no repository and no backup, and the
              source code vanished.
            </p>
            <p>
              That taught me a habit that stuck:{" "}
              <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-sm text-inkPrimary">
                git init
              </code>{" "}
              is always step one, and persistence is never an afterthought.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-inkPrimary">
              02 · Moving to Indonesia on a full scholarship
            </h2>
            <p>
              In August 2023 I left Egypt on a 100% Overseas International Merit Scholarship to
              study Informatics in English at Universitas Islam Indonesia (UII) in Yogyakarta.
              Adjusting to an English-language CS curriculum far from home taught me how to
              write clearly and collaborate across remote international teams (3.85/4.00 GPA).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-inkPrimary">
              03 · Twenty-one months of fundamentals before shipping
            </h2>
            <p>
              Between May 2024 and February 2026, I worked sequentially through C++, hand-built
              data structures, algorithmic problem solving (1,329 problems), SQL Server, C#/.NET,
              SOLID design, and 3-tier architecture, documenting{" "}
              <a
                href={PROFILE.certificatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-interactive inline-flex items-center gap-1 font-medium"
              >
                <span>25 courses</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>{" "}
              and 18 projects in public commits capped by the{" "}
              <a
                href={PROFILE.foundationsCodingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-interactive inline-flex items-center gap-1 font-medium"
              >
                <span>DVLD licensing system</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
              .
            </p>
            <p>
              I wanted to know <em>why</em> a query slows down, <em>why</em> an abstraction leaks,
              and <em>why</em> tests pass over broken assumptions before building higher-level apps.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-inkPrimary">
              04 · Apple Developer Academy, Bali: defending decisions in teams
            </h2>
            <p>
              Selected as 1 of 220 out of 5,000+ applicants, and the first Egyptian participant
              in the Bali cohort, I arrived knowing backend systems and zero Swift. What the
              Academy taught me fastest wasn&apos;t syntax; it was defending architectural
              decisions clearly inside multidisciplinary teams and shipping under real deadlines
              with{" "}
              <Link href="/work/trippe/" className="link-interactive font-medium">
                Trippé
              </Link>
              ,{" "}
              <Link href="/work/digitale/" className="link-interactive font-medium">
                Digitale
              </Link>
              , and{" "}
              <Link href="/work/sortla/" className="link-interactive font-medium">
                Sortla
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-inkPrimary">
              05 · The closed-lid Debian laptop
            </h2>
            <p>
              In my room sits an old laptop with its lid shut running headless Debian Linux over
              SSH. NGINX fronts it, Pi-hole resolves local DNS, Immich holds my photos, and n8n
              runs everyday automations. Running real services you depend on daily exposes lazy
              configuration choices faster than any sandbox tutorial.
            </p>
          </section>
        </div>

        {/* Sidebar (De-emphasized relative to narrative) */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-borderSubtle bg-elevatedSoft p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-inkMuted">
              Quick Facts
            </p>
            <dl className="mt-4 divide-y divide-borderSubtle text-sm">
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label} className="flex items-start justify-between gap-4 py-3">
                  <dt className="text-inkMuted">{fact.label}</dt>
                  <dd className="text-right font-medium text-inkPrimary">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="surface-static rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-inkPrimary">
              <Server className="h-4 w-4 text-inkSecondary" aria-hidden="true" />
              <h3 className="text-sm font-semibold">How I work with teams</h3>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-inkSecondary">
              <li>
                Backend architecture &amp; data integrity first, full-product execution whenever
                needed.
              </li>
              <li>Evidence over guesses: schema constraints, property tests, and benchmarks.</li>
              <li>Direct, written communication across timezones and engineering disciplines.</li>
            </ul>
            <div className="mt-5 flex flex-col gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-borderSubtle bg-elevated px-3.5 text-sm font-medium text-inkPrimary transition-[transform,border-color,color] duration-150 hover:border-accent hover:text-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>GitHub (@{PROFILE.githubHandle})</span>
                <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-between rounded-xl border border-borderSubtle bg-elevated px-3.5 text-sm font-medium text-inkPrimary transition-[transform,border-color,color] duration-150 hover:border-accent hover:text-accent active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>LinkedIn ({PROFILE.linkedinHandle})</span>
                <ExternalLink className="h-4 w-4 opacity-75" aria-hidden="true" />
              </a>
              <Link
                href="/#work"
                className="inline-flex min-h-[42px] items-center justify-between rounded-xl bg-inkPrimary px-3.5 text-sm font-medium text-canvas transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Browse Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
