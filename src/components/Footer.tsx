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

        <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Keyversely LLC. All rights
              reserved.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              customizephonecase is a brand of Keyversely LLC.{" "}
              <a
                href="mailto:support@keyversely.com"
                className="underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-600"
              >
                support@keyversely.com
              </a>
            </p>
          </div>

          <nav
            aria-label="Policies and support"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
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
      </MaxWidthWrapper>
    </footer>
  );
};

export default Footer;
