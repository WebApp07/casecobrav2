import Link from "next/link";
import type { Metadata } from "next";
import {
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/legal/LegalPage";
import { BUSINESS } from "@/config/business";
import { SHIPPING_COUNTRIES } from "@/config/shipping";
import { constructMetadata } from "@/lib/utils";

export const metadata: Metadata = constructMetadata({
  title: "Shipping Policy | customizephonecase",
  description:
    "Free shipping to the US, Canada, UK and Europe. Delivery usually takes 7–14 business days for custom phone cases.",
  path: "/shipping",
});

const ShippingPage = () => {
  return (
    <LegalPage
      title="Shipping Policy"
      description="Everything you need to know about where we ship, delivery estimates, and shipping costs."
      lastUpdated={BUSINESS.lastUpdated}
    >
      <div className="rounded-xl border border-green-200 bg-green-50/60 p-5 text-sm leading-6 text-zinc-800 sm:p-6">
        <p className="font-semibold text-gray-900">Shipping at a glance</p>
        <ul className="mt-3 space-y-2">
          <li>
            <strong className="font-semibold">Destinations:</strong> United
            States, Canada, United Kingdom, all European Union countries,
            Norway, Switzerland, Iceland, and Liechtenstein.
          </li>
          <li>
            <strong className="font-semibold">Cost:</strong> free standard
            shipping, with no minimum order.
          </li>
          <li>
            <strong className="font-semibold">Delivery:</strong> usually 7–14
            business days from the date you place your order, including
            processing.
          </li>
          <li>
            <strong className="font-semibold">Tracking:</strong> provided when
            available.
          </li>
        </ul>
      </div>

      <LegalSection title="1. Where we ship">
        <p>
          We ship to the <strong>United States</strong>,{" "}
          <strong>Canada</strong>, the <strong>United Kingdom</strong>, all{" "}
          <strong>European Union</strong> member states, and{" "}
          <strong>Norway, Switzerland, Iceland, and Liechtenstein</strong>. This
          includes major destinations such as France, Germany, Italy, Spain, the
          Netherlands, Belgium, Austria, Ireland, Poland, Portugal, Sweden, and
          Denmark.
        </p>
        <p>
          These destinations are available at checkout. If your country is not
          listed at checkout, we are not able to accept your order yet. Please
          make sure your shipping address is complete and accurate, including
          an apartment or unit number where applicable. We cannot deliver to an
          address that is missing information.
        </p>
        <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <p className="text-sm font-semibold text-gray-900">
            Countries available at checkout
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
            {SHIPPING_COUNTRIES.map((country) => (
              <li key={country.code}>{country.name}</li>
            ))}
          </ul>
        </div>
      </LegalSection>

      <LegalSection title="2. Shipping costs">
        <p>
          Standard shipping is <strong>free</strong> on all orders to the
          destinations listed above. There is no minimum order value and no
          handling fee added at checkout. The price you see for your case is the
          price you pay for the product and standard shipping.
        </p>
        <p>
          We do not currently offer expedited shipping. If that changes, the
          available options and prices will be shown at checkout before you pay.
        </p>
      </LegalSection>

      <LegalSection title="3. Delivery times">
        <p>
          Most orders arrive within <strong>7–14 business days</strong> from the
          date you place your order. This estimate includes order processing and
          transit time. Orders are fulfilled by our production and logistics
          partners, which may be located outside your country.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse overflow-hidden rounded-xl text-left text-sm">
            <thead className="bg-slate-100 text-gray-900">
              <tr>
                <th className="px-4 py-3 font-semibold">Destination</th>
                <th className="px-4 py-3 font-semibold">Shipping cost</th>
                <th className="px-4 py-3 font-semibold">Estimated delivery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">
                  United States
                </td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">7–14 business days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Canada</td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">7–14 business days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">
                  United Kingdom
                </td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">7–14 business days</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">
                  European Union, Norway, Switzerland, Iceland, Liechtenstein
                </td>
                <td className="px-4 py-3">Free</td>
                <td className="px-4 py-3">7–14 business days</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          These are estimates, not guaranteed delivery dates. Business days are
          Monday to Friday, excluding public holidays at the origin or
          destination. Remote areas, customs inspections, severe weather, and
          carrier delays can add time. If your order has not arrived within 14
          business days, contact us and we will check on it.
        </p>
      </LegalSection>

      <LegalSection title="4. Order processing and tracking">
        <p>
          Orders placed on weekends or public holidays begin processing on the
          next business day. You will receive an order confirmation after
          checkout. The 7–14 business day estimate starts when you place your
          order, not when the tracking number activates.
        </p>
        <p>
          Tracking is provided when available. International tracking can take a
          few days to activate and may not update every day. If you have not
          received tracking within 5 business days of your order confirmation,
          contact us at{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>{" "}
          and we will check on your order.
        </p>
        <p>
          If you need to change your shipping address, contact us immediately.
          We will try to update it before dispatch, but we cannot change an
          address after a package has shipped.
        </p>
      </LegalSection>

      <LegalSection title="5. Taxes, duties, and customs">
        <p>
          Applicable sales tax is calculated at checkout where required. For
          deliveries outside the United States, including Canada, the United
          Kingdom, the European Union, Norway, Switzerland, Iceland, and
          Liechtenstein, any import VAT, GST/HST, customs duties, brokerage fees,
          or carrier handling fees charged by authorities or the carrier are the
          recipient’s responsibility unless we expressly state otherwise at
          checkout.
        </p>
        <p>
          Customs processing can delay delivery beyond the estimates above. We
          cannot mark orders as gifts or understate their value on customs
          paperwork. If you refuse to pay applicable duties or taxes and the
          package is returned to us, we will refund the product price less any
          return shipping and fees we incur.
        </p>
      </LegalSection>

      <LegalSection title="6. Undeliverable or refused packages">
        <p>
          If a package is returned to us because the address was incorrect or
          incomplete, or because delivery was refused, we will contact you. We
          can reship it once you provide a corrected address and pay any
          additional shipping cost charged by the carrier. If you choose not to
          have it reshipped, we will refund the product price less any return
          shipping or fees we incur.
        </p>
      </LegalSection>

      <LegalSection title="7. Lost or damaged packages">
        <p>
          If your package is lost in transit or arrives damaged, contact us
          within 30 days at{" "}
          <a href="mailto:support@customizephonecase.com" className={legalLinkClass}>
            support@customizephonecase.com
          </a>
          . Keep the packaging and take photos of any damage. We will help with
          the carrier claim and arrange a replacement or refund where
          appropriate. See our{" "}
          <Link href="/refund-policy" className={legalLinkClass}>
            Refund &amp; Returns Policy
          </Link>{" "}
          for full details.
        </p>
      </LegalSection>

      <LegalSection title="8. Contact us">
        <p>
          Questions about shipping? Email{" "}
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

export default ShippingPage;
