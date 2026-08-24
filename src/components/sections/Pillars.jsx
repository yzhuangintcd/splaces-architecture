import { pillars } from "@/data/siteData";
import { FadeInUp } from "@/components/ScrollReveal";

export default function Pillars() {
  return <section className="px-6 py-20 md:px-12 md:py-32"><div className="mx-auto max-w-[1440px]"><p className="mb-12 text-xs uppercase tracking-[0.18em] text-stone-500">02 / Our foundation</p><div className="grid grid-cols-1 gap-px bg-stone-300 md:grid-cols-3">{pillars.map((pillar, index) => <FadeInUp key={pillar.title} delay={index * 0.1} className="min-h-[310px] bg-stone-50 p-7 md:p-9"><span className="text-xs text-emerald-700">{pillar.number}</span><h3 className="display-font mt-16 text-3xl tracking-[-0.02em]">{pillar.title}</h3><p className="mt-5 max-w-sm text-sm leading-6 text-stone-600">{pillar.text}</p>{pillar.items && <ul className="mt-6 grid grid-cols-2 gap-2 text-xs uppercase tracking-[0.12em] text-stone-900">{pillar.items.map((item) => <li key={item}>/ {item}</li>)}</ul>}</FadeInUp>)}</div></div></section>;
}