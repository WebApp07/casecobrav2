import Link from "next/link";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Package, Phone } from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { BUSINESS } from "@/config/business";
import { constructMetadata } from "@/lib/utils";
import { legalLinkClass } from "@/components/legal/LegalPage";
import ContactForm from "./ContactForm";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us | customizephonecase",
  description:
    "Contact Keyversely LLC for help with an order, custom design, shipping, or return. Email support@customizephonecase.com (preferred), call +1 307 785 6160, or use our contact form.",
  path: "/contact",
});

const ContactPage = () => {
  return (
    <div className="bg-slate-50 grainy-light">
      <MaxWidthWrapper className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              We’re here to help
            </h1>
            <p className="mt-4 text-lg leading-8 text-zinc-700">
              Questions about an order, a custom design, shipping, or a return?
              Send us a message or email us directly. We reply to most messages
              within 1–2 business days.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Mail className="h-4 w-4 text-green-600" />
                  Email us
                </div>
                <a
                  href="mailto:support@customizephonecase.com"
                  className="mt-3 inline-block text-base font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 transition-colors hover:decoration-green-700"
                >
                  support@customizephonecase.com
                </a>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Preferred contact method: Email. The fastest way to reach us.
                  Include your order number if your question is about an
                  existing order.
                </p>
              </div>

              {BUSINESS.phone && BUSINESS.phoneHref ? (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <Phone className="h-4 w-4 text-green-600" />
                    Call us
                  </div>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-3 inline-block text-base font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 transition-colors hover:decoration-green-700"
                  >
                    {BUSINESS.phone}
                  </a>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {BUSINESS.supportHours}. {BUSINESS.responseTime}
                  </p>
                </div>
              ) : null}

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <MapPin className="h-4 w-4 text-green-600" />
                  Business details
                </div>
                <address className="mt-3 text-sm not-italic leading-6 text-zinc-700">
                  {BUSINESS.legalName}
                  <br />
                  {BUSINESS.address.line1}
                  <br />
                  {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
                  {BUSINESS.address.postalCode}
                  <br />
                  {BUSINESS.address.countryName}
                </address>
                <p className="mt-3 text-xs leading-5 text-zinc-500">
                  This is our business address, not a returns center. Please
                  request return instructions before shipping anything to us.{" "}
                  <Link href="/about" className={legalLinkClass}>
                    Learn more about us
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Clock className="h-4 w-4 text-green-600" />
                  Response times
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-700">
                  Preferred contact method: {BUSINESS.preferredContactMethod}.{" "}
                  {BUSINESS.supportHours}. {BUSINESS.responseTime} Messages
                  about damaged or incorrect orders are prioritized.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Package className="h-4 w-4 text-green-600" />
                  Before you write
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-700">
                  <li>
                    Delivery times and costs:{" "}
                    <Link href="/shipping" className={legalLinkClass}>
                      Shipping Policy
                    </Link>
                  </li>
                  <li>
                    Returns and refunds:{" "}
                    <Link href="/refund-policy" className={legalLinkClass}>
                      Refund &amp; Returns Policy
                    </Link>
                  </li>
                  <li>
                    Using the site and placing orders:{" "}
                    <Link href="/terms" className={legalLinkClass}>
                      Terms &amp; Conditions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
              <h2 className="text-xl font-semibold tracking-tight text-gray-900">
                Send us a message
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                Fill in the form and we will get back to you by email. All
                fields are required except the order number.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
};

export default ContactPage;
