import Link from "next/link";
import type { Metadata } from "next";
import {
  LegalList,
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/legal/LegalPage";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Cookie Policy | customizephonecase",
  description:
    "How customizephonecase uses cookies and local storage, and how you can control them.",
  path: "/cookies",
});

const CookiePolicyPage = () => {
  return (
    <LegalPage
      title="Cookie Policy"
      description="This policy explains the cookies and local storage we use, why we use them, and how you can control them."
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
          We use only the cookies needed to run the store and keep it secure.
          We do not currently use advertising, profiling, or third-party
          analytics cookies.
        </p>
        <LegalList>
          <li>
            <strong className="font-semibold text-gray-900">Account and sign-in cookies.</strong>{" "}
            Set by our authentication provider, Kinde, to keep you signed in,
            protect your session, and complete the login flow.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Checkout and fraud-prevention cookies.</strong>{" "}
            Stripe may set cookies during checkout to process payments securely,
            prevent fraud, and remember your checkout session. Stripe may also
            use cookies on its own domains.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Security and load-balancing cookies.</strong>{" "}
            Used by our hosting infrastructure to route requests, keep the site
            available, and protect it from abuse.
          </li>
        </LegalList>
        <p>
          These cookies are strictly necessary for the website to work. We do
          not use them to build advertising profiles or track you across other
          websites.
        </p>
      </LegalSection>

      <LegalSection title="3. Local storage">
        <p>
          If you create a design while signed out, we store a configuration
          identifier in your browser’s local storage so we can bring you back to
          your design after you sign in. This is not a cookie and is not sent to
          us automatically, but it is stored on your device. You can clear it
          through your browser settings. Clearing it may mean your saved design
          is no longer linked to your browser.
        </p>
      </LegalSection>

      <LegalSection title="4. Third-party services">
        <p>
          Kinde and Stripe may set cookies as part of the services they provide
          to us. Their use of cookies is governed by their own privacy and
          cookie policies. We do not control cookies set by third parties on
          their own websites, and we do not receive advertising profiles from
          them.
        </p>
        <p>
          For more information about how we handle personal information, see
          our{" "}
          <Link href="/privacy" className={legalLinkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="5. Managing cookies">
        <p>
          Most browsers let you block, delete, or receive alerts about cookies.
          The controls are usually in the “Settings,” “Privacy,” or “Security”
          menu. You can also clear local storage from your browser settings.
        </p>
        <p>
          If you block or delete essential cookies, you may not be able to sign
          in, complete checkout, or use parts of the website. Because we only
          use essential cookies, we do not show a cookie consent banner for
          optional tracking. If we introduce optional cookies in the future, we
          will update this policy and request consent where required.
        </p>
      </LegalSection>

      <LegalSection title="6. Changes to this policy">
        <p>
          We may update this policy if our use of cookies changes. The updated
          version will be posted here.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact us">
        <p>
          Questions about cookies? Email{" "}
          <a href="mailto:support@keyversely.com" className={legalLinkClass}>
            support@keyversely.com
          </a>{" "}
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
