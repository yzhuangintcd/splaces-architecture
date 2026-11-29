"use client";

import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { contact } from "@/data/siteData";

// .env.local overrides; otherwise the studio's details from siteData.js are used.
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || contact.whatsapp[0];
const PLACEHOLDER_NUMBER = "12345678910";
const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || contact.email).trim();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass = "mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700";

export default function ContactForm() {
  const [sentVia, setSentVia] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const channel = event.nativeEvent.submitter?.value === "email" ? "email" : "whatsapp";
    const formData = new FormData(event.currentTarget);
    const field = (name) => String(formData.get(name) || "").trim();
    const name = `${field("firstName")} ${field("lastName")}`.trim();

    const lines = [
      "Hello SPLACES, I would like to discuss a project.",
      "",
      `Name: ${name}`,
      `Email: ${field("email")}`,
      `Phone: ${field("phone") || "Not provided"}`,
      "",
      "Message:",
      field("message"),
    ].join("\n");

    if (channel === "email") {
      if (!EMAIL_PATTERN.test(CONTACT_EMAIL)) {
        setSentVia(null);
        setError("Email is not configured yet. Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local.");
        return;
      }
      const subject = `Project enquiry from ${name}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
    } else {
      const sanitizedNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
      if (!sanitizedNumber || sanitizedNumber === PLACEHOLDER_NUMBER || sanitizedNumber.length < 8) {
        setSentVia(null);
        setError("WhatsApp is not configured yet. Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local using digits and country code.");
        return;
      }
      window.open(`https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(lines)}`, "_blank", "noopener,noreferrer");
    }

    setSentVia(channel);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-700">05 / Start a conversation</p>
          <h2 className="display-font max-w-lg text-5xl leading-[0.98] tracking-[-0.04em] md:text-7xl">
            Let&apos;s create something beautiful together.
          </h2>
          <div className="mt-9 flex flex-col items-start gap-4 text-xs tracking-[0.16em]">
            {CONTACT_EMAIL ? (
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 border-b border-stone-900 pb-2">
                {CONTACT_EMAIL} <ArrowUpRight size={15} />
              </a>
            ) : null}
            {contact.whatsapp.map((number) => (
              <a key={number} href={`https://wa.me/${number.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-stone-900 pb-2">
                WhatsApp {number} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-7 md:grid-cols-2">
          <label className="text-xs uppercase tracking-[0.14em]">
            First name
            <input required name="firstName" className={inputClass} />
          </label>

          <label className="text-xs uppercase tracking-[0.14em]">
            Last name
            <input required name="lastName" className={inputClass} />
          </label>

          <label className="text-xs uppercase tracking-[0.14em]">
            Email
            <input required type="email" name="email" className={inputClass} />
          </label>

          <label className="text-xs uppercase tracking-[0.14em]">
            Phone
            <input name="phone" className={inputClass} />
          </label>

          <label className="text-xs uppercase tracking-[0.14em] md:col-span-2">
            Message
            <textarea required name="message" rows="3" className={`${inputClass} resize-none`} />
          </label>

          <p className="text-xs leading-5 text-stone-500 md:col-span-2">
            Choose how to send: WhatsApp or your email app will open with your message ready to go.
          </p>

          {error ? <p className="text-xs leading-5 text-red-700 md:col-span-2">{error}</p> : null}

          <div className="flex flex-wrap gap-4 md:col-span-2">
            <button
              type="submit"
              name="channel"
              value="whatsapp"
              className="inline-flex w-fit items-center gap-3 bg-stone-900 px-6 py-4 text-xs uppercase tracking-[0.16em] text-stone-50 transition hover:bg-emerald-800"
            >
              {sentVia === "whatsapp" ? "Open WhatsApp again" : "Send via WhatsApp"} <ArrowUpRight size={16} />
            </button>
            <button
              type="submit"
              name="channel"
              value="email"
              className="inline-flex w-fit items-center gap-3 border border-stone-900 px-6 py-4 text-xs uppercase tracking-[0.16em] text-stone-900 transition hover:bg-stone-900 hover:text-stone-50"
            >
              {sentVia === "email" ? "Open email again" : "Send via email"} <Mail size={16} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
