"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <section id="contact" className="px-6 py-20 md:px-12 md:py-32"><div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-[0.8fr_1.2fr]"><div><p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-700">04 / Start a conversation</p><h2 className="display-font max-w-lg text-5xl leading-[0.98] tracking-[-0.04em] md:text-7xl">Let&apos;s create something beautiful together.</h2></div><form onSubmit={handleSubmit} className="grid gap-7 md:grid-cols-2"><label className="text-xs uppercase tracking-[0.14em]">First name<input required name="firstName" className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700" /></label><label className="text-xs uppercase tracking-[0.14em]">Last name<input required name="lastName" className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700" /></label><label className="text-xs uppercase tracking-[0.14em]">Email<input required type="email" name="email" className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700" /></label><label className="text-xs uppercase tracking-[0.14em]">Phone<input name="phone" className="mt-3 w-full border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700" /></label><label className="text-xs uppercase tracking-[0.14em] md:col-span-2">Message<textarea required name="message" rows="3" className="mt-3 w-full resize-none border-b border-stone-400 bg-transparent py-3 outline-none focus:border-emerald-700" /></label><p className="text-xs leading-5 text-stone-500 md:col-span-2">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</p><button type="submit" className="inline-flex w-fit items-center gap-3 bg-stone-900 px-6 py-4 text-xs uppercase tracking-[0.16em] text-stone-50 transition hover:bg-emerald-800">{submitted ? "Message ready to send" : "Send inquiry"} <ArrowUpRight size={16} /></button></form></div></section>;
}