import { ArrowDownRight } from "lucide-react";
import { heroImage } from "@/data/siteData";
import { FadeInUp } from "@/components/ScrollReveal";

export default function Hero() {
  return (
    <section className="px-6 pb-20 md:px-12 md:pb-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 pb-14 md:grid-cols-[1.4fr_0.6fr] md:items-end">
          <FadeInUp><h1 className="display-font max-w-4xl text-5xl leading-[0.98] tracking-[-0.04em] md:text-8xl">The partner to bring your dream into reality.</h1></FadeInUp>
          <FadeInUp delay={0.15} className="md:pb-2"><blockquote className="border-l border-emerald-700 pl-5 text-sm leading-6 text-stone-600">“The future belongs to those who believe in the beauty of their dreams.”<cite className="mt-3 block text-xs not-italic uppercase tracking-[0.14em] text-stone-950">Eleanor Roosevelt</cite></blockquote></FadeInUp>
        </div>
        <FadeInUp delay={0.2}><div className="relative aspect-[16/8] overflow-hidden bg-stone-300"><img src={heroImage} alt="Modern concrete home nestled in greenery" className="h-full w-full object-cover" /><div className="absolute bottom-5 left-5 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white"><ArrowDownRight size={16} /> Scroll to explore</div></div></FadeInUp>
      </div>
    </section>
  );
}