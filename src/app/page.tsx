/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import { ExampleDesigns } from "@/components/ExampleDesigns";
import { Icons } from "@/components/Icons";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Phone from "@/components/Phone";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/config/business";
import { constructMetadata } from "@/lib/utils";
import {
  ArrowRight,
  Building2,
  Check,
  CreditCard,
  FileText,
  ImageUp,
  Palette,
  RefreshCw,
  Smartphone,
  Truck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = constructMetadata({ path: "/" });

const highlights = [
  {
    icon: ImageUp,
    title: "Your photo, printed sharp",
    description:
      "High-resolution printing keeps portraits, pets, and favorite places crisp and detailed.",
  },
  {
    icon: Smartphone,
    title: "Made for 36 iPhone models",
    description:
      "From iPhone X to iPhone 18 Pro Max, every case is produced for your exact model with precise cutouts.",
  },
  {
    icon: Palette,
    title: "Silicone or polycarbonate",
    description:
      "Choose flexible silicone or a slim, scratch-resistant shell, with a smooth or textured finish.",
  },
  {
    icon: RefreshCw,
    title: "Free shipping & 30-day returns",
    description:
      "Standard shipping is free, and unused cases can be returned within 30 days. Return shipping for change-of-mind returns is paid by the customer.",
  },
];

const faqs = [
  {
    question: "What kind of photo works best for a custom case?",
    answer:
      "A sharp, well-lit JPG, PNG, or HEIC photo works best. Pick an image where the subject is clear and not too dark, blurry, or low-resolution.",
  },
  {
    question: "Can I preview my case before ordering?",
    answer:
      "Yes. After you upload your photo, you can position it on your chosen iPhone model and see a live preview before you check out.",
  },
  {
    question: "How long will my custom iPhone case take to arrive?",
    answer:
      "Every case is made to order. Most orders arrive within 7–14 business days, including production time, and standard shipping is free.",
  },
  {
    question: "Which iPhone models do you support?",
    answer:
      "We support 36 iPhone models, from iPhone X and iPhone XR through iPhone 18, iPhone 18 Pro, iPhone 18 Pro Max, iPhone Air, and the iPhone 17 family.",
  },
  {
    question: "Can I return a personalized phone case?",
    answer:
      "Unused cases can be returned within 30 days. If your case arrives defective, damaged, or incorrect, we replace it or refund you.",
  },
  {
    question: "Do you ship outside the United States?",
    answer:
      "Yes. We ship free to the US, Canada, the UK, all EU countries, Norway, Switzerland, Iceland, and Liechtenstein.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <div className="bg-slate-50 grainy-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section>
        <MaxWidthWrapper className="pb-24 pt-10 lg:grid lg:grid-cols-3 sm:pb-32 lg:gap-x-0 xl:gap-x-8 lg:pt-24 xl:pt-32 lg:pb-52">
          <div className="col-span-2 px-6 lg:px-0 lg:pt-4">
            <div className="relative mx-auto text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="absolute w-28 left-0 -top-20 hidden lg:block">
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t via-slate-50/50 from-slate-50 h-28" />
                <img
                  src="/snake-1.png"
                  className="w-full"
                  alt=""
                  aria-hidden="true"
                />
              </div>
              <h1 className="relative w-fit tracking-tight text-balance mt-16 font-bold !leading-tight text-gray-900 text-5xl md:text-6xl lg:text-7xl">
                Your Image on a{" "}
                <span className="bg-green-600 px-2 text-white">Custom</span>{" "}
                Phone Case
              </h1>
              <p className="mt-8 text-lg lg:pr-10 max-w-prose text-center lg:text-left text-balance md:text-wrap">
                Capture your favorite memories with your own,{" "}
                <span className="font-semibold">one-of-one</span> phone case.
                customizephonecase allows you to protect your memories, not just
                your phone case.
              </p>

              <ul className="mt-8 space-y-2 text-left font-medium flex flex-col items-center sm:items-start">
                <div className="space-y-2">
                  <li className="flex gap-1.5 items-center text-left">
                    <Check className="h-5 w-5 shrink-0 text-green-600" />
                    High-quality, durable material
                  </li>
                  <li className="flex gap-1.5 items-center text-left">
                    <Check className="h-5 w-5 shrink-0 text-green-600" />
                    Silicone or polycarbonate options
                  </li>
                  <li className="flex gap-1.5 items-center text-left">
                    <Check className="h-5 w-5 shrink-0 text-green-600" />
                    Modern iPhone models supported
                  </li>
                </div>
              </ul>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-zinc-700 sm:justify-start">
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-green-600" />
                  Made to order
                </span>
                <span className="flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-green-600" />
                  Free shipping
                </span>
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="h-4 w-4 text-green-600" />
                  30-day returns
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-full lg:col-span-1 w-full flex justify-center px-8 sm:px-16 md:px-0 mt-32 lg:mx-0 lg:mt-20 h-fit">
            <div className="relative md:max-w-xl">
              <img
                src="/your-image.png"
                className="absolute w-40 lg:w-52 left-56 -top-20 select-none hidden sm:block lg:hidden xl:block"
                alt=""
                aria-hidden="true"
              />
              <img
                src="/line.png"
                className="absolute w-20 -left-6 -bottom-6 select-none"
                alt=""
                aria-hidden="true"
              />
              <Phone
                className="w-64"
                imgSrc="/testimonials/1.jpg"
                alt="Example custom iPhone case printed with a personal photo"
              />
            </div>
          </div>
        </MaxWidthWrapper>
      </section>

      {/* design examples section */}
      <section className="bg-slate-100 grainy-dark py-24">
        <MaxWidthWrapper className="flex flex-col items-center gap-12 sm:gap-16">
          <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6">
            <h2 className="order-1 mt-2 tracking-tight text-center text-balance !leading-tight font-bold text-5xl md:text-6xl text-gray-900">
              See what you can{" "}
              <span className="relative px-2">
                create{" "}
                <Icons.underline className="hidden sm:block pointer-events-none absolute inset-x-0 -bottom-6 text-green-500" />
              </span>
            </h2>
            <img
              src="/snake-2.png"
              className="w-24 order-0 lg:order-2"
              alt=""
              aria-hidden="true"
            />
          </div>

          <p className="max-w-2xl text-center text-lg leading-8 text-zinc-600">
            Every case starts with a photo you love. These example designs show
            how your favorite moments can look on a custom case.
          </p>

          <ExampleDesigns />
        </MaxWidthWrapper>
      </section>

      <section className="border-y border-gray-200 bg-white py-16 sm:py-20">
        <MaxWidthWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
              Why customizephonecase
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              A photo gift they will actually use
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              A custom case turns a favorite photo into something practical. Pick
              your iPhone model and finish, and we print and ship your case made
              to order.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((highlight) => (
              <div
                key={highlight.title}
                className="rounded-2xl border border-gray-200 bg-slate-50 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <highlight.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-gray-900">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      <section className="border-t border-gray-200 bg-white py-16 sm:py-20">
        <MaxWidthWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
              Shop with confidence
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              A real store, clear policies, secure checkout
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              customizephonecase is operated by {BUSINESS.legalName}, a{" "}
              {BUSINESS.legalEntityType}. Here is exactly how ordering, payment,
              shipping, and support work.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <CreditCard className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">
                Secure payment
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Checkout is processed by Stripe over an SSL/TLS-encrypted
                connection. We accept Visa, Mastercard, American Express, and
                Discover, and we never store your full card number.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">
                Transparent policies
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Free standard shipping to 34 countries, estimated delivery in
                7–14 business days, and 30-day returns on unused cases. Read
                our{" "}
                <Link
                  href="/shipping"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  Shipping Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/refund-policy"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  Refund &amp; Returns Policy
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">
                Real business &amp; support
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {BUSINESS.legalName}
                <br />
                {BUSINESS.address.line1}
                <br />
                {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
                {BUSINESS.address.postalCode}, {BUSINESS.address.countryName}
                <br />
                <a
                  href={`mailto:${BUSINESS.supportEmail}`}
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  {BUSINESS.supportEmail}
                </a>
                {BUSINESS.phone && BUSINESS.phoneHref ? (
                  <>
                    <br />
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                    >
                      {BUSINESS.phone}
                    </a>
                  </>
                ) : null}
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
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
        </MaxWidthWrapper>
      </section>

      <section className="py-16 sm:py-20">
        <MaxWidthWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
              FAQ
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Custom photo case questions
            </h2>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-2">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-semibold text-gray-900">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-zinc-600">
            Want the full details?{" "}
            <Link
              href="/products/custom-iphone-case"
              className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
            >
              See the custom iPhone case page
            </Link>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
            >
              contact us
            </Link>
            .
          </p>
        </MaxWidthWrapper>
      </section>

      <section>
        <MaxWidthWrapper className="py-24">
          <div className="mb-12 px-6 lg:px-8">
            <div className="mx-auto max-w-2xl sm:text-center">
              <h2 className="order-1 mt-2 tracking-tight text-center text-balance !leading-tight font-bold text-5xl md:text-6xl text-gray-900">
                Upload your photo and get{" "}
                <span className="relative px-2 bg-green-600 text-white">
                  your own case
                </span>{" "}
                now
              </h2>
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="relative flex flex-col items-center md:grid grid-cols-2 gap-40">
              <img
                src="/arrow.png"
                className="absolute top-[25rem] md:top-1/2 -translate-y-1/2 z-10 left-1/2 -translate-x-1/2 rotate-90 md:rotate-0"
                alt=""
                aria-hidden="true"
              />

              <div className="relative h-80 md:h-full w-full md:justify-self-end max-w-sm rounded-xl bg-gray-900/5 ring-inset ring-gray-900/10 lg:rounded-2xl">
                <img
                  src="/horse.jpg"
                  className="rounded-md object-cover bg-white shadow-2xl ring-1 ring-gray-900/10 h-full w-full"
                  alt="Sample photo of a horse used to create a custom iPhone case"
                />
              </div>

              <Phone
                className="w-60"
                imgSrc="/horse_phone.jpg"
                alt="Custom iPhone case printed with a photo of a horse"
              />
            </div>
          </div>

          <ul className="mx-auto mt-12 max-w-prose sm:text-lg space-y-2 w-fit">
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              Choose silicone or soft polycarbonate
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              Scratch-resistant coating on the polycarbonate option
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              Wireless-charging compatible on supported iPhone models{" "}
            </li>
            <li className="w-fit">
              <Check className="h-5 w-5 text-green-600 inline mr-1.5" />
              30-day returns on unused cases
            </li>

            <div className="flex justify-center">
              <Link
                className={buttonVariants({
                  size: "lg",
                  className: "mx-auto mt-8",
                })}
                href="/configure/upload"
              >
                Create your case now <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </div>
          </ul>
        </MaxWidthWrapper>
      </section>
    </div>
  );
}
