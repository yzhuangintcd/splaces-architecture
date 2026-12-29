"use client";

import { ArrowDownRight, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/siteData";

// Phones: the photo sits in a landscape frame at the top with the text below it, because a wide
// photo filling a tall screen shows only about a quarter of itself. Tablet and up: full-screen photo.
export default function Hero() {
  const heroRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[activeSlide];

  return (
    <section ref={heroRef} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-stone-50 text-stone-900 md:block md:bg-stone-900 md:text-white">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden md:absolute md:inset-0 md:-z-10 md:aspect-auto">
      <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0 max-md:transform-none!">
        <AnimatePresence initial={false} mode="sync">
          <motion.img
            key={slide.image}
            src={slide.image}
            fetchPriority="low" // hidden behind the opening at first; lets the animation load sooner
            alt={`${slide.location || "Project"} designed by SPLACES`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,16,14,0.62),rgba(12,16,14,0)_50%)] md:bg-[linear-gradient(180deg,rgba(12,16,14,0.52),rgba(12,16,14,0.12)_48%,rgba(12,16,14,0.76))]" />
      </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-[1600px] grow flex-col justify-between gap-10 px-6 pb-8 pt-9 md:min-h-[100svh] md:px-12 md:pb-10 md:pt-40">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <AnimatePresence mode="wait">
            <motion.div key={slide.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.7 }}>
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-emerald-700 md:text-emerald-300">{slide.eyebrow}</p>
              <h1 className="display-font max-w-4xl text-[clamp(3.5rem,9vw,9rem)] leading-[0.84] tracking-[-0.06em]">{slide.title}</h1>
            </motion.div>
          </AnimatePresence>
          <p className="max-w-[17rem] border-l border-emerald-700 pl-4 text-sm font-semibold uppercase leading-6 tracking-[0.12em] md:border-emerald-300/80 md:text-base md:text-white md:drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] md:pt-2">The partner to bring your dreams to life.</p>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-stone-600 md:text-white/75"><ArrowDownRight size={16} /> Scroll to explore</div>
          <div className="flex items-end justify-between gap-8 md:min-w-[22rem]">
            <p className="text-xs uppercase tracking-[0.16em] text-stone-600 md:text-white/65">{slide.location ?? ""}</p>
            <div className="flex items-center gap-3">
              {heroSlides.map((item, index) => <button key={item.title} type="button" aria-label={`Show slide ${index + 1}`} onClick={() => setActiveSlide(index)} className={`relative h-px transition-all before:absolute before:inset-x-0 before:-inset-y-4 before:content-[''] ${index === activeSlide ? "w-12 bg-emerald-700 md:bg-emerald-300" : "w-5 bg-stone-400 md:bg-white/50"}`} />)}
              <ArrowRight size={16} className="ml-2 text-emerald-700 md:text-emerald-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
