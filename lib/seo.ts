import { createElement } from "react";
import { site } from "@/content/site";
import type { Project } from "@/content/projects";

export function JsonLd({ data }: { data: object }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  });
}

const address = {
  "@type": "PostalAddress",
  streetAddress: site.contact.street,
  addressLocality: site.contact.locality,
  addressRegion: site.contact.region,
  postalCode: site.contact.postalCode,
  addressCountry: site.contact.country,
};

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "Organization"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}/media/og/gokulum-luxera.jpg`,
    description: site.description,
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: site.founders.founder },
    email: site.contact.email,
    telephone: site.contact.phoneE164,
    address,
    geo: { "@type": "GeoCoordinates", latitude: site.contact.geo.lat, longitude: site.contact.geo.lng },
    areaServed: ["DLF Phase I, Gurugram", "DLF Phase IV, Gurugram"],
    sameAs: site.social.map((s) => s.href),
  };
}

export function residenceLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: `${p.name}, ${p.area}`,
    description: p.intro,
    url: `${site.url}/homes/${p.slug}`,
    image: [`${site.url}${p.cover.src}`, ...p.gallery.slice(0, 4).map((g) => `${site.url}${g.src}`)],
    address: { "@type": "PostalAddress", addressLocality: `${p.area}, ${p.city}`, addressRegion: "Haryana", addressCountry: "IN" },
    amenityFeature: p.features.map((f) => ({ "@type": "LocationFeatureSpecification", name: f, value: true })),
    provider: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Homes", item: `${site.url}/#homes` },
      { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/homes/${p.slug}` },
    ],
  };
}
