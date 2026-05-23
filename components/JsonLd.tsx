import { faqs } from "@/lib/content";
import { SEO, SEO_SERVICES } from "@/lib/seo";
import { SITE, SITE_IMAGE } from "@/lib/site-config";

export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SEO.description,
        inLanguage: "tr-TR",
        publisher: { "@id": `${SITE.url}/#business` },
      },
      {
        "@type": ["DaySpa", "HealthAndBeautyBusiness", "LocalBusiness"],
        "@id": `${SITE.url}/#business`,
        name: SITE.name,
        legalName: SITE.legalName,
        description: SEO.description,
        url: SITE.url,
        image: SITE_IMAGE,
        logo: SITE_IMAGE,
        telephone: `+${SITE.phone}`,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.streetAddress,
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          postalCode: SITE.postalCode,
          addressCountry: SITE.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE.latitude,
          longitude: SITE.longitude,
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${SITE.googleMapsQuery}`,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "11:00",
            closes: "20:00",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Uşak" },
          { "@type": "AdministrativeArea", name: "Uşak" },
        ],
        priceRange: "$$",
        currenciesAccepted: "TRY",
        paymentAccepted: "Cash, Credit Card",
        knowsLanguage: ["tr", "en"],
        ...(SITE.sameAs.length > 0 ? { sameAs: SITE.sameAs } : {}),
        makesOffer: {
          "@type": "OfferCatalog",
          name: "Uşak Masaj ve Spa Hizmetleri",
          itemListElement: SEO_SERVICES.map((s, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: {
              "@type": "Service",
              name: s.name,
              description: s.description,
              provider: { "@id": `${SITE.url}/#business` },
              areaServed: { "@type": "City", name: "Uşak" },
            },
          })),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/#webpage`,
        url: SITE.url,
        name: SEO.title,
        description: SEO.description,
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": `${SITE.url}/#business` },
        inLanguage: "tr-TR",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Anasayfa",
            item: SITE.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Uşak Masaj Salonu",
            item: `${SITE.url}/#spa`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
