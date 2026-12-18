import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { EnquireDialog } from "@/components/layout/EnquireDialog";
import { MotionRoot } from "@/components/layout/MotionRoot";
import { Cursor } from "@/components/layout/Cursor";
import { PageTransitionOverlay } from "@/components/layout/PageTransition";
import { JsonLd, organizationLd } from "@/lib/seo";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const ogCover = projects.find((p) => p.latest)?.slug ?? projects[0].slug;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gokulum Homes | Luxury Builder Floors in DLF Phase I & IV, Gurugram",
    template: "%s | Gokulum Homes",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: "Gokulum Homes — Homes, quietly extraordinary.",
    description: site.description,
    images: [{ url: `/media/og/${ogCover}.jpg`, width: 1200, height: 630, alt: "Living room at Gokulum Luxera, DLF Phase IV" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#f4efe7",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint. Decides whether reveals start hidden (.motion /
 * .motion-lite) and whether the intro plays (.intro). If the app never
 * confirms it booted, everything is made visible again after 4s.
 */
const bootScript = `(function(){try{var d=document.documentElement,r=matchMedia('(prefers-reduced-motion: reduce)').matches;d.classList.add(r?'motion-lite':'motion');if(!r&&location.pathname==='/'&&!sessionStorage.getItem('gk-intro')){d.classList.add('intro')}setTimeout(function(){if(!window.__gkReady){d.classList.remove('motion','motion-lite','intro')}},4000)}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={organizationLd()} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <EnquireDialog />
        <PageTransitionOverlay />
        <Cursor />
        <MotionRoot />
      </body>
    </html>
  );
}
