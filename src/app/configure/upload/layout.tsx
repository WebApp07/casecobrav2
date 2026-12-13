import { constructMetadata } from "@/lib/utils";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = constructMetadata({
  title: "Create Your Custom iPhone Case | customizephonecase",
  description:
    "Upload your photo, choose your iPhone model, material, and finish, then preview your custom case before you order. From $29.99 with free shipping.",
  path: "/configure/upload",
});

const UploadLayout = ({ children }: { children: ReactNode }) => {
  return children;
};

export default UploadLayout;
