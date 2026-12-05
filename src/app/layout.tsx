import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DM_Sans, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LazyCursor } from "@/components/layout/LazyCursor";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { Providers } from "@/components/layout/Providers";
import { ScrollEffects } from "@/components/layout/ScrollEffects";
import { site } from "@/content/site";
import { introScript } from "@/lib/intro";
import { themeColor } from "@/lib/theme";
import "./globals.css";

const display = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
// Italic is only used for menu hover states, so it isn't preloaded.
const displayItalic = Inter_Tight({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-inter-tight-italic",
  display: "swap",
  preload: false,
});
const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
// next/font's automatic fallback for this font is Arial scaled to 134.59%, which is far wider than
// a monospace face in our uppercase labels: the hero CTAs wrapped to two rows until the font loaded,
// shifting the hero text. The fallback is a monospace face instead (see "JetBrains Mono Fallback"
// in globals.css), which advances the same 0.6em per character, so lines break identically.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["JetBrains Mono Fallback"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  title: { default: site.seo.title, template: `%s — ${site.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColor.light },
    { media: "(prefers-color-scheme: dark)", color: themeColor.dark },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${displayItalic.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Providers>
          <Preloader />
          <a href="#main" className="skip-link type-label">
            {site.ui.skipToContent}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <ScrollEffects />
          <PageTransition />
          <LazyCursor />
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
