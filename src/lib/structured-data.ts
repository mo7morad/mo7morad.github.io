import { PROFILE } from "@/data/profile";
import { CASE_STUDIES, type CaseStudy, type ProjectSlug } from "@/data/projects";
import { OG_IMAGE_PATH, SITE_URL, absoluteUrl } from "@/lib/site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const CASE_STUDY_OG_IMAGES: Record<ProjectSlug, string> = {
  trippe: "/images/trippe/og-trippe.jpg",
  digitale: "/images/digitale/story-scene-og.jpg",
  sortla: "/images/sortla/station.jpg",
};

export function getCaseStudyOgImage(slug: ProjectSlug): string {
  return CASE_STUDY_OG_IMAGES[slug] ?? OG_IMAGE_PATH;
}

export function buildPersonEntity() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    alternateName: ["Moe Morad", "Mohamed (Moe) Morad", "moemorad", "mo7morad"],
    jobTitle: PROFILE.title,
    description: PROFILE.subheadline,
    disambiguatingDescription:
      "Mohamed (Moe) Morad is an Egyptian backend and iOS software engineer based in Bali, Indonesia, Informatics student at Universitas Islam Indonesia and Cohort 2026 learner at Apple Developer Academy @ BINUS, creator of Trippé.",
    url: `${SITE_URL}/`,
    mainEntityOfPage: `${SITE_URL}/`,
    image: absoluteUrl("/images/profile-academy.jpg"),
    email: `mailto:${PROFILE.email}`,
    sameAs: [PROFILE.linkedin, PROFILE.github, "https://mo7morad.github.io/"],
    hasOccupation: {
      "@type": "Occupation",
      name: "Software Engineer",
      occupationalCategory: "15-1252.00",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bali",
      addressCountry: "ID",
    },
    nationality: {
      "@type": "Country",
      name: "Egypt",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Universitas Islam Indonesia",
        alternateName: "UII",
        sameAs: "https://www.uii.ac.id/",
      },
      {
        "@type": "EducationalOrganization",
        name: "Apple Developer Academy @ BINUS",
        alternateName: "Apple Developer Academy @Bali",
      },
    ],
    knowsLanguage: ["Arabic", "English"],
    knowsAbout: PROFILE.skillGroups.flatMap((g) => g.items),
    award: PROFILE.honors.map((h) => `${h.title} (${h.issuer}, ${h.year})`),
  };
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: "Mohamed (Moe) Morad · Software Engineer",
        alternateName: ["Moe Morad", "Moe Morad Website", "Mohamed Morad Portfolio"],
        description: PROFILE.headline,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: "Mohamed (Moe) Morad · Backend & Software Engineer",
        dateCreated: "2026-11-24",
        dateModified: "2026-12-02",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        inLanguage: "en",
      },
      {
        "@type": "SoftwareApplication",
        name: "Trippé",
        applicationCategory: "TravelApplication",
        operatingSystem: "iOS 26",
        url: "https://trippe.tech",
        installUrl: "https://apps.apple.com/app/id6766072256",
        author: { "@id": PERSON_ID },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "ItemList",
        name: "Selected Engineering Case Studies",
        itemListElement: CASE_STUDIES.map((study, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: study.seoTitle,
          url: absoluteUrl(`/work/${study.slug}/`),
        })),
      },
    ],
  };
}

export function buildCaseStudyJsonLd(study: CaseStudy): Record<string, unknown> {
  const pageUrl = absoluteUrl(`/work/${study.slug}/`);
  const imageUrl = absoluteUrl(getCaseStudyOgImage(study.slug));

  const graph: Record<string, unknown>[] = [
    buildPersonEntity(),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/#work` },
        { "@type": "ListItem", position: 3, name: study.title, item: pageUrl },
      ],
    },
    {
      "@type": "TechArticle",
      "@id": `${pageUrl}#article`,
      headline: study.seoTitle,
      description: study.seoDescription,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      image: imageUrl,
      dateModified: "2026-12-02",
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      inLanguage: "en",
      keywords: study.stack.join(", "),
      about: study.category,
    },
  ];

  if (study.slug === "digitale") {
    graph.push({
      "@type": "VideoObject",
      name: "Digitale · Illustrated Stories for Having Fewer Apps and Mindful Sharing",
      description:
        "Interactive iPad landscape parent-child story demo from Digitale built in Swift 6.4, SwiftData, and CloudKit.",
      contentUrl: absoluteUrl("/videos/digitale-stories.mp4"),
      thumbnailUrl: absoluteUrl("/images/digitale/story-scene-og.jpg"),
      uploadDate: "2026-11-01",
      duration: "PT25S",
      encodingFormat: "video/mp4",
      creator: { "@id": PERSON_ID },
    });
  }

  if (study.slug === "trippe") {
    graph.push(
      {
        "@type": "SoftwareApplication",
        name: "Trippé",
        applicationCategory: "TravelApplication",
        operatingSystem: "iOS 26",
        url: "https://trippe.tech",
        installUrl: "https://apps.apple.com/app/id6766072256",
        author: { "@id": PERSON_ID },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: study.seoDescription,
      },
      {
        "@type": "VideoObject",
        name: "Trippé 2.0 · Live iOS App Walkthrough (Gateway to Verified Cost Ledger)",
        description:
          "Live iPhone simulator walkthrough of Trippé 2.0 from the Rio de Janeiro gateway and clay preference funnel to the Cartagena reveal and source-grounded Estimated spending ledger.",
        contentUrl: absoluteUrl("/videos/trippe-demo.mp4"),
        thumbnailUrl: absoluteUrl("/images/trippe/demo-poster.webp"),
        uploadDate: "2026-11-30",
        duration: "PT20S",
        encodingFormat: "video/mp4",
        creator: { "@id": PERSON_ID },
      }
    );
  }

  if (study.slug === "sortla") {
    graph.push({
      "@type": "VideoObject",
      name: "Sortla (ECOdyssey) · Overhead CV Kiosk Feed & BeliefEngine Replay",
      description:
        "Live overhead iPad kiosk computer vision feed tracking organic, residual, multi-item detections, and AprilTag drawer gating as BeliefEngine resolves a flipping aluminum can.",
      contentUrl: absoluteUrl("/videos/sortla-demo.mp4"),
      thumbnailUrl: absoluteUrl("/images/sortla/demo-poster.webp"),
      uploadDate: "2026-12-01",
      duration: "PT26S",
      encodingFormat: "video/mp4",
      creator: { "@id": PERSON_ID },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildAboutJsonLd(): Record<string, unknown> {
  const pageUrl = absoluteUrl("/about/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About", item: pageUrl },
        ],
      },
      {
        "@type": "ProfilePage",
        url: pageUrl,
        name: "About Mohamed (Moe) Morad",
        description:
          "Mohamed (Moe) Morad: Egyptian software engineer studying Computer Science in Indonesia and training at Apple Developer Academy @ BINUS Bali.",
        mainEntity: { "@id": PERSON_ID },
        inLanguage: "en",
      },
    ],
  };
}

export function buildCvJsonLd(): Record<string, unknown> {
  const pageUrl = absoluteUrl("/cv/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Curriculum Vitae", item: pageUrl },
        ],
      },
      {
        "@type": "WebPage",
        url: pageUrl,
        name: "Curriculum Vitae · Mohamed (Moe) Morad",
        description:
          "Curriculum Vitae for Mohamed (Moe) Morad: Software Engineer across Cloudflare Workers, PostgreSQL, Swift 6 / iOS, applied AI, and C#/.NET.",
        about: { "@id": PERSON_ID },
        inLanguage: "en",
      },
    ],
  };
}
