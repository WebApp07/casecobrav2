import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS } from "@/config/business";
import { legalLinkClass } from "@/components/legal/LegalPage";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "About Us | customizephonecase",
  description:
    "customizephonecase is the custom photo phone case brand of Keyversely LLC, a Wyoming limited liability company. Learn who we are, how our made-to-order cases work, and how to reach us.",
  path: "/about",
});

const facts = [
  "36 iPhone models, from iPhone X and iPhone XR through the iPhone 18 and iPhone 17 families",
  "Flexible silicone or slim, scratch-resistant soft polycarbonate",
  "Smooth or textured finish, with an optional magnetic wireless charger add-on",
  "Made to order with your photo and printed in high resolution",
  "Free standard shipping to 34 countries in North America and Europe",
  "30-day returns on unused cases, and a replacement or refund if a case arrives defective or incorrect",
];

const AboutPage = () => {
  return (
    <div className="bg-slate-50 grainy-light">
      <MaxWidthWrapper className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
            About customizephonecase
          </p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Custom photo phone cases, made to order by a real company
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-700">
            customizephonecase is the custom phone case brand of{" "}
            {BUSINESS.legalName}, a {BUSINESS.legalEntityType} based in the
            United States. We turn your favorite photo into a durable,
            made-to-order iPhone case and ship it directly to your door.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/products/custom-iphone-case"
              className={buttonVariants({
                size: "lg",
                className: "h-11 bg-green-600 text-base text-white hover:bg-green-700",
              })}
            >
              View the custom iPhone case
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "h-11 text-base",
              })}
            >
              Contact support
            </Link>
          </div>

          <section className="mt-14 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              What we make
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-zinc-700">
              Every case starts with a photo you own or have permission to use.
              You upload it, choose your exact iPhone model, material, and
              finish, preview the design on screen, and place your order. We
              print the case to order and ship it with tracking when available.
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-7 text-zinc-700">
              {facts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-green-600" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-gray-900">
                Secure checkout
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Payments are processed by Stripe over an SSL/TLS-encrypted
                connection. We accept Visa, Mastercard, American Express, and
                Discover, and we never store your full card number.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <Truck className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-gray-900">
                Clear shipping
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Standard shipping is free to the United States, Canada, the
                United Kingdom, all EU countries, Norway, Switzerland, Iceland,
                and Liechtenstein. Most orders arrive within 7–14 business days.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <RefreshCw className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-gray-900">
                Fair returns
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Request a return on an unused case within 30 days of delivery.
                You pay return shipping for change-of-mind returns; we cover it
                and replace or refund the case if it arrives defective, damaged,
                or incorrect.
              </p>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              How ordering works
            </h2>
            <ol className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                {
                  title: "1. Upload your photo",
                  text: "Choose a sharp, well-lit PNG, JPG, or JPEG photo that you own.",
                },
                {
                  title: "2. Design your case",
                  text: "Pick your iPhone model, silicone or polycarbonate, smooth or textured finish, and any add-ons. Preview the case before you pay.",
                },
                {
                  title: "3. We print and ship",
                  text: "Your case is made to order and shipped free. Most orders arrive within 7–14 business days, with tracking when available.",
                },
              ].map((step) => (
                <li key={step.title}>
                  <h3 className="text-base font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-6 text-zinc-600">
              Want the details? Read our{" "}
              <Link href="/shipping" className={legalLinkClass}>
                Shipping Policy
              </Link>
              ,{" "}
              <Link href="/refund-policy" className={legalLinkClass}>
                Refund &amp; Returns Policy
              </Link>
              , and{" "}
              <Link href="/terms" className={legalLinkClass}>
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </section>

          <section className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Business and contact information
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div className="space-y-3 text-[15px] leading-7 text-zinc-700">
                <p className="font-semibold text-gray-900">
                  {BUSINESS.legalName}
                </p>
                <p className="text-sm text-zinc-600">
                  {BUSINESS.legalEntityType} · Brand: {BUSINESS.brandName}
                </p>
                <p className="flex items-start gap-2.5 text-sm leading-6">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-green-600" />
                  <span>
                    {BUSINESS.address.line1}
                    <br />
                    {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
                    {BUSINESS.address.postalCode}
                    <br />
                    {BUSINESS.address.countryName}
                  </span>
                </p>
                <p className="text-xs leading-5 text-zinc-500">
                  This is our business mailing address, not a returns center.
                  Please request return instructions before shipping anything to
                  us.
                </p>
              </div>
              <div className="space-y-3 text-sm leading-6 text-zinc-700">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-green-600" />
                  <a
                    href={`mailto:${BUSINESS.supportEmail}`}
                    className={legalLinkClass}
                  >
                    {BUSINESS.supportEmail}
                  </a>
                </p>
                {BUSINESS.phone && BUSINESS.phoneHref ? (
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-green-600" />
                    <a href={BUSINESS.phoneHref} className={legalLinkClass}>
                      {BUSINESS.phone}
                    </a>
                  </p>
                ) : null}
                <p>
                  <span className="font-medium text-gray-900">
                    Preferred contact method:
                  </span>{" "}
                  {BUSINESS.preferredContactMethod}
                </p>
                <p>
                  <span className="font-medium text-gray-900">
                    Support hours:
                  </span>{" "}
                  {BUSINESS.supportHours}. {BUSINESS.responseTime}
                </p>
                <p>
                  <Link href="/contact" className={legalLinkClass}>
                    Contact form
                  </Link>{" "}
                  ·{" "}
                  <Link href="/refund-policy" className={legalLinkClass}>
                    Returns
                  </Link>{" "}
                  ·{" "}
                  <Link href="/privacy" className={legalLinkClass}>
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </div>
          </section>
        </div>
      </MaxWidthWrapper>
    </div>
  );
};

export default AboutPage;
