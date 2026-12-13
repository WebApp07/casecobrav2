import { db } from "@/db";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DesignPreview from "./DesignPreview";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
}

const Page = async ({ searchParams }: PageProps) => {
  const { id, paymentCancelled, paymentError } = searchParams;
  if (!id || typeof id !== "string") {
    return notFound();
  }

  const configuration = await db.configuration.findUnique({
    where: { id },
  });

  if (!configuration) {
    return notFound();
  }

  const paymentMessage =
    typeof paymentError === "string"
      ? paymentError
      : paymentCancelled === "1"
        ? "Payment was cancelled. You can try again when you're ready."
        : undefined;

  return (
    <DesignPreview
      configuration={configuration}
      paymentMessage={paymentMessage}
    />
  );
};
export default Page;
