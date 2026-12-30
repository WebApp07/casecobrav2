import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/config/business";
import { BASE_PRICE, PRODUCT_PRICES } from "@/config/products";
import { SHIPPING_COUNTRY_CODES } from "@/config/shipping";
import { SITE_URL } from "@/lib/site";
import { constructMetadata, formatPrice } from "@/lib/utils";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronRight,
  ImageUp,
  Palette,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ProductGallery from "./ProductGallery";

const MAX_PRICE =
  BASE_PRICE +
  PRODUCT_PRICES.material.polycarbonate +
  PRODUCT_PRICES.finish.textured +
  PRODUCT_PRICES.accessories.magsafeCharger;

const PRODUCT_PATH = "/products/custom-iphone-case";

export const metadata: Metadata = {
  ...constructMetadata({
    title: "Custom iPhone Case | customizephonecase",
    description:
      "Create a custom iPhone case from your photo. Choose from 36 iPhone models, silicone or soft polycarbonate, and smooth or textured finishes. From $29.99 with free shipping.",
    image: "/products/custom-iphone-case-1.jpg",
  }),
  alternates: {
    canonical: PRODUCT_PATH,
  },
  openGraph: {
    title: "Custom iPhone Case | customizephonecase",
    description:
      "Turn your favorite photo into a durable, made-to-order iPhone case. From $29.99 with free shipping.",
    url: PRODUCT_PATH,
    images: [{ url: "/products/custom-iphone-case-1.jpg" }],
  },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Custom iPhone Case",
  image: [
    `${SITE_URL}/products/custom-iphone-case-1.jpg`,
    `${SITE_URL}/products/custom-iphone-case-2.jpg`,
    `${SITE_URL}/products/custom-iphone-case-3.jpg`,
  ],
  description:
    "Personalized iPhone case printed with your photo. Choose from 36 iPhone models, silicone or soft polycarbonate, a smooth or textured finish, and an optional magnetic wireless charger. Made to order and shipped free to the US, Canada, UK, EU, Norway, Switzerland, Iceland, and Liechtenstein.",
  sku: "custom-iphone-case",
  category: "Cell Phone Cases",
  brand: {
    "@type": "Brand",
    name: "customizephonecase",
  },
  offers: {
    "@type": "AggregateOffer",
    url: `${SITE_URL}${PRODUCT_PATH}`,
    priceCurrency: "USD",
    lowPrice: (BASE_PRICE / 100).toFixed(2),
    highPrice: (MAX_PRICE / 100).toFixed(2),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@type": "Organization",
      name: BUSINESS.legalName,
    },
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: "0.00",
        currency: "USD",
      },
      shippingDestination: SHIPPING_COUNTRY_CODES.map((country) => ({
        "@type": "DefinedRegion",
        addressCountry: country,
      })),
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 2,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 7,
          maxValue: 12,
          unitCode: "DAY",
        },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: SHIPPING_COUNTRY_CODES,
      returnPolicyCategory:
        "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: 30,
      returnMethod: "https://schema.org/ReturnByMail",
      returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
      refundType: "https://schema.org/FullRefund",
      merchantReturnLink: `${SITE_URL}/refund-policy`,
    },
  },
};

const features = [
  {
    icon: ImageUp,
    title: "Your photo, printed sharp",
    description:
      "High-resolution printing brings out the detail in portraits, pets, landscapes, and everyday moments.",
  },
  {
    icon: Palette,
    title: "Two materials, two finishes",
    description:
      "Choose flexible silicone or slim, scratch-resistant polycarbonate, with a smooth or textured finish.",
  },
  {
    icon: Smartphone,
    title: "Made for 36 iPhone models",
    description:
      "From iPhone X to iPhone 18 Pro Max, each case is produced for your exact model with precise cutouts.",
  },
  {
    icon: RefreshCw,
    title: "30-day returns",
    description:
      "Unused cases can be returned within 30 days. If your case arrives defective, damaged, or incorrect, we replace it or refund you.",
  },
];

const pricingRows = [
  {
    label: "Custom iPhone case",
    detail: "Silicone case, smooth finish, and your photo",
    price: formatPrice(BASE_PRICE / 100),
  },
  {
    label: "Soft polycarbonate",
    detail: "Slim, rigid, and scratch-resistant",
    price: `+ ${formatPrice(PRODUCT_PRICES.material.polycarbonate / 100)}`,
  },
  {
    label: "Textured finish",
    detail: "Soft, grippy feel with a matte look",
    price: `+ ${formatPrice(PRODUCT_PRICES.finish.textured / 100)}`,
  },
  {
    label: "Magnetic wireless charger",
    detail: "Wireless charger shipped with your case",
    price: `+ ${formatPrice(PRODUCT_PRICES.accessories.magsafeCharger / 100)}`,
  },
];

const steps = [
  {
    title: "Upload your photo",
    description:
      "Choose a photo from your phone or computer. A sharp, well-lit image works best.",
  },
  {
    title: "Design your case",
    description:
      "Pick your iPhone model, material, finish, and optional magnetic wireless charger. Position your photo exactly how you want it.",
  },
  {
    title: "We print and ship",
    description:
      "Your case is made to order and shipped free. Most orders arrive within 7–14 business days.",
  },
];

