import OrderReceivedEmail from "@/components/emails/OrderReceivedEmail";
import { SHIPPING_COUNTRY_CODES } from "@/config/shipping";
import { db } from "@/db";
import {
  capturePayPalOrder,
  getPayPalOrder,
  PayPalOrder,
} from "@/lib/paypal";
import { createPaymentToken } from "@/lib/payment-token";
import { SITE_URL } from "@/lib/site";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const SHIPPING_COUNTRY_CODE_SET = new Set<string>(SHIPPING_COUNTRY_CODES);

export const dynamic = "force-dynamic";

function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SERVER_URL || SITE_URL).replace(/\/+$/, "");
}

function getCaptureDetails(paypalOrder: PayPalOrder) {
  const unit = paypalOrder.purchase_units?.[0];
  const captures = unit?.payments?.captures ?? [];
  const capture =
    captures.find((item) => item.status === "COMPLETED") ?? captures[0];

  return { unit, capture };
}

export async function GET(
  req: Request,
  {
    params,
  }: {
    params: { orderId: string; configId: string };
  },
) {
  const { orderId, configId } = params;
  const paypalOrderId = new URL(req.url).searchParams.get("token");
  const siteUrl = getSiteUrl();

  const errorRedirect = (message: string) =>
    NextResponse.redirect(
      `${siteUrl}/configure/preview?id=${encodeURIComponent(
        configId,
      )}&paymentError=${encodeURIComponent(message)}`,
    );

  if (!paypalOrderId) {
    return errorRedirect(
      "PayPal did not return a payment reference. Please try again.",
    );
  }

  const order = await db.order.findUnique({ where: { id: orderId } });

  if (!order || order.configurationId !== configId) {
    return errorRedirect("We couldn't find this order. Please try again.");
  }

  try {
    const paypalOrder = await getPayPalOrder(paypalOrderId);
    const { unit } = getCaptureDetails(paypalOrder);

    if (unit?.custom_id !== orderId) {
      throw new Error("PayPal order does not match this order.");
    }

    if (!unit?.amount) {
      throw new Error("PayPal order amount is missing.");
    }

    if (unit.amount.currency_code !== "USD") {
      throw new Error("Unexpected payment currency.");
    }

    const paypalAmount = Number(unit.amount.value);

    if (!Number.isFinite(paypalAmount) || paypalAmount <= 0) {
      throw new Error("Invalid payment amount.");
    }

    if (Math.abs(paypalAmount - order.amount) > 0.01) {
      throw new Error("Payment amount does not match the order total.");
    }

    const shippingCountry = unit.shipping?.address?.country_code?.toUpperCase();

    if (!shippingCountry || !SHIPPING_COUNTRY_CODE_SET.has(shippingCountry)) {
      console.warn("[paypal] Unsupported shipping country", {
        orderId,
        shippingCountry,
      });

      return errorRedirect(
        "We can only ship to the countries listed on our shipping page. Your payment was not captured.",
      );
    }

    const completedOrder =
      order.isPaid || paypalOrder.status === "COMPLETED"
        ? paypalOrder
        : await capturePayPalOrder(paypalOrderId);

    const { capture } = getCaptureDetails(completedOrder);

    if (
      completedOrder.status !== "COMPLETED" ||
      !capture ||
      capture.status !== "COMPLETED"
    ) {
      throw new Error("PayPal did not complete the payment.");
    }

    if (capture.amount.currency_code !== "USD") {
      throw new Error("Unexpected payment currency.");
    }

    const capturedAmount = Number(capture.amount.value);

    if (!Number.isFinite(capturedAmount) || capturedAmount <= 0) {
      throw new Error("Invalid payment amount.");
    }

    if (Math.abs(capturedAmount - order.amount) > 0.01) {
      throw new Error("Payment amount does not match the order total.");
    }

    if (!order.isPaid) {
      const payerEmail = paypalOrder.payer?.email_address;
      const payerName =
        paypalOrder.payer?.name?.full_name ||
        [
          paypalOrder.payer?.name?.given_name,
          paypalOrder.payer?.name?.surname,
        ]
          .filter(Boolean)
          .join(" ") ||
        "";

      let orderUserId = order.userId;

      if (!orderUserId && payerEmail) {
        const existingUser = await db.user.findFirst({
          where: { email: payerEmail },
        });
        const user =
          existingUser ??
          (await db.user.create({
            data: { email: payerEmail },
          }));
        orderUserId = user.id;
      }

      const address = unit?.shipping?.address;
      const shippingName =
        unit?.shipping?.name?.full_name ||
        payerName ||
        payerEmail ||
        "Customer";
      const street = [address?.address_line_1, address?.address_line_2]
        .filter(Boolean)
        .join(", ");

      const addressData = {
        name: shippingName,
        street,
        city: address?.admin_area_2 ?? "",
        postalCode: address?.postal_code ?? "",
        country: shippingCountry,
        state: address?.admin_area_1 ?? null,
      };

      const updatedOrder = await db.order.update({
        where: { id: orderId },
        data: {
          isPaid: true,
          amount: capturedAmount,
          ...(orderUserId
            ? { user: { connect: { id: orderUserId } } }
            : {}),
          shippingAddress: { create: addressData },
          billingAddress: { create: addressData },
        },
        include: { shippingAddress: true },
      });

      if (payerEmail) {
        try {
          await resend.emails.send({
            from: "customizephonecase <saas.bus.zero.to.hero@gmail.com>",
            to: [payerEmail],
            subject: "Thanks for your order!",
            react: OrderReceivedEmail({
              orderId,
              orderDate: updatedOrder.createdAt.toLocaleDateString(),
              shippingAddress: updatedOrder.shippingAddress!,
            }),
          });
        } catch (emailError) {
          console.error("[paypal] Failed to send order confirmation email", {
            orderId,
            emailError,
          });
        }
      }
    }

    const paymentToken = createPaymentToken(orderId);

    return NextResponse.redirect(
      `${siteUrl}/thank-you?orderId=${encodeURIComponent(
        orderId,
      )}&paymentToken=${encodeURIComponent(paymentToken)}`,
    );
  } catch (error) {
    console.error("[paypal] Failed to capture payment", {
      orderId,
      paypalOrderId,
      error,
    });

    return errorRedirect(
      "We couldn't complete your PayPal payment. Please try again.",
    );
  }
}
