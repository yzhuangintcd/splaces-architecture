"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { services } from "@/data/siteData";

const EASE = [0.21, 0.47, 0.32, 0.98];

// Services list + "drawing sheet". Hovering, focusing or tapping a service swaps
// the project shown on the sheet and updates its title block.
export default function Services() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = services[active];
  const sheetNumber = (index) => `S-${String(index + 1).padStart(2, "0")}`;

  return (
    <section id="services" className="border-t border-stone-300 px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-700">03 / Services</p>
          <h2 className="display-font text-5xl leading-[0.98] tracking-[-0.04em] md:text-7xl">What we design.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-stone-700">From the first sketch to the finished space.</p>
        </div>

        {/* Drawing sheet: thin frame, image area, and a title block like an architectural drawing */}
        <figure id="services-sheet" aria-live="polite" className="self-center border border-stone-900 bg-white p-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-50">
            {services.map((service, index) => (
              <motion.img
                key={service.image}
                src={service.image}
                alt={index === active ? `${service.project}: ${service.caption}` : ""}
                aria-hidden={index !== active}
                initial={false}
                animate={{ opacity: index === active ? 1 : 0, scale: index === active || reduceMotion ? 1 : 1.04 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                className={`absolute inset-0 h-full w-full ${service.fit === "contain" ? "bg-white object-contain p-4" : "object-cover"}`}
              />
            ))}
          </div>

          <figcaption className="mt-3 grid grid-cols-[1fr_auto] border border-stone-900 text-stone-900 sm:grid-cols-[1.4fr_1fr_auto]">
            <div className="border-r border-stone-900 px-4 py-3">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-stone-500">Project</span>
              <span className="display-font mt-1 block text-xl">{current.project}</span>
              <span className="mt-0.5 block text-sm text-stone-600">{current.caption}</span>
            </div>
            <div className="hidden border-r border-stone-900 px-4 py-3 sm:block">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-stone-500">Service</span>
              <span className="mt-1 block text-sm">{current.title}</span>
            </div>
            <div className="px-4 py-3 text-right">
              <span className="block text-[10px] uppercase tracking-[0.16em] text-stone-500">Sheet</span>
              <span className="mt-1 block text-sm tabular-nums">
                {sheetNumber(active)} / {String(services.length).padStart(2, "0")}
              </span>
            </div>
          </figcaption>
        </figure>

        <ul className="border-t border-stone-300 lg:col-start-1 lg:row-start-2">
            {services.map((service, index) => {
              const isActive = index === active;
              return (
                <li key={service.title} className="border-b border-stone-300">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="services-sheet"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    className={`relative block w-full py-5 pl-5 pr-4 text-left transition-colors duration-300 ${isActive ? "bg-stone-900/[0.04]" : "hover:bg-stone-900/[0.02]"}`}
                  >
                    <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-[3px] bg-emerald-700 transition-transform duration-300 ${isActive ? "scale-y-100" : "scale-y-0"}`} />
                    <span className={`display-font block text-2xl tracking-[-0.02em] transition-colors duration-300 md:text-3xl ${isActive ? "text-emerald-700" : "text-stone-900"}`}>
                      {service.title}
                    </span>
                    <span className="mt-1 block text-sm text-stone-600">{service.summary}</span>
                  </button>
                </li>
              );
            })}
        </ul>
      </div>
    </section>
  );
}