const faqs = [
  {
    question: "Which iPhone models do you support?",
    answer:
      "We currently offer 36 iPhone models, from iPhone X and iPhone XR through iPhone 18, iPhone 18 Pro, iPhone 18 Pro Max, iPhone Air, and the iPhone 17 family. You choose your exact model while designing your case.",
  },
  {
    question: "How much does a custom case cost?",
    answer:
      "The base case is $29.99. Soft polycarbonate adds $8, a textured finish adds $4, and the optional magnetic wireless charger adds $15. The most expensive configuration is $56.99, and standard shipping is always free.",
  },
  {
    question: "Can I use any photo?",
    answer:
      "You can use JPG, PNG, or HEIC photos that you own or have permission to use. For the best print, choose a sharp, well-lit image with the subject clearly visible. Very dark, blurry, or low-resolution photos may not print well.",
  },
  {
    question: "When will my case arrive?",
    answer:
      "Every case is made to order. Most orders arrive within 7–14 business days from the date you order, including production time. We ship free to the US, Canada, UK, EU, Norway, Switzerland, Iceland, and Liechtenstein.",
  },
  {
    question: "What if I need to return it?",
    answer:
      "You can request a return within 30 days of delivery. Unused cases can be returned for a refund, and you pay return shipping for change-of-mind returns. If the case is defective, damaged in transit, or not what you ordered, we cover return shipping and make it right.",
  },
  {
    question: "Is the case compatible with wireless charging?",
    answer:
      "Yes. Wireless charging works on supported iPhone models. If you select the optional magnetic wireless charger add-on (compatible with MagSafe iPhones), the charger is shipped together with your case.",
  },
];

