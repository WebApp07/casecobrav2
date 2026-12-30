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
  title: "Privacy Policy | customizephonecase",
  description:
    "How Keyversely LLC collects, uses, and protects your personal information.",
  path: "/privacy",
});

const PrivacyPage = () => {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains what information Keyversely LLC collects, why we collect it, and the choices you have."
      lastUpdated={BUSINESS.lastUpdated}
    >
      <LegalSection title="1. Who we are">
        <p>
          Keyversely LLC (“Keyversely,” “we,” “us,” or “our”) operates the
          customizephonecase website and store. We are the controller of the
          personal information described in this policy.
        </p>
        <p>
          Keyversely LLC
          <br />
          63 N Burritt Ave, Rm 1180
          <br />
          Buffalo, WY 82834
          <br />
          United States
          <br />
          Email:{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>
          {BUSINESS.phone && BUSINESS.phoneHref ? (
            <>
              <br />
              Phone:{" "}
              <a href={BUSINESS.phoneHref} className={legalLinkClass}>
                {BUSINESS.phone}
              </a>
            </>
          ) : null}
        </p>
      </LegalSection>

      <LegalSection title="2. Information we collect">
        <p>We collect information you give us and information created when you use the store:</p>
        <LegalList>
          <li>
            <strong className="font-semibold text-gray-900">Account information.</strong>{" "}
            Your name, email address, and account identifier when you sign in
            through Kinde.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Order and shipping information.</strong>{" "}
            Your name, email address, shipping address, phone number (if you
            provide one), order contents, and order history.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Custom images.</strong>{" "}
            Photos or designs you upload to create a case, including the
            cropped version used for printing.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Payment information.</strong>{" "}
            Payments are processed by Stripe. We receive confirmation of
            payment and limited transaction details, but we do not store your
            full card number.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Communications.</strong>{" "}
            Messages you send us through the contact form, email, or support
            requests, and our replies.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Technical information.</strong>{" "}
            IP address, browser type, device information, pages visited, and
            basic server logs, plus cookies and local storage described in our{" "}
            <Link href="/cookies" className={legalLinkClass}>
              Cookie Policy
            </Link>
            .
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="3. How we use your information">
        <LegalList>
          <li>to create your account and let you sign in;</li>
          <li>to produce, print, and ship your custom case;</li>
          <li>to process payments and send order confirmations;</li>
          <li>to provide customer support and handle returns or refunds;</li>
          <li>to detect and prevent fraud, abuse, and security incidents;</li>
          <li>to comply with tax, accounting, and legal obligations;</li>
          <li>
            to improve our website, products, and checkout experience using
            aggregated or de-identified information; and
          </li>
          <li>to send service messages about your order or account.</li>
        </LegalList>
        <p>
          We do not sell your personal information, and we do not use your
          uploaded images for advertising or marketing.
        </p>
      </LegalSection>

      <LegalSection title="4. Legal bases for processing">
        <p>
          If you are in the European Economic Area, the United Kingdom, or
          Switzerland, we rely on the following legal bases:
        </p>
        <LegalList>
          <li>
            <strong className="font-semibold text-gray-900">Contract.</strong>{" "}
            To create your account, produce and deliver your order, and provide
            support.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Legitimate interests.</strong>{" "}
            To secure and improve our store, prevent fraud, and communicate
            about orders.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Legal obligation.</strong>{" "}
            To keep tax, accounting, and transaction records.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Consent.</strong>{" "}
            Where we ask for your permission, for example for optional
            communications. You may withdraw consent at any time.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="5. Who we share information with">
        <p>
          We share personal information only as needed to run the store and as
          described below:
        </p>
        <LegalList>
          <li>
            <strong className="font-semibold text-gray-900">Service providers.</strong>{" "}
            Kinde (account authentication), UploadThing (image hosting), Stripe
            (payments), Resend (transactional and contact email), Google
            (analytics and advertising conversion measurement), and our hosting
            and database providers.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Production and shipping partners.</strong>{" "}
            The information needed to print your design and deliver your order.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Professional advisers.</strong>{" "}
            Accountants, lawyers, and insurers where necessary.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Legal and safety.</strong>{" "}
            Authorities or other parties where required by law, to protect
            rights and safety, or to investigate fraud.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">Business transfers.</strong>{" "}
            A successor or buyer in connection with a merger, acquisition, or
            sale of assets, subject to appropriate safeguards.
          </li>
        </LegalList>
        <p>
          We require service providers to protect personal information and use
          it only for the services they provide to us.
        </p>
      </LegalSection>

      <LegalSection title="6. Cookies and local storage">
        <p>
          We use essential cookies and similar technologies to keep you signed
          in, secure checkout, remember your design while you sign in, and
          operate the website, as described in our{" "}
          <Link href="/cookies" className={legalLinkClass}>
            Cookie Policy
          </Link>
          .
        </p>
        <p>
          We also use Google Analytics 4 to understand how visitors use the
          store and Google Ads conversion measurement to see when an ad leads to
          an order. These tools collect device, browser, and interaction data
          such as pages viewed and purchase events. In our configuration, IP
          anonymization is enabled and Google signals and ad personalization are
          disabled, so we do not use them to build advertising profiles or serve
          personalized ads. You can control these cookies through your browser
          settings and Google&apos;s opt-out tools described in our{" "}
          <Link href="/cookies" className={legalLinkClass}>
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. How long we keep information">
        <p>
          We keep personal information for as long as needed for the purposes
          described in this policy. Account information is kept while your
          account is active. Order, payment, and tax records are kept for the
          period required by applicable tax and accounting laws. Custom images
          are kept while needed to produce and support your order, then deleted
          or de-identified unless we need them for a dispute or legal
          obligation. Backup copies may remain for a limited period before they
          are overwritten.
        </p>
      </LegalSection>

      <LegalSection title="8. Security">
        <p>
          We use reasonable technical and organizational measures to protect
          personal information, including encrypted connections and
          access-controlled systems. No method of transmission or storage is
          completely secure, so we cannot guarantee absolute security. Please
          use a strong, unique password for your account and contact us
          promptly if you suspect unauthorized access.
        </p>
      </LegalSection>

      <LegalSection title="9. International transfers">
        <p>
          We are based in the United States, and our service providers may
          process information in the United States and other countries. Where
          required, we use appropriate safeguards for transfers of personal
          information from the EEA, the UK, or Switzerland, such as Standard
          Contractual Clauses. You can contact us for more information about
          the safeguards we use.
        </p>
      </LegalSection>

      <LegalSection title="10. Your privacy rights">
        <p>
          Depending on where you live, you may have the right to access,
          correct, delete, or receive a copy of your personal information; to
          object to or restrict certain processing; to withdraw consent; or to
          lodge a complaint with your local data protection authority. If you
          are in the EEA or UK, you also have the right to complain to your
          local supervisory authority.
        </p>
        <p>
          California residents have the right to know what personal information
          we collect, to request deletion or correction, and to opt out of the
          sale or sharing of personal information. We do not sell personal
          information or share it for cross-context behavioral advertising.
          We will not discriminate against you for exercising your privacy
          rights.
        </p>
        <p>
          To exercise a right, email{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>
          . We may need to verify your identity before fulfilling a request and
          will respond within the time required by law. You may use an
          authorized agent where the law allows.
        </p>
      </LegalSection>

      <LegalSection title="11. Children">
        <p>
          Our website is intended for adults. We do not knowingly collect
          personal information from children under 13 (or the minimum age
          required in your jurisdiction). If you believe a child has provided
          information to us, please contact us so we can delete it.
        </p>
      </LegalSection>

      <LegalSection title="12. Third-party links">
        <p>
          Our website may link to third-party sites or services. We are not
          responsible for their privacy practices. Please review their privacy
          policies before providing personal information.
        </p>
      </LegalSection>

      <LegalSection title="13. Changes to this policy">
        <p>
          We may update this policy from time to time. The updated version will
          be posted on this page. If a change is material, we will provide
          additional notice where required.
        </p>
      </LegalSection>

      <LegalSection title="14. Contact us">
        <p>
          Questions about this policy or your personal information? Email{" "}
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
          or write to Keyversely LLC, 63 N Burritt Ave, Rm 1180, Buffalo, WY
          82834, United States. You can also use our{" "}
          <Link href="/contact" className={legalLinkClass}>
            contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default PrivacyPage;
