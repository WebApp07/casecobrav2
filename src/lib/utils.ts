import { type ClassValue, clsx } from "clsx";
import { Metadata } from "next";
import { twMerge } from "tailwind-merge";
import { SITE_URL } from "./site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (price: number) => {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return formatter.format(price);
};

export function constructMetadata({
  title = "Custom iPhone Cases from Your Photos | customizephonecase",
  description = "Turn your favorite photo into a custom iPhone case. 36 iPhone models, silicone or polycarbonate, free shipping, and 30-day returns. From $29.99.",
  image = "/thumbnail.png",
  icons = "/favicon.ico",
  path,
  robots,
  keywords = [
    "custom iPhone case",
    "personalized iPhone case",
    "photo phone case",
    "custom phone case",
    "iPhone case with photo",
  ],
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
  path?: string;
  robots?: Metadata["robots"];
  keywords?: string[];
} = {}): Metadata {
  return {
    title,
    description,
    keywords,
    authors: [{ name: "Keyversely LLC", url: SITE_URL }],
    creator: "Keyversely LLC",
    publisher: "Keyversely LLC",
    robots: robots ?? { index: true, follow: true },
    alternates: path ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      siteName: "customizephonecase",
      locale: "en_US",
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    verification: {
      google: "E9HECTFX1I8VB_qpXv7gk3W13DmbtUO90Xd_-w64Wtw",
    },
    icons,
    metadataBase: new URL(SITE_URL),
  };
}
