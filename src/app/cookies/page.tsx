import Link from "next/link";
import type { Metadata } from "next";
import {
  LegalList,
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/legal/LegalPage";
import { BUSINESS } from "@/config/business";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Cookie Policy | customizephonecase",
  description:
    "How customizephonecase uses cookies and local storage, including Google Analytics and Google Ads measurement, and how you can control them.",
  path: "/cookies",
});

const CookiePolicyPage = () => {
  return (
    <LegalPage
      title="Cookie Policy"
      description="This policy explains the cookies and local storage we use, why we use them, and how you can control them."
      lastUpdated={BUSINESS.lastUpdated}
    >
      <LegalSection title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a
          website. They help a site remember you between pages and keep secure
          features working. We also use browser local storage, which works
          similarly but can hold a little more information and is not sent with
          every request.
        </p>
      </LegalSection>

      <LegalSection title="2. Cookies we use">
        <p>
          We use strictly necessary cookies to run the store and keep it secure,
          and we use Google Analytics 4 and Google Ads conversion measurement to
          understand how visitors use our website and to measure the performance
          of our advertising.
        </p>
        <LegalList>
          <li>
            <strong className="font-semibold text-gray-900">
              Account and sign-in cookies (essential).
            </strong>{" "}
            Set by our authentication provider, Kinde, to keep you signed in,
            protect your session, and complete the login flow.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">
              Checkout and fraud-prevention cookies (essential).
            </strong>{" "}
            Stripe may set cookies during checkout to process payments securely,
            prevent fraud, and remember your checkout session. Stripe may also
            use cookies on its own domains.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">
              Security and load-balancing cookies (essential).
            </strong>{" "}
            Used by our hosting infrastructure to route requests, keep the site
            available, and protect it from abuse.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">
              Analytics and advertising measurement cookies (Google).
            </strong>{" "}
            Set by Google Analytics 4 and Google Ads (for example{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-[13px]">
              _ga
            </code>
            ,{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-[13px]">
              _ga_*
            </code>
            ,{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-[13px]">
              _gcl_au
            </code>
            ) to collect information such as pages viewed, approximate location
            derived from IP address, device and browser information, referring
            site, and purchase or conversion events. In our configuration, IP
            anonymization is enabled and Google signals and ad personalization
            signals are disabled.
          </li>
        </LegalList>
        <p>
          We do not sell your personal information, and we do not use these
          tools to build advertising profiles or serve personalized ads. Our
          essential cookies are required for the store to work; the Google
          analytics and advertising measurement cookies help us understand site
          usage and measure ad conversions.
        </p>
      </LegalSection>

      <LegalSection title="3. Local storage">
        <p>
          If you create a design while signed out, we store a configuration
          identifier in your browser&apos;s local storage so we can bring you
          back to your design after you sign in. This is not a cookie and is not
          sent to us automatically, but it is stored on your device. You can
          clear it through your browser settings. Clearing it may mean your
          saved design is no longer linked to your browser.
        </p>
      </LegalSection>

      <LegalSection title="4. Third-party services">
        <p>
          Kinde, Stripe, and Google may set cookies as part of the services they
          provide to us. Their use of cookies is governed by their own privacy
          and cookie policies. We do not control cookies set by third parties on
          their own domains. Google&apos;s privacy policy is available at{" "}
          <a
            href="https://policies.google.com/privacy"
            className={legalLinkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            policies.google.com/privacy
          </a>
          .
        </p>
        <p>
          For more information about how we handle personal information, see our{" "}
          <Link href="/privacy" className={legalLinkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="5. Managing cookies">
        <p>
          Most browsers let you block, delete, or receive alerts about cookies.
          The controls are usually in the &ldquo;Settings,&rdquo;
          &ldquo;Privacy,&rdquo; or &ldquo;Security&rdquo; menu. You can also
          clear local storage from your browser settings.
        </p>
        <p>
          To limit Google Analytics and Google Ads measurement, you can use the{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            className={legalLinkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Google Analytics opt-out browser add-on
          </a>{" "}
          and{" "}
          <a
            href="https://adssettings.google.com"
            className={legalLinkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Google Ads Settings
          </a>
          , or block third-party cookies in your browser. If you block or delete
          essential cookies, you may not be able to sign in, complete checkout,
          or use parts of the website.
        </p>
        <p>
          Questions about cookies or a request relating to your personal
          information? Email{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="6. Changes to this policy">
        <p>
          We may update this policy if our use of cookies changes. The updated
          version will be posted on this page with a new last-updated date.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact us">
        <p>
          Questions about cookies? Email{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>
          {BUSINESS.phone && BUSINESS.phoneHref ? (
            <>
              {" "}
              or call{" "}
              <a href={BUSINESS.phoneHref} className={legalLinkClass}>
                {BUSINESS.phone}
              </a>
            </>
          ) : null}{" "}
          or use our{" "}
          <Link href="/contact" className={legalLinkClass}>
            contact page
          </Link>
          . Our postal address is Keyversely LLC, 63 N Burritt Ave, Rm 1180,
          Buffalo, WY 82834, United States.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default CookiePolicyPage;
