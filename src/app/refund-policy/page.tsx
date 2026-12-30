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
  title: "Refund & Returns Policy | customizephonecase",
  description:
    "Our 30-day return window, who pays return shipping, and what we do and do not accept for custom phone cases.",
  path: "/refund-policy",
});

const RefundPolicyPage = () => {
  return (
    <LegalPage
      title="Refund & Returns Policy"
      description="We want you to be happy with your case. This policy explains your 30-day return window, who pays return shipping, and how custom items are handled."
      lastUpdated={BUSINESS.lastUpdated}
    >
      <div className="rounded-xl border border-green-200 bg-green-50/60 p-5 text-sm leading-6 text-zinc-800 sm:p-6">
        <p className="font-semibold text-gray-900">The short version</p>
        <ul className="mt-3 space-y-2">
          <li>
            <strong className="font-semibold">30 days:</strong> request a return
            within 30 calendar days of delivery.
          </li>
          <li>
            <strong className="font-semibold">Return shipping:</strong> you pay
            return shipping for a non-defective return. We pay it when the case
            is defective, damaged in transit, or not what you ordered.
          </li>
          <li>
            <strong className="font-semibold">Custom cases:</strong> we accept
            defective, damaged, or incorrect custom cases, and unused
            change-of-mind returns. We do not refund cases that have been used
            or that turn out differently because of the image or options you
            supplied.
          </li>
        </ul>
      </div>

      <LegalSection title="1. Your 30-day return window">
        <p>
          You may request a return within{" "}
          <strong>30 calendar days of the delivery date</strong>. The delivery
          date is the date the carrier records delivery, or if no delivery scan
          is available, our estimated delivery date. Requests made after this
          window will normally be declined, unless required by applicable
          consumer law.
        </p>
        <p>
          Once we approve a return and send you instructions, please ship the
          item within 14 calendar days. Returns sent without prior authorisation
          may be refused or delayed.
        </p>
      </LegalSection>

      <LegalSection title="2. If the item is defective, damaged, or incorrect">
        <p>
          Contact us within 30 days of delivery if your case has a manufacturing
          defect, arrived damaged, or is not the model, material, finish, or
          design you ordered. Please include your order number, a description of
          the problem, and clear photos of the case and packaging.
        </p>
        <p>
          If we confirm the problem,{" "}
          <strong>we cover the cost of return shipping</strong> (or we may ask
          you to keep or dispose of the item instead of returning it). We will
          replace the case or issue a full refund, including any shipping you
          paid, at our option. If a replacement is unavailable, we will refund
          you.
        </p>
        <p>
          This covers errors we made, such as a misprinted design, a print that
          is peeling or bubbling on arrival, transit damage, or the wrong case
          model, material, or finish compared with your order confirmation.
        </p>
      </LegalSection>

      <LegalSection title="3. Change-of-mind returns">
        <p>
          If you change your mind, you may return an unused case within 30 days
          of delivery. To qualify, the case must be unused, undamaged, and in
          its original packaging and condition. Please do not attach the case to
          a phone or use it before deciding.
        </p>
        <p>
          <strong>You pay the return shipping cost</strong> for a change-of-mind
          return. Shipping is free on the original order, so no original
          shipping charge is refunded. We do not charge a restocking fee. After
          we receive and inspect the case, we will refund the product price
          using your original payment method.
        </p>
        <p>
          For international orders, this means the full cost of shipping the
          case back to the return address we provide, including any customs or
          carrier charges. Import duties, VAT, or GST/HST paid to authorities
          are not refunded by us.
        </p>
        <p>
          If a returned item is used, damaged, missing parts, or not in a
          resaleable condition, we may decline the return or issue a partial
          refund to reflect the loss in value. We will tell you if that applies.
        </p>
      </LegalSection>

      <LegalSection title="4. Custom items: what we do and do not accept">
        <p>
          Every case is made to order with the image and options you choose, so
          custom items need special rules. Here is exactly what we accept:
        </p>
        <LegalList>
          <li>
            <strong className="font-semibold text-gray-900">We accept</strong>{" "}
            cases with a manufacturing or printing defect, cases damaged in
            transit, and cases that differ from the model, material, finish, or
            approved design in your order. We cover return shipping and replace
            or refund the item.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">We accept</strong>{" "}
            unused change-of-mind returns within 30 days, including custom
            cases, subject to the condition rules above. You pay return
            shipping.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">
              We do not accept
            </strong>{" "}
            change-of-mind returns for cases that have been used, dropped,
            scratched, or damaged after delivery. Manufacturing defects and
            transit damage are still covered under section 2.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">
              We do not provide
            </strong>{" "}
            a replacement or refund for image quality problems that come from
            the file you uploaded, such as low resolution, blurriness, darkness,
            poor contrast, cropping, or spelling errors, because we print the
            design exactly as approved. We also do not refund a case because you
            selected the wrong phone model, material, color, or finish by
            mistake. You may still use the unused change-of-mind option above
            and pay return shipping.
          </li>
          <li>
            <strong className="font-semibold text-gray-900">
              We do not accept
            </strong>{" "}
            returns for content you did not have the right to use. Orders cannot
            be canceled after production has started (see section 8), though
            unused cases may still qualify for a change-of-mind return.
          </li>
        </LegalList>
        <p>
          If the printed case does not match the design you approved because of
          an error on our side, that is covered under section 2 and we will put
          it right at no cost to you.
        </p>
      </LegalSection>

      <LegalSection title="5. How to start a return">
        <p>
          Email{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>{" "}
          with:
        </p>
        <LegalList>
          <li>your order number</li>
          <li>the reason for the return</li>
          <li>photos, if the item is defective, damaged, or incorrect.</li>
        </LegalList>
        <p>
          We will reply within 1–2 business days with return instructions and
          the return address. Please do not send an item to us or to the
          manufacturer before you receive authorisation. Pack the case securely
          and use a tracked service for your protection. Keep the tracking
          number until your refund is complete.
        </p>
      </LegalSection>

      <LegalSection title="6. Refunds">
        <p>
          Once we receive and inspect your return, we will send you an email to
          confirm whether it has been approved. Approved refunds are issued to
          the original payment method within 5–10 business days of approval.
          Your bank or card issuer may take additional time to post the refund.
        </p>
        <p>
          For change-of-mind returns, the refund covers the product price. For
          defective, damaged, or incorrect items, we also refund any shipping
          you paid. We do not refund gift cards, taxes that are not refundable
          by law, or amounts beyond what you paid us.
        </p>
      </LegalSection>

      <LegalSection title="7. Exchanges">
        <p>
          For defective, damaged, or incorrect cases, we will send a replacement
          when one is available. If you would prefer a different model,
          material, finish, or design, please return the unused case for a
          refund and place a new order. We do not offer direct exchanges for
          change-of-mind purchases.
        </p>
      </LegalSection>

      <LegalSection title="8. Cancellations">
        <p>
          You may cancel an order for a full refund before production starts.
          Email us as soon as possible at{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>{" "}
          with your order number. Because each case is made to order,
          cancellation may not be possible once production has begun. If the
          order has already been produced, the return policy above applies.
        </p>
      </LegalSection>

      <LegalSection title="9. Lost, stolen, or damaged packages">
        <p>
          If tracking shows your package as delivered but you cannot find it,
          please check with your neighbors and the carrier first, then contact
          us within 30 days. We will help you open a carrier claim. If a package
          is confirmed lost in transit, we will replace it or refund you. If the
          carrier confirms delivery to the address you provided, we may not be
          able to offer a refund, but we will still try to help. If your package
          arrives damaged, keep the packaging and take photos so we can resolve
          it quickly.
        </p>
      </LegalSection>

      <LegalSection title="10. Your statutory rights">
        <p>
          This policy is in addition to, and does not limit, any mandatory
          consumer rights you have where you live. Some countries exclude
          personalized or custom-made goods from statutory cancellation rights.
          Where that applies, our 30-day policy is a voluntary additional option
          and is subject to the conditions in this policy. Nothing here excludes
          liability that cannot be excluded by law.
        </p>
      </LegalSection>

      <LegalSection title="11. Contact us">
        <p>
          Questions about a return or refund? Email{" "}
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
          Buffalo, WY 82834, United States. Please do not ship returns to this
          address without receiving return instructions first.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default RefundPolicyPage;
