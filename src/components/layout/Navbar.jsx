"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import splaceArchLogo from "@/data/splace-arch-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 text-white md:px-12 md:py-9">
      <Link href="/" className="inline-flex items-center" aria-label="SPLACES home">
        <Image
          src={splaceArchLogo}
          alt="SPLACES Architecture Studio"
          priority
          className="h-auto w-[185px] brightness-0 invert md:w-[280px]"
        />
      </Link>
      <button type="button" aria-expanded={isOpen} aria-label={isOpen ? "Close navigation" : "Open navigation"} onClick={() => setIsOpen((open) => !open)} className="relative z-30 flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
        {isOpen ? "Close" : "Menu"} {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
      {isOpen ? <nav className="absolute inset-x-0 top-0 -z-10 flex min-h-[100svh] flex-col justify-center gap-5 bg-stone-950 px-6 text-5xl md:px-12 md:text-7xl">
        {[['Work', '#work'], ['About', '#about'], ['Contact', '#contact']].map(([label, href]) => <Link key={href} href={href} onClick={() => setIsOpen(false)} className="display-font tracking-[-0.04em] text-white transition-colors hover:text-emerald-300">{label}</Link>)}
      </nav> : null}
    </header>
  );
}