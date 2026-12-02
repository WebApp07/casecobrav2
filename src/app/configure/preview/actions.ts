"use server";

import { BASE_PRICE, PRODUCT_PRICES } from "@/config/products";
import { SHIPPING_COUNTRY_CODES } from "@/config/shipping";
import { db } from "@/db";
import { stripe } from "@/lib/stripe";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { Order } from "@prisma/client";

export const createCheckoutSession = async ({
  configId,
}: {
  configId: string;
}) => {
  const configuration = await db.configuration.findUnique({
    where: { id: configId },
  });

  if (!configuration) {
    throw new Error("No such configuration found");
  }

  if (!configuration.model || !configuration.material || !configuration.finish) {
    throw new Error(
      "This design is incomplete. Please finish choosing your phone model, material, and finish.",
    );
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
    throw new Error("Invalid price configuration.");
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
      order = existingOrder;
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

  const stripeSession = await stripe.checkout.sessions.create({
    success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/thank-you?orderId=${order.id}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/configure/preview?id=${configuration.id}`,
    payment_method_types: ["card"],
    mode: "payment",
    ...(user?.email ? { customer_email: user.email } : {}),
    shipping_address_collection: {
      allowed_countries: SHIPPING_COUNTRY_CODES,
    },
    // Stripe Tax calculates from the shipping address and your active tax
    // registrations in the Stripe Dashboard. Without registrations, tax is $0.
    automatic_tax: {
      enabled: true,
    },
    metadata: {
      orderId: order.id,
      ...(user?.id ? { userId: user.id } : {}),
    },
    line_items: [
      {
        price_data: {
          currency: "USD",
          unit_amount: price,
          tax_behavior: "exclusive",
          product_data: {
            name: "Custom iPhone Case",
            images: [configuration.imageUrl],
            tax_code: "txcd_99999999", // General - Tangible Goods
          },
        },
        quantity: 1,
      },
    ],
  });

  return { url: stripeSession.url };
};