const ProductPage = () => {
  return (
    <div className="bg-slate-50 grainy-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <MaxWidthWrapper className="pb-20 pt-8 sm:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500"
        >
          <Link href="/" className="transition-colors hover:text-gray-900">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Products</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-gray-900">Custom iPhone Case</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <ProductGallery />

          <div className="lg:pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
                In stock · made to order
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-700 ring-1 ring-gray-200">
                <Truck className="h-3.5 w-3.5 text-green-600" />
                Free shipping
              </span>
            </div>

            <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Custom iPhone Case
            </h1>

            <p className="mt-4 text-lg leading-8 text-zinc-700">
              Turn a photo you love into a durable, made-to-order iPhone case.
              Pick your model, choose the material and finish, and we will print
              your image in crisp, lasting detail.
            </p>

            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-end gap-x-2">
                <span className="pb-1 text-lg font-medium text-zinc-600">
                  From
                </span>
                <span className="text-4xl font-bold tracking-tight text-gray-900">
                  {formatPrice(BASE_PRICE / 100)}
                </span>
              </div>
              <p className="mt-1 text-sm leading-6 text-zinc-600">
                Base configuration: silicone case with a smooth finish.
                Optional upgrades are shown before payment. Free standard
                shipping is included.
              </p>

              <Link
                href="/configure/upload"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "mt-4 h-11 w-full bg-green-600 text-base text-white hover:bg-green-700",
                })}
              >
                Customize your case
                <ArrowRight className="ml-1.5 h-5 w-5" />
              </Link>

              <div className="mt-3 text-center">
                <Link
                  href="#pricing"
                  className="text-sm font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 transition-colors hover:decoration-green-700"
                >
                  See materials &amp; pricing
                </Link>
              </div>

              <div className="mt-5 grid gap-2 border-t border-gray-100 pt-4 text-sm text-zinc-600 sm:grid-cols-3">
                <Link
                  href="/shipping"
                  className="flex items-center gap-1.5 transition-colors hover:text-gray-900"
                >
                  <Truck className="h-4 w-4 text-green-600" />
                  Free shipping
                </Link>
                <Link
                  href="/refund-policy"
                  className="flex items-center gap-1.5 transition-colors hover:text-gray-900"
                >
                  <RefreshCw className="h-4 w-4 text-green-600" />
                  30-day returns
                </Link>
                <Link
                  href="/refund-policy"
                  className="flex items-center gap-1.5 transition-colors hover:text-gray-900"
                >
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                  Defect replacement
                </Link>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 text-sm text-zinc-700">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                Choose silicone or soft polycarbonate
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                Smooth or textured finish, with precise camera cutouts
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                Optional magnetic wireless charger add-on
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                Made to order and shipped within 7–14 business days
              </li>
            </ul>

            <p className="mt-5 text-sm text-zinc-500">
              Fits 36 iPhone models, from iPhone X to iPhone 18 Pro Max.
            </p>

            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-5 text-zinc-500">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-green-600" />
              Secure checkout with Stripe · SSL/TLS encrypted · Visa,
              Mastercard, American Express, and Discover
            </p>

            <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4 text-xs leading-5 text-zinc-600">
              <p className="font-semibold text-gray-900">
                Sold by {BUSINESS.legalName}
              </p>
              <p className="mt-1">
                {BUSINESS.address.line1}, {BUSINESS.address.city},{" "}
                {BUSINESS.address.region} {BUSINESS.address.postalCode},{" "}
                {BUSINESS.address.countryName}. Questions? Email{" "}
                <a
                  href={`mailto:${BUSINESS.supportEmail}`}
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  {BUSINESS.supportEmail}
                </a>
                {BUSINESS.phone && BUSINESS.phoneHref ? (
                  <>
                    {" "}
                    or call{" "}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                    >
                      {BUSINESS.phone}
                    </a>
                  </>
                ) : null}
                .{" "}
                <Link
                  href="/about"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  About us
                </Link>{" "}
                ·{" "}
                <Link
                  href="/contact"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  Contact support
                </Link>
              </p>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>

      <section className="border-y border-gray-200 bg-white py-16 sm:py-20">
        <MaxWidthWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
              Why customizephonecase
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Made to look good. Built to last.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              A phone case should protect your phone and show off the photos
              that matter to you. Every case is printed and finished to order.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-200 bg-slate-50 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      <section id="pricing" className="py-16 sm:py-20">
        <MaxWidthWrapper>
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                Pricing
              </p>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-base leading-7 text-zinc-600">
                Start with the base case at {formatPrice(BASE_PRICE / 100)} and
                add only the options you want. No hidden fees, and standard
                shipping is always free.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="divide-y divide-gray-100">
                {pricingRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-6 px-5 py-4 sm:px-6"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{row.label}</p>
                      <p className="mt-0.5 text-sm text-zinc-500">
                        {row.detail}
                      </p>
                    </div>
                    <p className="shrink-0 font-semibold text-gray-900">
                      {row.price}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-gray-200 bg-slate-50 px-5 py-4 sm:px-6">
                <p className="font-semibold text-gray-900">
                  Maximum configuration
                </p>
                <p className="font-bold text-gray-900">
                  {formatPrice(MAX_PRICE / 100)}
                </p>
              </div>
            </div>

            <p className="mt-4 text-center text-xs leading-5 text-zinc-500">
              Prices are in USD. Applicable sales tax is calculated at checkout
              where required. See{" "}
              <Link
                href="/shipping"
                className="underline decoration-gray-300 underline-offset-2 hover:text-gray-700"
              >
                shipping
              </Link>{" "}
              and{" "}
              <Link
                href="/refund-policy"
                className="underline decoration-gray-300 underline-offset-2 hover:text-gray-700"
              >
                returns
              </Link>{" "}
              for details.
            </p>

            <div className="mt-8 text-center">
              <Link
                href="/configure/upload"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-11 bg-green-600 px-8 text-base text-white hover:bg-green-700",
                })}
              >
                Customize your case
                <ArrowRight className="ml-1.5 h-5 w-5" />
              </Link>
            </div>
          </div>
        </MaxWidthWrapper>
      </section>

      <section
        id="how-it-works"
        className="border-y border-gray-200 bg-slate-100 grainy-dark py-16 sm:py-20"
      >
        <MaxWidthWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
              How it works
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              From photo to pocket in three steps
            </h2>
          </div>

          <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-center text-sm text-zinc-600">
            Most orders arrive within 7–14 business days.{" "}
            <Link
              href="/shipping"
              className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
            >
              Read our shipping policy
            </Link>
            .
          </p>
        </MaxWidthWrapper>
      </section>

      <section id="faq" className="py-16 sm:py-20">
        <MaxWidthWrapper>
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                FAQ
              </p>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Questions, answered
              </h2>
            </div>

            <div className="mt-8 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              {faqs.map((faq) => (
                <details key={faq.question} className="group px-5 py-4 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-gray-900 [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 shrink-0 text-zinc-500 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-zinc-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <p className="mt-6 text-center text-sm text-zinc-600">
              Still have a question?{" "}
              <Link
                href="/contact"
                className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
              >
                Contact our support team
              </Link>
              .
            </p>
          </div>
        </MaxWidthWrapper>
      </section>

      <section className="pb-20">
        <MaxWidthWrapper>
          <div className="overflow-hidden rounded-3xl bg-gray-900 px-6 py-12 text-center sm:px-12">
            <Sparkles className="mx-auto h-6 w-6 text-green-400" />
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your favorite photo. Your everyday case.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-zinc-300">
              Upload a photo, choose your iPhone model and finish, and we will
              print it on a case made to last.
            </p>
            <Link
              href="/configure/upload"
              className={buttonVariants({
                size: "lg",
                className:
                  "mt-6 h-11 bg-green-600 px-8 text-base text-white hover:bg-green-500",
              })}
            >
              Customize your case
              <ArrowRight className="ml-1.5 h-5 w-5" />
            </Link>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="h-3.5 w-3.5 text-green-400" />
                Free shipping
              </span>
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="h-3.5 w-3.5 text-green-400" />
                30-day returns
              </span>
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="h-3.5 w-3.5 text-green-400" />
                Defect replacement
              </span>
            </p>
          </div>
        </MaxWidthWrapper>
      </section>
    </div>
  );
};

export default ProductPage;
