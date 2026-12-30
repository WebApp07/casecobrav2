import Link from "next/link";
import MaxWidthWrapper from "./MaxWidthWrapper";
import { BUSINESS } from "@/config/business";

const footerLinks = [
  { label: "Shipping", href: "/shipping" },
  { label: "Refund & Returns", href: "/refund-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="bg-white relative">
      <MaxWidthWrapper>
        <div className="border-t border-gray-200" />

        <div className="grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="font-semibold text-gray-900">
              customize
              <span className="text-green-600">phonecase</span>
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Custom phone cases made to order from your photos.
            </p>

            <p className="mt-5 text-sm font-semibold text-gray-900">
              {BUSINESS.legalName}
            </p>
            <address className="mt-1 text-sm not-italic leading-6 text-muted-foreground">
              {BUSINESS.address.line1}
              <br />
              {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
              {BUSINESS.address.postalCode}
              <br />
              {BUSINESS.address.countryName}
            </address>
            <div className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
              <a
                href={`mailto:${BUSINESS.supportEmail}`}
                className="inline-block underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-600"
              >
                {BUSINESS.supportEmail}
              </a>
              {BUSINESS.phone && BUSINESS.phoneHref ? (
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-block underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-600"
                >
                  {BUSINESS.phone}
                </a>
              ) : null}
              <span className="text-xs leading-5 text-slate-500">
                Support: {BUSINESS.supportHours}
              </span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">Shop</p>
            <nav aria-label="Shop" className="mt-3 flex flex-col gap-2">
              <Link
                href="/products/custom-iphone-case"
                className="text-sm text-muted-foreground transition-colors hover:text-gray-600"
              >
                Custom iPhone Case
              </Link>
              <Link
                href="/configure/upload"
                className="text-sm text-muted-foreground transition-colors hover:text-gray-600"
              >
                Design your case
              </Link>
              <Link
                href="/about"
                className="text-sm text-muted-foreground transition-colors hover:text-gray-600"
              >
                About Us
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">
              Policies &amp; support
            </p>
            <nav
              aria-label="Policies and support"
              className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2"
            >
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-gray-600"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="border-t border-gray-200 py-5">
          <p className="text-xs leading-5 text-muted-foreground">
            Secure checkout powered by Stripe on an SSL/TLS-encrypted
            connection. We accept Visa, Mastercard, American Express, and
            Discover. Prices are in USD.
          </p>
        </div>

        <div className="border-t border-gray-200 py-5">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {BUSINESS.legalName}. All rights
            reserved. customizephonecase is a brand of {BUSINESS.legalName}, a{" "}
            {BUSINESS.legalEntityType}.
          </p>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
};

export default Footer;
