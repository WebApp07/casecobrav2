const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const purchaseLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL;

export const googleAdsId =
  adsId && /^AW-\d{6,}$/.test(adsId) ? adsId : undefined;

export const googleAdsPurchaseSendTo =
  googleAdsId && purchaseLabel && /^[A-Za-z0-9_-]{6,}$/.test(purchaseLabel)
    ? `${googleAdsId}/${purchaseLabel}`
    : undefined;

// Warn loudly at load time if config is broken (visible in browser console)
if (typeof window !== "undefined") {
  if (!googleAdsId) {
    console.warn(
      "[google-ads] NEXT_PUBLIC_GOOGLE_ADS_ID is missing or invalid — purchase tracking disabled",
    );
  } else if (!googleAdsPurchaseSendTo) {
    console.warn(
      "[google-ads] NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL is missing or invalid — purchase events will NOT fire. " +
        "Get the label from Google Ads → Goals → Conversions → Purchase → Tag setup (part after the slash in send_to).",
    );
  }
}

type Gtag = (...args: unknown[]) => void;

export const trackGoogleAdsPurchase = ({
  orderId,
  value,
  currency = "USD",
}: {
  orderId: string;
  value: number; // value must be in DOLLARS, e.g. 1.09 — never cents (109)
  currency?: string;
}) => {
  if (typeof window === "undefined") return;

  if (!googleAdsPurchaseSendTo) {
    console.error(
      "[google-ads] purchase NOT tracked: send_to is undefined (check env vars)",
    );
    return;
  }

  const gtag = (window as Window & { gtag?: Gtag }).gtag;

  if (typeof gtag !== "function") {
    console.error(
      "[google-ads] purchase NOT tracked: window.gtag is not a function (is the Google Tag loading?)",
    );
    return;
  }

  gtag("event", "conversion", {
    send_to: googleAdsPurchaseSendTo,
    value,
    currency,
    transaction_id: orderId,
  });
};
