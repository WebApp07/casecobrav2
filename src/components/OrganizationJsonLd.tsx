import { BUSINESS } from "@/config/business";
import { SITE_URL } from "@/lib/site";

// Organization / OnlineStore structured data rendered on every page so search
// engines and automated website checks can clearly identify the business.
const OrganizationJsonLd = () => {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.brandName,
    legalName: BUSINESS.legalName,
    description:
      "Custom photo phone cases made to order by Keyversely LLC. 36 iPhone models, free standard shipping, and 30-day returns on unused cases.",
    url: SITE_URL,
    image: `${SITE_URL}/thumbnail.png`,
    email: BUSINESS.supportEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.line1,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: BUSINESS.supportEmail,
        ...(BUSINESS.phone ? { telephone: BUSINESS.phone } : {}),
        availableLanguage: ["English"],
      },
    ],
    currenciesAccepted: "USD",
    paymentAccepted: "Credit Card",
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default OrganizationJsonLd;
