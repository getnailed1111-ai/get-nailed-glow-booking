import { SALON } from "@/lib/site";
import { DEFAULT_CONTENT, openingHoursSpec, type SiteContent } from "@/lib/content";

/** Public origin of the site. Switch this when the salon's own domain points at the new site. */
export const SITE_URL = "https://getnailedspa.com";

/** Nearby places guests travel from; used in copy and as areaServed in the business schema. */
export const SERVICE_AREA = [
  "Parker",
  "Lone Tree",
  "Castle Rock",
  "Centennial",
  "Aurora",
  "Highlands Ranch",
  "Denver",
];

/** Canonical link for a public page so search engines index one URL per page. */
export function canonical(path: string) {
  const href = `${SITE_URL}${path === "/" ? "/" : path}`;
  return { links: [{ rel: "canonical", href }], meta: [{ property: "og:url", content: href }] };
}

/** NailSalon structured data for the home page, built from the same salon facts the page shows. */
export function nailSalonJsonLd(content: SiteContent = DEFAULT_CONTENT) {
  const data = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${SITE_URL}/#salon`,
    name: SALON.name,
    url: `${SITE_URL}/`,
    telephone: SALON.phoneHref.replace("tel:", ""),
    email: SALON.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10417 S Parker Rd",
      addressLocality: "Parker",
      addressRegion: "CO",
      postalCode: "80134",
      addressCountry: "US",
    },
    hasMap: SALON.mapsUrl,
    areaServed: SERVICE_AREA.map((name) => ({ "@type": "City", name: `${name}, CO` })),
    openingHoursSpecification: openingHoursSpec(content.hours).map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: d.days,
      opens: d.opens,
      closes: d.closes,
    })),
    sameAs: [SALON.facebookUrl, SALON.instagramUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nail and spa services",
      itemListElement: content.menu.filter((c) => c.category !== "Add-ons").map((c) => ({
        "@type": "OfferCatalog",
        name: c.category,
        itemListElement: c.items.map((s) => {
          const price = /^\$(\d+)$/.exec(s.price)?.[1];
          return {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name },
            ...(price ? { price, priceCurrency: "USD" } : {}),
          };
        }),
      })),
    },
  };
  return { type: "application/ld+json", children: JSON.stringify(data) };
}
