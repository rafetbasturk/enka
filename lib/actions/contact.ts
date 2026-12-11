"use server";

import { Resend } from "resend";
import { ContactNotification } from "@/components/emails/ContactNotification";

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactEmail(formData: FormData) {
  if (!(formData instanceof FormData)) return { success: false };

  const website = formData.get("website");
  if (website !== null && website !== "") return { success: true };

  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const phone = readField(formData, "phone");
  const message = readField(formData, "message");

  if (
    !name || name.length > 120 || /[\r\n]/.test(name) ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 50 || !message || message.length > 5000
  ) {
    return { success: false };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECEIVER_EMAIL?.trim();
  if (!apiKey || !recipient) {
    console.error("Contact email is missing its environment configuration.");
    return { success: false };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "En-Ka Website <rafet@en-ka.net>",
      to: [recipient],
      subject: `New Contact Form Submission: ${name}`,
      react: ContactNotification({ name, email, phone, message }),
    });

    if (error) {
      console.error("Contact email was rejected by Resend:", error.name);
      return { success: false };
    }

    return { success: true };
  } catch {
    console.error("Contact email request failed.");
    return { success: false };
  }
}
