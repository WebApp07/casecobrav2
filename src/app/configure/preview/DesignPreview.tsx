"use client";

import Phone from "@/components/Phone";
import { Button } from "@/components/ui/button";
import { BASE_PRICE, PRODUCT_PRICES } from "@/config/products";
import { formatPrice } from "@/lib/utils";
import { FINISHES, MODELS, getColorCss } from "@/validators/option-validator";
import { Configuration } from "@prisma/client";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import Confetti from "react-dom-confetti";
import { createCheckoutSession } from "./actions";
import Link from "next/link";
import { toast } from "sonner";

const DesignPreview = ({
  configuration,
  paymentMessage,
}: {
  configuration: Configuration;
  paymentMessage?: string;
}) => {
  const { id } = configuration;
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  useEffect(() => setShowConfetti(true));
  useEffect(() => {
    if (paymentMessage) {
      toast.error("Payment not completed", {
        description: paymentMessage,
      });
    }
  }, [paymentMessage]);

  const { color, model, finish, material, magsafeCharger } = configuration;

  const modelLabel =
    MODELS.options.find(({ value }) => value === model)?.label ?? "Custom";

  let totalPrice = BASE_PRICE;
  if (material === "polycarbonate")
    totalPrice += PRODUCT_PRICES.material.polycarbonate;
  if (finish === "textured") totalPrice += PRODUCT_PRICES.finish.textured;
  if (magsafeCharger)
    totalPrice += PRODUCT_PRICES.accessories.magsafeCharger;

  const { mutate: createPaymentSession, isPending } = useMutation({
    mutationKey: ["get-checkout-session"],
    mutationFn: (args: { configId: string }) => createCheckoutSession(args),
    onSuccess: ({ url, error }) => {
      if (url) {
        window.location.assign(url);
        return;
      }

      toast.error("Checkout unavailable", {
        description:
          error ?? "Unable to retrieve a payment link. Please try again.",
      });
    },
    onError: (error) => {
      toast.error("Something went wrong", {
        description:
          error instanceof Error
            ? error.message
            : "There was an error on our end. Please try again.",
      });
    },
  });

  const handleCheckout = () => {
    createPaymentSession({ configId: id });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden flex justify-center"
      >
        <Confetti
          active={showConfetti}
          config={{ elementCount: 200, spread: 90 }}
        />
      </div>

      <div className="mt-20 flex flex-col items-center md:grid text-sm sm:grid-cols-12 sm:grid-rows-1 sm:gap-x-6 md:gap-x-8 lg:gap-x-12">
        <div className="md:col-span-4 lg:col-span-3 md:row-span-2 md:row-end-2">
          <Phone
            className="max-w-[150px] md:max-w-full"
            style={{
              background: getColorCss(color, configuration.customColor),
            }}
            imgSrc={configuration.croppedImageUrl ?? configuration.imageUrl}
          />
        </div>

        <div className="mt-6 sm:col-span-9 md:row-end-1">
          <h3 className="text-3xl font-bold tracking-tight text-gray-900">
            Your {modelLabel} Case
          </h3>
          <div className="mt-3 flex items-center gap-1.5 text-base">
            <Check className="h-4 w-4 text-green-500" />
            Estimated delivery 7–14 business days
          </div>
        </div>

        <div className="sm:col-span-12 md:col-span-9 text-base">
          <div className="grid grid-cols-1 gap-y-8 border-b border-gray-200 py-8 sm:grid-cols-2 sm:gap-x-6 sm:py-6 md:py-10">
            <div>
              <p className="font-medium text-zinc-950">Highlights</p>
              <ol className="mt-3 text-zinc-700 list-disc list-inside">
                <li>Wireless charging compatible on supported iPhone models</li>
                <li>TPU shock absorption</li>
                <li>Made to order in 36 iPhone models</li>
                <li>30-day returns on unused cases</li>
              </ol>
            </div>
            <div>
              <p className="font-medium text-zinc-950">Materials</p>
              <ol className="mt-3 text-zinc-700 list-disc list-inside">
                <li>High-quality, durable material</li>
                <li>Scratch- and fingerprint resistant coating</li>
              </ol>
            </div>
          </div>

          {paymentMessage ? (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <p className="font-medium">Payment not completed</p>
              <p className="mt-1">{paymentMessage}</p>
            </div>
          ) : null}

          <div className="mt-8">
            <div className="bg-gray-50 p-6 sm:rounded-lg sm:p-8">
              <div className="flow-root text-sm">
                <div className="flex items-center justify-between py-1 mt-2">
                  <p className="text-gray-600">Base price</p>
                  <p className="font-medium text-gray-900">
                    {formatPrice(BASE_PRICE / 100)}
                  </p>
                </div>

                {finish === "textured" ? (
                  <div className="flex items-center justify-between py-1 mt-2">
                    <p className="text-gray-600">Textured finish</p>
                    <p className="font-medium text-gray-900">
                      {formatPrice(PRODUCT_PRICES.finish.textured / 100)}
                    </p>
                  </div>
                ) : null}

                {material === "polycarbonate" ? (
                  <div className="flex items-center justify-between py-1 mt-2">
                    <p className="text-gray-600">Soft polycarbonate material</p>
                    <p className="font-medium text-gray-900">
                      {formatPrice(PRODUCT_PRICES.material.polycarbonate / 100)}
                    </p>
                  </div>
                ) : null}

                {magsafeCharger ? (
                  <div className="flex items-center justify-between py-1 mt-2">
                    <p className="text-gray-600">Magnetic wireless charger</p>
                    <p className="font-medium text-gray-900">
                      {formatPrice(
                        PRODUCT_PRICES.accessories.magsafeCharger / 100,
                      )}
                    </p>
                  </div>
                ) : null}

                <div className="my-2 h-px bg-gray-200" />

                <div className="flex items-center justify-between py-2">
                  <p className="font-semibold text-gray-900">Order total</p>
                  <p className="font-semibold text-gray-900">
                    {formatPrice(totalPrice / 100)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-end pb-12">
              <Button
                isLoading={isPending}
                disabled={isPending}
                loadingText="Redirecting to Stripe..."
                onClick={() => handleCheckout()}
                className="px-4 sm:px-6 lg:px-8"
              >
                Check out <ArrowRight className="h-4 w-4 ml-1.5 inline" />
              </Button>
              <p className="mt-4 max-w-sm text-right text-xs leading-5 text-zinc-500">
                Free standard shipping to 34 countries across North America and
                Europe. Estimated delivery 7–14 business days. 30-day returns on
                unused cases; for change-of-mind returns, the customer pays
                return shipping. See our{" "}
                <Link
                  href="/refund-policy"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  Refund &amp; Returns Policy
                </Link>
                . You&apos;ll be redirected to Stripe to pay securely on an
                SSL/TLS-encrypted connection with your debit or credit card. By
                checking out, you agree to our{" "}
                <Link
                  href="/terms"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  Terms
                </Link>
                . Questions before you order?{" "}
                <Link
                  href="/contact"
                  className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
                >
                  Contact support
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DesignPreview;
