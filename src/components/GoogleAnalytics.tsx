"use client";

import Script from "next/script";
import { googleAdsId } from "@/lib/google-ads";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const isValidMeasurementId = /^G-[A-Z0-9]{4,}$/.test(measurementId ?? "");

const GoogleAnalytics = () => {
  // Keep marketing tags out of local development.
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  const tagId =
    isValidMeasurementId && measurementId ? measurementId : googleAdsId;

  if (!tagId) {
    return null;
  }

  return (
    <>
      <Script
        id="google-tag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          ${
            isValidMeasurementId && measurementId
              ? `gtag('config', '${measurementId}', {
            anonymize_ip: true,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
          });`
              : ""
          }
          ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;
