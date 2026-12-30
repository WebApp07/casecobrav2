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
  title: "Terms & Conditions | customizephonecase",
  description:
    "The terms and conditions that apply when you shop with Keyversely LLC and customizephonecase.",
  path: "/terms",
});

const TermsPage = () => {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="These terms govern your use of our website and your purchase of custom phone cases from Keyversely LLC."
      lastUpdated={BUSINESS.lastUpdated}
    >
      <LegalSection title="1. Who we are">
        <p>
          These Terms &amp; Conditions (“Terms”) are an agreement between you
          and Keyversely LLC (“Keyversely,” “we,” “us,” or “our”), a Wyoming
          limited liability company. We operate the customizephonecase brand and
          this website.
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
        <p>
          By using this website, creating a design, or placing an order, you
          agree to these Terms. If you do not agree, please do not use the
          website or place an order.
        </p>
      </LegalSection>

      <LegalSection title="2. Eligibility">
        <p>
          You must be at least 18 years old, or the age of majority where you
          live, to place an order or create an account. If you are under that
          age, you may only use the website with the involvement of a parent or
          legal guardian who agrees to these Terms on your behalf.
        </p>
      </LegalSection>

      <LegalSection title="3. Custom products and your designs">
        <p>
          Every phone case is made to order using the image, color, model,
          material, and finish you select. Before placing an order, check your
          design carefully, including the phone model, crop, spelling, and image
          quality. The preview shown on our website is a representation; slight
          differences in color, brightness, or positioning can occur between a
          screen and a printed case.
        </p>
        <p>
          By uploading an image, you confirm that you own it or have all
          permissions needed to use it. You must not upload content that:
        </p>
        <LegalList>
          <li>infringes copyright, trademark, privacy, or other rights;</li>
          <li>
            is hateful, harassing, defamatory, sexually explicit, violent, or
            otherwise unlawful;
          </li>
          <li>
            depicts another person in a way that violates their privacy or
            publicity rights; or
          </li>
          <li>contains malware or is intended to disrupt our services.</li>
        </LegalList>
        <p>
          You keep ownership of your image. You grant us a limited, worldwide,
          royalty-free license to store, reproduce, print, and share your image
          with our production partners only as needed to fulfill your order and
          provide support. We may refuse or cancel an order that contains
          prohibited content and refund the amount you paid.
        </p>
      </LegalSection>

      <LegalSection title="4. Orders and acceptance">
        <p>
          Submitting an order is an offer to buy. We accept it when we begin
          production or send you an order confirmation, whichever happens first.
          We may decline or cancel an order if we cannot fulfill it, if the
          design is unsuitable, or if we suspect fraud. If we cancel an order,
          we will refund the amount you paid.
        </p>
        <p>
          Because cases are personalized, changes or cancellations may not be
          possible once production has started. If you notice a mistake, contact
          us immediately at{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>{" "}
          and we will do our best to help.
        </p>
      </LegalSection>

      <LegalSection title="5. Prices, taxes, and payment">
        <p>
          Prices are shown in U.S. dollars (USD) and may change without notice.
          The price that applies to your order is the price displayed at
          checkout when you place it. Applicable sales tax or other required
          charges are added at checkout where required.
        </p>
        <p>
          Payments are processed securely by Stripe. We do not receive or store
          your full card number. By placing an order, you authorize us and our
          payment processor to charge the total shown at checkout.
        </p>
        <p>
          For deliveries outside the United States, including Canada, the United
          Kingdom, the European Union, Norway, Switzerland, Iceland, and
          Liechtenstein, any customs duties, import VAT or GST/HST, or carrier
          handling fees are the recipient’s responsibility unless we state
          otherwise at checkout.
        </p>
      </LegalSection>

      <LegalSection title="6. Shipping, returns, and refunds">
        <p>
          We currently ship to addresses in the United States, Canada, the
          United Kingdom, all European Union member states, Norway, Switzerland,
          Iceland, and Liechtenstein. Standard shipping is free, and delivery
          usually takes 7–14 business days from the date you place your order,
          including processing. Full shipping and returns details are set out in
          our{" "}
          <Link href="/shipping" className={legalLinkClass}>
            Shipping Policy
          </Link>{" "}
          and{" "}
          <Link href="/refund-policy" className={legalLinkClass}>
            Refund &amp; Returns Policy
          </Link>
          . Those policies form part of these Terms.
        </p>
        <p>
          In short: you may request a return within 30 days of delivery. For
          non-defective returns, you pay the return shipping cost. If an item is
          defective, damaged in transit, or not what you ordered, we cover the
          return shipping and will replace or refund it.
        </p>
      </LegalSection>

      <LegalSection title="7. Print quality and defects">
        <p>
          We want every case to arrive in the condition you expect. If your case
          has a manufacturing or printing defect, arrives damaged, or is not the
          model, material, finish, or design you ordered, contact us within 30
          days of delivery with your order number and clear photos.
        </p>
        <p>
          If we confirm the problem, we will replace the case or refund you, at
          our option, and we cover return shipping where applicable. This
          section is in addition to, and does not limit, any mandatory consumer
          rights you have where you live. Our{" "}
          <Link href="/refund-policy" className={legalLinkClass}>
            Refund &amp; Returns Policy
          </Link>{" "}
          explains the process.
        </p>
      </LegalSection>

      <LegalSection title="8. Intellectual property">
        <p>
          The website, our text, graphics, logos, photographs, and
          customizephonecase branding are owned by Keyversely LLC or used with
          permission. You may not copy, modify, distribute, or use them for
          commercial purposes without our written permission. Your own uploaded
          images remain yours, subject to the limited license described above.
        </p>
      </LegalSection>

      <LegalSection title="9. Acceptable use">
        <p>You agree not to:</p>
        <LegalList>
          <li>
            use the website for unlawful purposes or in breach of these Terms
          </li>
          <li>
            attempt to gain unauthorized access to accounts, systems, or data
          </li>
          <li>
            interfere with the website, introduce malware, or place an
            unreasonable load on our systems
          </li>
          <li>
            scrape, copy, or resell our content or services without permission
          </li>
          <li>impersonate another person or misrepresent your affiliation.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="10. Third-party services">
        <p>
          We use trusted third parties to run the store, including Kinde for
          account sign-in, UploadThing for image uploads, Stripe for payments,
          Resend for transactional email, and hosting providers. Their services
          are subject to their own terms and privacy policies. We are not
          responsible for third-party websites that we link to.
        </p>
      </LegalSection>

      <LegalSection title="11. Disclaimers">
        <p>
          Except for the express commitments in these Terms, the website and
          products are provided on an “as available” and “as is” basis to the
          fullest extent permitted by law. A phone case can help protect your
          device, but no case can prevent every possible drop or impact, and we
          do not guarantee that your phone will be free from damage.
        </p>
        <p>
          Nothing in these Terms excludes or limits rights that cannot be
          excluded under applicable consumer law, including mandatory rights for
          consumers in the European Union, the United Kingdom, Canada, or
          elsewhere.
        </p>
      </LegalSection>

      <LegalSection title="12. Limitation of liability">
        <p>
          To the maximum extent permitted by law, Keyversely LLC will not be
          liable for indirect, incidental, special, consequential, or punitive
          damages, or for lost profits, data, or goodwill, arising from your use
          of the website or products. Our total liability for any claim relating
          to a product will not exceed the amount you paid for that product.
        </p>
        <p>
          These limitations do not apply where liability cannot be limited by
          law, including liability for death or personal injury caused by
          negligence, fraud, or mandatory consumer rights.
        </p>
      </LegalSection>

      <LegalSection title="13. Indemnification">
        <p>
          To the extent permitted by law, you agree to indemnify and hold
          harmless Keyversely LLC and its members, employees, and service
          providers from claims, damages, losses, and reasonable legal costs
          arising from your uploaded content, your breach of these Terms, or
          your violation of another person’s rights.
        </p>
      </LegalSection>

      <LegalSection title="14. Governing law and disputes">
        <p>
          These Terms are governed by the laws of the State of Wyoming, United
          States, without regard to conflict-of-law rules. Subject to any
          mandatory consumer protections, disputes will be handled by the state
          or federal courts located in Wyoming.
        </p>
        <p>
          If you have a problem, please contact us first at{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>
          . We will try to resolve it promptly. Nothing in this section prevents
          you from bringing a claim in a court that has mandatory jurisdiction
          over your consumer dispute.
        </p>
      </LegalSection>

      <LegalSection title="15. Changes to these Terms">
        <p>
          We may update these Terms from time to time. The version posted on
          this page applies when you use the website or place an order. If we
          make a material change, we will post the revised Terms on this page.
          Changes do not apply retroactively to orders already placed.
        </p>
      </LegalSection>

      <LegalSection title="16. Contact us">
        <p>
          Questions about these Terms? Contact Keyversely LLC at{" "}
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
          or write to us at 63 N Burritt Ave, Rm 1180, Buffalo, WY 82834, United
          States. You can also use our{" "}
          <Link href="/contact" className={legalLinkClass}>
            contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default TermsPage;
