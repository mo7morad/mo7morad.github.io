import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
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
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0E14" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mohamed (Moe) Morad · Software Engineer | Backend, iOS & AI",
    template: "%s · Mohamed (Moe) Morad",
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
    title: "Mohamed (Moe) Morad · Software Engineer | Backend, iOS & AI",
    description:
      "Backend-grounded software intern engineer at Apple Developer Academy @ BINUS Bali shipping cloud APIs, PostgreSQL pipelines, native Apple apps, and applied AI.",
    url: `${SITE_URL}/`,
    siteName: "Mohamed (Moe) Morad",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "Mohamed (Moe) Morad · Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed (Moe) Morad · Software Engineer | Backend, iOS & AI",
    description:
      "Mohamed (Moe) Morad: software engineer building reliable cloud APIs, PostgreSQL pipelines, native Apple apps, and applied AI systems.",
    images: [OG_IMAGE_PATH],
  },
};

const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var useDark = saved === 'dark';
    if (useDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs Full Dossier" href="/llms-full.txt" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-inkPrimary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accentInk focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-canvas"
        >
          Skip to main content
        </a>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            <RouteTransition>{children}</RouteTransition>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
