import { db } from "@/db";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Resend } from "resend";
import OrderReceivedEmail from "@/components/emails/OrderReceivedEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

type AddressShipping = {
  city?: string | null;
  country?: string | null;
  line1?: string | null;
  postal_code?: string | null;
  state?: string | null;
};

type ShippingDetails = {
  name?: string | null;
  address?: AddressShipping | null;
};

type CheckoutSession = Stripe.Checkout.Session & {
  collected_information?: {
    shipping_details?: ShippingDetails | null;
  } | null;
};

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = headers().get("stripe-signature");

    if (!signature) {
      return new Response("Invalid signature", { status: 400 });
    }

    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as CheckoutSession;

      const { userId, orderId } = session.metadata ?? {};
      if (!orderId) {
        throw new Error("Invalid request metadata");
      }

      const order = await db.order.findUnique({ where: { id: orderId } });
      if (!order) throw new Error("Order not found");
      if (order.userId && userId && order.userId !== userId) {
        throw new Error("Order user mismatch");
      }

      if (order.isPaid) {
        return NextResponse.json({ result: event, ok: true });
      }

      const billingDetails = session.customer_details;
      const shippingDetails =
        session.shipping_details ??
        session.collected_information?.shipping_details;

      if (!billingDetails?.email) throw new Error("Missing user email");
      if (!shippingDetails?.address)
        throw new Error("Missing shipping address");

      let orderUserId = order.userId;

      if (!orderUserId && userId) {
        const existingUser = await db.user.findUnique({
          where: { id: userId },
        });
        if (existingUser) orderUserId = existingUser.id;
      }

      if (!orderUserId) {
        const existingUser = await db.user.findFirst({
          where: { email: billingDetails.email },
        });
        const user =
          existingUser ??
          (await db.user.create({
            data: { email: billingDetails.email },
          }));
        orderUserId = user.id;
      }

      const billingAddress = billingDetails.address;
      const shippingAddress = shippingDetails.address;

      const updatedOrder = await db.order.update({
        where: { id: orderId },
        data: {
          isPaid: true,
          // Store the amount actually charged, including any tax calculated
          // by Stripe Tax at checkout.
          amount:
            session.amount_total != null
              ? session.amount_total / 100
              : order.amount,
          user: { connect: { id: orderUserId } },
          shippingAddress: {
            create: {
              name: shippingDetails.name ?? billingDetails.name ?? "",
              city: shippingAddress.city ?? "",
              country: shippingAddress.country ?? "",
              postalCode: shippingAddress.postal_code ?? "",
              street: shippingAddress.line1 ?? "",
              state: shippingAddress.state,
            },
          },
          billingAddress: {
            create: {
              name: billingDetails.name ?? shippingDetails.name ?? "",
              city: billingAddress?.city ?? shippingAddress.city ?? "",
              country:
                billingAddress?.country ?? shippingAddress.country ?? "",
              postalCode:
                billingAddress?.postal_code ??
                shippingAddress.postal_code ??
                "",
              street: billingAddress?.line1 ?? shippingAddress.line1 ?? "",
              state: billingAddress?.state ?? shippingAddress.state,
            },
          },
        },
      });

      const { error: emailError } = await resend.emails.send({
        from:
          process.env.ORDER_FROM_EMAIL ??
          process.env.CONTACT_FROM_EMAIL ??
          "customizephonecase <support@customizephonecase.com>",
        to: [billingDetails.email],
        reply_to: process.env.CONTACT_TO_EMAIL ?? "support@customizephonecase.com",
        subject: "Thanks for your order!",
        react: OrderReceivedEmail({
          orderId,
          orderDate: updatedOrder.createdAt.toLocaleDateString(),
          shippingAddress: {
            name: shippingDetails.name ?? billingDetails.name ?? "",
            city: shippingAddress.city ?? "",
            country: shippingAddress.country ?? "",
            postalCode: shippingAddress.postal_code ?? "",
            street: shippingAddress.line1 ?? "",
            // @ts-ignore
            state: shippingAddress.state,
          },
        }),
      });

      if (emailError) {
        console.error("Order confirmation email error:", emailError);
      }
    }

    return NextResponse.json({ result: event, ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Something went wrong", ok: false },
      { status: 500 },
    );
  }
}
