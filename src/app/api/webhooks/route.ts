import { db } from "@/db";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";

// Newer Stripe API versions put shipping details under `collected_information`
// instead of `shipping_details` on the event payload.
type AddressLike = {
  city?: string | null;
  country?: string | null;
  line1?: string | null;
  postal_code?: string | null;
  state?: string | null;
};

type ShippingDetailsLike = {
  name?: string | null;
  address?: AddressLike | null;
};

type CheckoutSession = Stripe.Checkout.Session & {
  collected_information?: {
    shipping_details?: ShippingDetailsLike | null;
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
      if (!userId || !orderId) {
        throw new Error("Invalid request metadata");
      }

      const order = await db.order.findUnique({ where: { id: orderId } });
      if (!order) throw new Error("Order not found");
      if (order.userId !== userId) throw new Error("Order user mismatch");

      // Make retries and manual resends safe — don't create duplicate addresses.
      if (order.isPaid) {
        return NextResponse.json({ result: event, ok: true });
      }

      const billingDetails = session.customer_details;
      const shippingDetails =
        session.shipping_details ??
        session.collected_information?.shipping_details;

      if (!billingDetails?.email) throw new Error("Missing user email");
      if (!billingDetails.address) throw new Error("Missing billing address");
      if (!shippingDetails?.address) throw new Error("Missing shipping address");

      const billingAddress = billingDetails.address;
      const shippingAddress = shippingDetails.address;

      await db.order.update({
        where: { id: orderId },
        data: {
          isPaid: true,
          shippingAddress: {
            create: {
              name: shippingDetails.name ?? billingDetails.name ?? "Unknown",
              city: shippingAddress.city ?? "",
              country: shippingAddress.country ?? "",
              postalCode: shippingAddress.postal_code ?? "",
              street: shippingAddress.line1 ?? "",
              state: shippingAddress.state,
            },
          },
          billingAddress: {
            create: {
              name: billingDetails.name ?? "Unknown",
              city: billingAddress.city ?? "",
              country: billingAddress.country ?? "",
              postalCode: billingAddress.postal_code ?? "",
              street: billingAddress.line1 ?? "",
              state: billingAddress.state,
            },
          },
        },
      });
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
