"use server";

import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  topic: z.enum(["order", "returns", "product", "other"]),
  orderNumber: z.string().trim().max(60).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail.")
    .max(5000, "Please keep your message under 5,000 characters."),
  company: z.string().max(200).optional().default(""),
});

const topicLabels = {
  order: "Order status",
  returns: "Return or refund",
  product: "Product question",
  other: "Something else",
} as const;

export type ContactFormState = {
  ok: boolean;
  message: string;
};

export async function sendContactMessage(
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    orderNumber: formData.get("orderNumber") ?? "",
    message: formData.get("message"),
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        "Please check your details and try again.",
    };
  }

  const { name, email, topic, orderNumber, message, company } = parsed.data;

  // Honeypot field: real customers never see or fill this in.
  if (company) {
    return {
      ok: true,
      message: "Thanks for reaching out. We will reply within 1–2 business days.",
    };
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact form: RESEND_API_KEY is not configured.");
    return {
      ok: false,
      message:
        "Our contact form is temporarily unavailable. Please email support@customizephonecase.com directly and we will help you.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const text = [
    "New message from the customizephonecase contact form",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topicLabels[topic]}`,
    `Order number: ${orderNumber || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ??
        "customizephonecase <support@customizephonecase.com>",
      to: process.env.CONTACT_TO_EMAIL ?? "support@customizephonecase.com",
      reply_to: email,
      subject: `[customizephonecase] ${topicLabels[topic]}`,
      text,
    });

    if (error) {
      console.error("Contact form email error:", error);
      return {
        ok: false,
        message:
          "We could not send your message. Please email support@customizephonecase.com directly and we will help you.",
      };
    }

    return {
      ok: true,
      message:
        "Thanks for reaching out. Your message has been sent and we will reply within 1–2 business days.",
    };
  } catch (error) {
    console.error("Contact form unexpected error:", error);
    return {
      ok: false,
      message:
        "We could not send your message. Please email support@customizephonecase.com directly and we will help you.",
    };
  }
}
