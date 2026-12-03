"use server";

import { BASE_PRICE, PRODUCT_PRICES } from "@/config/products";
import { db } from "@/db";
import { getBaseUrlFromHeaders } from "@/lib/base-url";
import { createPayPalOrder } from "@/lib/paypal";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { Order } from "@prisma/client";
import { headers } from "next/headers";

export type PayPalCheckoutResult = {
  url?: string;
  error?: string;
};

export const createPayPalCheckout = async ({
  configId,
}: {
  configId: string;
}): Promise<PayPalCheckoutResult> => {
  const configuration = await db.configuration.findUnique({
    where: { id: configId },
  });

  if (!configuration) {
    return {
      error: "This design no longer exists. Please create a new case.",
    };
  }

  if (!configuration.model || !configuration.material || !configuration.finish) {
    return {
      error:
        "This design is incomplete. Please finish choosing your phone model, material, and finish.",
    };
  }

  const { getUser } = getKindeServerSession();
  const user = await getUser();

  const { finish, material } = configuration;

  let price = BASE_PRICE;
  if (finish === "textured") {
    price += PRODUCT_PRICES.finish.textured;
  }

  if (material === "polycarbonate") {
    price += PRODUCT_PRICES.material.polycarbonate;
  }

  if (configuration.magsafeCharger) {
    price += PRODUCT_PRICES.accessories.magsafeCharger;
  }

  if (!Number.isInteger(price) || price <= 0) {
    console.error("[paypal] Invalid price", { configId, price });
    return {
      error:
        "We couldn't calculate a valid price for this design. Please contact support.",
    };
  }

  let order: Order | undefined = undefined;

  if (user?.id) {
    const existingOrder = await db.order.findFirst({
      where: {
        userId: user.id,
        configurationId: configuration.id,
        isPaid: false,
      },
    });

    if (existingOrder) {
      order =
        Math.round(existingOrder.amount * 100) === price
          ? existingOrder
          : await db.order.update({
              where: { id: existingOrder.id },
              data: { amount: price / 100 },
            });
    }
  }

  if (!order) {
    order = await db.order.create({
      data: {
        amount: price / 100,
        userId: user?.id ?? null,
        configurationId: configuration.id,
      },
    });
  }

  const siteUrl = getBaseUrlFromHeaders(headers());

  try {
    const paypalOrder = await createPayPalOrder({
      orderId: order.id,
      amount: (price / 100).toFixed(2),
      description: "Custom iPhone Case",
      returnUrl: `${siteUrl}/api/paypal/capture/${order.id}/${configuration.id}`,
      cancelUrl: `${siteUrl}/configure/preview?id=${configuration.id}&paymentCancelled=1`,
    });

    return { url: paypalOrder.approveUrl };
  } catch (error) {
    console.error("[paypal] Failed to create PayPal order", {
      orderId: order.id,
      configId: configuration.id,
      error,
    });

    return {
      error:
        error instanceof Error
          ? `PayPal: ${error.message}`
          : "PayPal is temporarily unavailable. Please try again.",
    };
  }
};
