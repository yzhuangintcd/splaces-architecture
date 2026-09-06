import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import OverlappingImages from "@/components/ParallaxImages";
import { FadeInUp } from "@/components/ScrollReveal";

export default function About() {
  return (
    <section id="about" className="bg-[var(--green)] px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 md:grid-cols-2 md:gap-24">
        <FadeInUp><p className="mb-6 text-xs uppercase tracking-[0.18em] text-emerald-800">01 / Philosophy</p><h2 className="display-font max-w-xl text-4xl leading-tight tracking-[-0.03em] md:text-6xl">Personalized interiors for the way you live.</h2><p className="mt-8 max-w-md text-base leading-7 text-stone-700">We believe the best spaces feel inevitable. They respond to their setting, hold the people inside them, and get better with time.</p><Link href="#contact" className="mt-9 inline-flex items-center gap-2 border-b border-stone-900 pb-2 text-xs uppercase tracking-[0.16em]">Get in touch <ArrowUpRight size={15} /></Link></FadeInUp>
        <FadeInUp delay={0.15}><OverlappingImages /></FadeInUp>
      </div>
    </section>
  );
}