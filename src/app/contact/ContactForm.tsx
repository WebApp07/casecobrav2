"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { sendContactMessage, type ContactFormState } from "./actions";
import { cn } from "@/lib/utils";

const inputClass =
  "mt-2 h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 disabled:cursor-not-allowed disabled:bg-gray-50";

const topicLabels: Record<string, string> = {
  order: "Order status",
  returns: "Return or refund",
  product: "Product question",
  other: "Something else",
};

const buildMailtoHref = (formData: FormData) => {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const topic = String(formData.get("topic") ?? "other");
  const orderNumber = String(formData.get("orderNumber") ?? "");
  const message = String(formData.get("message") ?? "");

  const body = [
    "New message from the customizephonecase contact form",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topicLabels[topic] ?? "Something else"}`,
    `Order number: ${orderNumber || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  return `mailto:support@customizephonecase.com?subject=${encodeURIComponent(
    `[customizephonecase] ${topicLabels[topic] ?? "Website inquiry"}`,
  )}&body=${encodeURIComponent(body)}`;
};

const ContactForm = () => {
  const [state, setState] = useState<ContactFormState | null>(null);
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const mailtoHref = buildMailtoHref(formData);

    setIsPending(true);
    setState(null);
    setFallbackHref(null);

    try {
      const result = await sendContactMessage(formData);
      setState(result);
      if (result.ok) {
        form.reset();
      } else {
        setFallbackHref(mailtoHref);
      }
    } catch {
      setFallbackHref(mailtoHref);
      setState({
        ok: false,
        message:
          "We could not send your message. Please email support@customizephonecase.com directly and we will help you.",
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            disabled={isPending}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            disabled={isPending}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="topic">What can we help with?</Label>
          <select
            id="topic"
            name="topic"
            defaultValue="order"
            disabled={isPending}
            className={inputClass}
          >
            <option value="order">Order status</option>
            <option value="returns">Return or refund</option>
            <option value="product">Product question</option>
            <option value="other">Something else</option>
          </select>
        </div>
        <div>
          <Label htmlFor="orderNumber">
            Order number <span className="font-normal text-zinc-500">(optional)</span>
          </Label>
          <input
            id="orderNumber"
            name="orderNumber"
            type="text"
            maxLength={60}
            disabled={isPending}
            className={inputClass}
            placeholder="e.g. cm0abc123"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          disabled={isPending}
          className={cn(inputClass, "h-auto resize-y py-3")}
          placeholder="Tell us what happened, and include your order number if you have one."
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <Label htmlFor="company">Company</Label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state ? (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "flex items-start gap-2 rounded-md border p-3 text-sm",
            state.ok
              ? "border-green-200 bg-green-50 text-green-900"
              : "border-red-200 bg-red-50 text-red-900",
          )}
        >
          {state.ok ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <div>
            <p>{state.message}</p>
            {!state.ok ? (
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-medium">
                <a
                  href="mailto:support@customizephonecase.com"
                  className="underline decoration-current underline-offset-2"
                >
                  Email support@customizephonecase.com
                </a>
                {fallbackHref ? (
                  <a
                    href={fallbackHref}
                    className="underline decoration-current underline-offset-2"
                  >
                    Open this message in your email app
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-zinc-500">
          By sending a message, you agree to our{" "}
          <Link
            href="/privacy"
            className="font-medium text-green-700 underline decoration-green-700/30 underline-offset-2 hover:decoration-green-700"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          isLoading={isPending}
          loadingText="Sending"
          className="w-full sm:w-auto"
        >
          Send message
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
