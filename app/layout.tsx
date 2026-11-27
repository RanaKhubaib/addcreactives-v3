import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { Preloader } from "@/components/effects/Preloader";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { AnalyticsScripts } from "@/components/layout/AnalyticsScripts";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { CommandPaletteLazy } from "@/components/layout/CommandPaletteLazy";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { siteConfig } from "@/data/site-config";
import { buildOrganizationJsonLd } from "@/lib/json-ld";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0F1C" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "digital agency Lahore",
    "web design and development Pakistan",
    "Next.js ecommerce development",
    "Shopify agency Lahore",
    "SEO services Pakistan",
    "performance marketing Google Meta Ads",
    "branding and graphic design Lahore",
    "ADD Creatives",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = buildOrganizationJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className={`${inter.className} min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased`}>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />

        <Providers>
          <Preloader />
          <ScrollProgress />
          <GrainOverlay />

          <Navbar />
          <CommandPaletteLazy />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />

          <FloatingWhatsApp />
          <CookieConsent />
          <AnalyticsScripts />
        </Providers>
      </body>
    </html>
  );
}
