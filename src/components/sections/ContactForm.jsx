"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15551234567";
const PLACEHOLDER_NUMBER = "12345678910";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const sanitizedNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

    if (!sanitizedNumber || sanitizedNumber === PLACEHOLDER_NUMBER || sanitizedNumber.length < 8) {
      setSubmitted(false);
      setError("WhatsApp is not configured yet. Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local using digits and country code.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const text = [
      "Hello SPLACES, I would like to discuss a project.",
      "",
      `Name: ${firstName} ${lastName}`.trim(),
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-700">04 / Start a conversation</p>
          <h2 className="display-font max-w-lg text-5xl leading-[0.98] tracking-[-0.04em] md:text-7xl">
            Let&apos;s create something beautiful together.
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-7 md:grid-cols-2">
          <label className="text-xs uppercase tracking-[0.14em]">
            First name
            <input
              required
              name="firstName"
              className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700"
            />
          </label>

          <label className="text-xs uppercase tracking-[0.14em]">
            Last name
            <input
              required
              name="lastName"
              className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700"
            />
          </label>

          <label className="text-xs uppercase tracking-[0.14em]">
            Email
            <input
              required
              type="email"
              name="email"
              className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700"
            />
          </label>

          <label className="text-xs uppercase tracking-[0.14em]">
            Phone
            <input
              name="phone"
              className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700"
            />
          </label>

          <label className="text-xs uppercase tracking-[0.14em] md:col-span-2">
            Message
            <textarea
              required
              name="message"
              rows="3"
              className="mt-3 w-full resize-none border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700"
            />
          </label>

          <p className="text-xs leading-5 text-stone-500 md:col-span-2">
            By sending this form, you will continue in WhatsApp to complete your message.
          </p>

          {error ? (
            <p className="text-xs leading-5 text-red-700 md:col-span-2">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="inline-flex w-fit items-center gap-3 bg-stone-900 px-6 py-4 text-xs uppercase tracking-[0.16em] text-stone-50 transition hover:bg-emerald-800"
          >
            {submitted ? "Open WhatsApp again" : "Send via WhatsApp"} <ArrowUpRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
