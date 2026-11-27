"use server";

import { db } from "@/db";
import type { OrderStatus } from "@prisma/client";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { revalidatePath } from "next/cache";

export const updateOrderStatus = async ({
  id,
  status,
}: {
  id: string;
  status: OrderStatus;
}) => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user || user.email !== process.env.ADMIN_EMAIL) {
    throw new Error("Unauthorized");
  }

  await db.order.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/dashboard");
};
