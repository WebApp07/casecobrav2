"use client";

import { useQuery } from "@tanstack/react-query";
import { getPaymentStatus } from "./actions";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { formatPrice } from "@/lib/utils";
import { trackGoogleAdsPurchase } from "@/lib/google-ads";
import PhonePreview from "@/components/PhonePreview";

const ThankYou = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "";
  const sessionId = searchParams.get("session_id") || undefined;

  const { data, isError } = useQuery({
    queryKey: ["get-payment-status", orderId, sessionId],
    queryFn: async () => await getPaymentStatus({ orderId, sessionId }),
    retry: 3,
    retryDelay: 500,
    refetchInterval: (query) => (query.state.data === false ? 1500 : false),
  });

  const trackedOrderId = useRef<string | null>(null);

  useEffect(() => {
    if (!data || trackedOrderId.current === data.id) {
      return;
    }

    trackedOrderId.current = data.id;

    // ⚠️ CHECK THIS LINE before deploying:
    // If formatPrice(amount) shows "$1.09" and formatPrice does `amount / 100`,
    // then data.amount is CENTS (109) and this / 100 is CORRECT.
    // If getPaymentStatus already returns dollars (1.09), remove the / 100.
    const dollarAmount = data.amount / 100;

    trackGoogleAdsPurchase({
      orderId: data.id,
      value: dollarAmount,
    });

    // GA4 purchase event (so Google Analytics shows sales too)
    // @ts-ignore
    window.gtag?.("event", "purchase", {
      transaction_id: data.id,
      value: dollarAmount,
      currency: "USD",
    });
  }, [data]);

  if (isError) {
    return (
      <div className="w-full mt-24 flex justify-center px-4">
        <div className="flex max-w-md flex-col items-center gap-2 text-center">
          <h3 className="font-semibold text-xl">
            We could not verify this order
          </h3>
          <p className="text-zinc-600">
            If you have just paid, please check your confirmation email. If you
            need help, contact{" "}
            <a
              href="mailto:support@keyversely.com"
              className="font-medium text-green-700 underline underline-offset-2"
            >
              support@keyversely.com
            </a>{" "}
            with your order number.
          </p>
        </div>
      </div>
    );
  }

  if (data === undefined) {
    return (
      <div className="w-full mt-24 flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
          <h3 className="font-semibold text-xl">Loading your order...</h3>
          <p>This won't take long.</p>
        </div>
      </div>
    );
  }

  if (data === false) {
    return (
      <div className="w-full mt-24 flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
          <h3 className="font-semibold text-xl">Verifying your payment...</h3>
          <p>This might take a moment.</p>
        </div>
      </div>
    );
  }

  const { configuration, billingAddress, shippingAddress, amount } = data;
  const { color } = configuration;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-xl">
          <p className="text-base font-medium text-primary">Thank you!</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Your order is confirmed!
          </h1>
          <p className="mt-2 text-base text-zinc-500">
            We've received your order and are preparing it for delivery.
            Estimated delivery is 7–14 business days.
          </p>

          <div className="mt-12 text-sm font-medium">
            <p className="text-zinc-900">Order number</p>
            <p className="mt-2 text-zinc-500">{orderId}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-200">
          <div className="mt-10 flex flex-auto flex-col">
            <h4 className="font-semibold text-zinc-900">
              You made a great choice!
            </h4>
            <p className="mt-2 text-sm text-zinc-600">
              We at customizephonecase believe that a phone case doesn't only
              need to look good, but also last you for the years to come. Every
              case is made to order. If it arrives defective, damaged, or not
              what you ordered, contact us within 30 days and we&apos;ll replace
              it or refund you.
            </p>
          </div>
        </div>

        <div className="flex space-x-6 overflow-hidden mt-4 rounded-xl bg-gray-900/5 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl">
          <PhonePreview
            croppedImageUrl={configuration.croppedImageUrl!}
            color={color!}
            customColor={configuration.customColor}
          />
        </div>

        <div>
          <div className="grid grid-cols-2 gap-x-6 py-10 text-sm">
            <div>
              <p className="font-medium text-gray-900">Shipping address</p>
              <div className="mt-2 text-zinc-700">
                <address className="not-italic">
                  <span className="block">{shippingAddress?.name}</span>
                  <span className="block">{shippingAddress?.street}</span>
                  <span className="block">
                    {shippingAddress?.city}
                    {shippingAddress?.state
                      ? `, ${shippingAddress.state}`
                      : ""}{" "}
                    {shippingAddress?.postalCode}
                  </span>
                  <span className="block">{shippingAddress?.country}</span>
                </address>
              </div>
            </div>
            <div>
              <p className="font-medium text-gray-900">Billing address</p>
              <div className="mt-2 text-zinc-700">
                <address className="not-italic">
                  <span className="block">{billingAddress?.name}</span>
                  <span className="block">{billingAddress?.street}</span>
                  <span className="block">
                    {billingAddress?.city}
                    {billingAddress?.state
                      ? `, ${billingAddress.state}`
                      : ""}{" "}
                    {billingAddress?.postalCode}
                  </span>
                  <span className="block">{billingAddress?.country}</span>
                </address>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 border-t border-zinc-200 py-10 text-sm">
            <div>
              <p className="font-medium text-zinc-900">Payment status</p>
              <p className="mt-2 text-zinc-700">Paid</p>
            </div>

            <div>
              <p className="font-medium text-zinc-900">Shipping method</p>
              <p className="mt-2 text-zinc-700">
                International standard shipping, 7–14 business days
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 border-t border-zinc-200 pt-10 text-sm">
          <div className="flex justify-between">
            <p className="font-medium text-zinc-900">Subtotal</p>
            <p className="text-zinc-700">{formatPrice(amount)}</p>
          </div>
          <div className="flex justify-between">
            <p className="font-medium text-zinc-900">Shipping</p>
            <p className="text-zinc-700">{formatPrice(0)}</p>
          </div>
          <div className="flex justify-between">
            <p className="font-medium text-zinc-900">Total</p>
            <p className="text-zinc-700">{formatPrice(amount)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
