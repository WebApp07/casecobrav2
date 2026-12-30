// Public business information shown across the storefront, policies, and
// structured data. Keep this in sync with Google Merchant Center's Business
// information settings.
//
// Defaults to the monitored support line listed in Google Merchant Center.
// Override with NEXT_PUBLIC_SUPPORT_PHONE in Vercel / .env.local if it changes.
const rawPhone =
  process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || "+1 307 785 6160";

const isValidPhone = /^\+?[0-9][0-9\s().-]{6,24}$/.test(rawPhone);

export const SUPPORT_PHONE = isValidPhone ? rawPhone : null;
export const SUPPORT_PHONE_HREF = SUPPORT_PHONE
  ? `tel:${SUPPORT_PHONE.replace(/[^\d+]/g, "")}`
  : null;

export const BUSINESS = {
  legalName: "Keyversely LLC",
  legalEntityType: "Wyoming limited liability company",
  brandName: "customizephonecase",
  supportEmail: "support@customizephonecase.com",
  phone: SUPPORT_PHONE,
  phoneHref: SUPPORT_PHONE_HREF,
  address: {
    line1: "63 N Burritt Ave, Rm 1180",
    city: "Buffalo",
    region: "WY",
    regionName: "Wyoming",
    postalCode: "82834",
    country: "US",
    countryName: "United States",
  },
  preferredContactMethod: "Email",
  supportHours: "Monday to Friday, excluding U.S. holidays",
  responseTime: "We reply to most messages within 1–2 business days.",
  lastUpdated: "December 30, 2026",
} as const;

export const BUSINESS_ADDRESS_ONE_LINE = `${BUSINESS.legalName}, ${BUSINESS.address.line1}, ${BUSINESS.address.city}, ${BUSINESS.address.region} ${BUSINESS.address.postalCode}, ${BUSINESS.address.countryName}`;
