import Link from "next/link";
import MaxWidthWrapper from "./MaxWidthWrapper";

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
              Keyversely LLC
            </p>
            <address className="mt-1 text-sm not-italic leading-6 text-muted-foreground">
              63 N Burritt Ave, Rm 1180
              <br />
              Buffalo, WY 82834
              <br />
              United States
            </address>
            <a
              href="mailto:support@keyversely.com"
              className="mt-2 inline-block text-sm text-muted-foreground underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-600"
            >
              support@keyversely.com
            </a>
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
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Keyversely LLC. All rights
            reserved. customizephonecase is a brand of Keyversely LLC.
          </p>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
};

export default Footer;
