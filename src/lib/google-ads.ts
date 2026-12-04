const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const purchaseLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL;

export const googleAdsId =
  adsId && /^AW-\d{6,}$/.test(adsId) ? adsId : undefined;

export const googleAdsPurchaseSendTo =
  googleAdsId &&
  purchaseLabel &&
  /^[A-Za-z0-9_-]{6,}$/.test(purchaseLabel)
    ? `${googleAdsId}/${purchaseLabel}`
    : undefined;

type Gtag = (...args: unknown[]) => void;

export const trackGoogleAdsPurchase = ({
  orderId,
  value,
  currency = "USD",
}: {
  orderId: string;
  value: number;
  currency?: string;
}) => {
  if (typeof window === "undefined" || !googleAdsPurchaseSendTo) {
    return;
  }

  const gtag = (window as Window & { gtag?: Gtag }).gtag;

  if (typeof gtag !== "function") {
    return;
  }

  gtag("event", "conversion", {
    send_to: googleAdsPurchaseSendTo,
    value,
    currency,
    transaction_id: orderId,
  });
};
