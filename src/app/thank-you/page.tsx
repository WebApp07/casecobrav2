import type { Metadata } from "next";
import { Suspense } from "react";
import ThankYou from "./ThankYou";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const Page = () => {
  return (
    <Suspense>
      <ThankYou />
    </Suspense>
  );
};

export default Page;
