"use server";

import { db } from "@/db";
import { verifyPaymentToken } from "@/lib/payment-token";
import { stripe } from "@/lib/stripe";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export const getPaymentStatus = async ({
  orderId,
  sessionId,
  paymentToken,
}: {
  orderId: string;
  sessionId?: string;
  paymentToken?: string;
}) => {
  if (!orderId) throw new Error("This order does not exist.");

  const { getUser } = getKindeServerSession();
  const user = await getUser();

  const order = await db.order.findFirst({
    where: { id: orderId },
    include: {
      billingAddress: true,
      configuration: true,
      shippingAddress: true,
      user: true,
    },
  });

  if (!order) throw new Error("This order does not exist.");

  const isOwner = Boolean(user?.id && order.userId === user.id);

  if (!isOwner) {
    if (sessionId) {
      const session = await stripe.checkout.sessions.retrieve(sessionId);

      if (
        session.metadata?.orderId !== orderId ||
        session.payment_status !== "paid"
      ) {
        throw new Error("This order could not be verified.");
      }
    } else if (!paymentToken || !verifyPaymentToken(orderId, paymentToken)) {
      throw new Error("This order could not be verified.");
    }
  }

  if (order.isPaid) {
    return order;
  } else {
    return false;
  }
};
