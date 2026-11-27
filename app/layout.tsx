import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { ogImage } from "@/config/images";
import { localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Event & Party Hire in ${site.city} | ${site.name}`, template: `%s | ${site.name}` },
  description: `${site.tagline} in ${site.city}: furniture, tents, décor, sound, staging and more.`,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: "en_ZA", type: "website", images: [{ url: ogImage.src, alt: ogImage.alt }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0E0E0E", width: "device-width", initialScale: 1 };

/** Shows the intro loader only on a visitor's first visit (no flash for returning visitors). */
const introScript = `try{if(!localStorage.getItem('intro-seen')){document.documentElement.setAttribute('data-intro','1');localStorage.setItem('intro-seen','1')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <JsonLd data={localBusinessSchema()} />
        <div id="intro-loader" aria-hidden="true">
          <div className="intro-logo text-center">
            <p className="font-serif text-5xl tracking-wide text-white">{site.shortName}</p>
            <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.5em] text-white/60">Event Hire</p>
          </div>
          <div className="intro-line" />
        </div>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-ink">
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
