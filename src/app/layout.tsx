import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  Fraunces,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { VersionProvider } from "@/components/preview/VersionProvider";
import { VersionSwitcher } from "@/components/preview/VersionSwitcher";
import { RouteTransition } from "@/components/ui/RouteTransition";
import { OG_IMAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const VERSION_INIT_SCRIPT = `(function(){try{var p=new URLSearchParams(window.location.search).get('v');var n=function(x){if(!x)return null;var c=String(x).trim().toLowerCase();if(c==='v1'||c==='1')return 'v1';if(c==='v2'||c==='2')return 'v2';if(c==='v3'||c==='3')return 'v3';if(c==='v4'||c==='4')return 'v4';if(c==='v5'||c==='5')return 'v5';return null;};var v=n(p)||n(window.localStorage.getItem('portfolio-preview-version'))||'v1';document.documentElement.dataset.version=v;if(p){window.localStorage.setItem('portfolio-preview-version',v);}}catch(e){document.documentElement.dataset.version='v1';}})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F4EE",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohamed Morad · Software Engineer | Backend, iOS & AI",
    template: "%s · Mohamed Morad",
  },
  description:
    "Portfolio of Mohamed (Moe) Morad, backend and iOS software engineer at Apple Developer Academy @ BINUS Bali (UII CS). Creator of Trippé, Digitale, and Sortla.",
  applicationName: `${SITE_NAME} Portfolio`,
  authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Mohamed Morad",
    "Moe Morad",
    "Mohamed (Moe) Morad",
    "Software Engineer",
    "Backend Engineer",
    "iOS Engineer",
    "SwiftUI",
    "Swift 6",
    "Cloudflare Workers",
    "PostgreSQL",
    "Supabase",
    "TypeScript",
    "C# .NET",
    "Applied AI",
    "Apple Private Cloud Compute",
    "Apple Developer Academy Bali",
    "Trippé",
    "Digitale",
    "Sortla",
  ],
  alternates: {
    canonical: "/",
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Mohamed Morad · Software Engineer | Backend, iOS & AI",
    description:
      "Backend-grounded software engineer at Apple Developer Academy @ BINUS Bali shipping cloud APIs, PostgreSQL pipelines, native Apple apps, and applied AI.",
    url: `${SITE_URL}/`,
    siteName: "Mohamed Morad",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "Mohamed Morad · Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Morad · Software Engineer | Backend, iOS & AI",
    description:
      "Mohamed (Moe) Morad: software engineer building reliable cloud APIs, PostgreSQL pipelines, native Apple apps, and applied AI systems.",
    images: [OG_IMAGE_PATH],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-version="v1"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: VERSION_INIT_SCRIPT }} />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs Full Dossier" href="/llms-full.txt" />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-inkPrimary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accentInk focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-canvas"
        >
          Skip to main content
        </a>
        <VersionProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              <RouteTransition>{children}</RouteTransition>
            </main>
            <Footer />
          </div>
          <VersionSwitcher />
        </VersionProvider>
      </body>
    </html>
  );
}
