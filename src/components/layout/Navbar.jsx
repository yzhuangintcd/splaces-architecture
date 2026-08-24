import Image from "next/image";
import Link from "next/link";
import splaceArchLogo from "@/data/splace-arch-logo.png";

export default function Navbar() {
  return (
    <header className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-12">
      <Link href="/" className="inline-flex items-center" aria-label="SPLACES home">
        <Image
          src={splaceArchLogo}
          alt="SPLACES Architecture Studio"
          priority
          className="h-auto w-[180px] md:w-[300px]"
        />
      </Link>
      <nav className="flex items-center gap-7 text-xs uppercase tracking-[0.16em] text-stone-600">
        <Link href="#work" className="transition-colors hover:text-stone-950">Work</Link>
        <Link href="#about" className="transition-colors hover:text-stone-950">About</Link>
        <Link href="#contact" className="border-b border-emerald-700 pb-1 text-stone-950">Contact us</Link>
      </nav>
    </header>
  );
}