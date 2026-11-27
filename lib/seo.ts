import type { Metadata } from "next";
import { site } from "@/config/site";
import { ogImage, type SiteImage } from "@/config/images";
import type { QA } from "@/data/equipment";

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

/** Builds unique title/description/canonical/OG/Twitter tags for a page. */
export function buildMetadata({
  title,
  description,
  path,
  image = ogImage,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: SiteImage;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const img = { url: image.src.replace(/w=\d+/, "w=1200"), width: 1200, height: 630, alt: image.alt };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title: fullTitle, description, url: absoluteUrl(path), siteName: site.name, images: [img], locale: "en_ZA", type },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [img.url] },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: `${site.tagline} in ${site.city}, ${site.country}.`,
    url: site.url,
    telephone: site.phoneHref,
    email: site.email,
    image: ogImage.src,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHours: site.hoursSchema,
    sameAs: Object.values(site.socials),
  };
}

export function faqSchema(faqs: QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
  };
}
