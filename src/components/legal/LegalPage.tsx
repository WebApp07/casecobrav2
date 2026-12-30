import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { ReactNode } from "react";

export const legalLinkClass =
  "font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 transition-colors hover:decoration-green-700";

export const LegalPage = ({
  title,
  description,
  lastUpdated,
  children,
}: {
  title: string;
  description: string;
  lastUpdated?: string;
  children: ReactNode;
}) => {
  return (
    <div className="bg-slate-50 grainy-light">
      <MaxWidthWrapper className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-zinc-700">{description}</p>
          {lastUpdated ? (
            <p className="mt-3 text-sm text-zinc-500">
              Last updated: {lastUpdated}
            </p>
          ) : null}

          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="space-y-8 text-[15px] leading-7 text-zinc-700">
              {children}
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
};

export const LegalSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight text-gray-900">
        {title}
      </h2>
      <div className="mt-3 space-y-4">{children}</div>
    </section>
  );
};

export const LegalList = ({ children }: { children: ReactNode }) => {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-green-600">
      {children}
    </ul>
  );
};
