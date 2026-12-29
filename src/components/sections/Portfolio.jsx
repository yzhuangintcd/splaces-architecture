"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { recentWorks } from "@/data/siteData";
import { FadeInUp } from "@/components/ScrollReveal";

// Horizontal slide-through of projects. Scroll/swipe sideways, drag the track
// with a trackpad, or use the arrow buttons. Images enlarge slightly on hover.
export default function Portfolio() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const slide = (direction) => {
    const track = trackRef.current;
    const card = track?.querySelector("article");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section id="work" className="border-t border-stone-300 py-20 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 flex items-end justify-between gap-6 px-6 md:mb-14 md:px-12">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-700">05 / Selected work</p>
            <h2 className="display-font text-5xl tracking-[-0.04em] md:text-7xl">Recent works.</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => slide(-1)} disabled={atStart} aria-label="Previous project" className="flex h-12 w-12 items-center justify-center border border-stone-900 transition hover:bg-stone-900 hover:text-stone-50 disabled:pointer-events-none disabled:opacity-30">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => slide(1)} disabled={atEnd} aria-label="Next project" className="flex h-12 w-12 items-center justify-center border border-stone-900 transition hover:bg-stone-900 hover:text-stone-50 disabled:pointer-events-none disabled:opacity-30">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <FadeInUp>
          <div
            ref={trackRef}
            onScroll={update}
            tabIndex={0}
            aria-label="Projects"
            className="flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto scroll-smooth px-6 pb-2 outline-none [scrollbar-width:none] md:scroll-px-12 md:gap-8 md:px-12 [&::-webkit-scrollbar]:hidden"
          >
            {recentWorks.map((work) => (
              <article key={work.title} className="group w-[82vw] shrink-0 snap-start sm:w-[58vw] lg:w-[38vw] xl:w-[34vw]">
                <div data-cursor="" className={`aspect-[3/2] overflow-hidden md:aspect-[4/3] ${work.fit === "contain" ? "bg-white p-3 md:p-5" : "bg-stone-300"}`}>
                  <img
                    src={work.image}
                    alt={`${work.title}: ${work.tagline}`}
                    loading="lazy"
                    draggable="false"
                    className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${work.fit === "contain" ? "object-contain" : "object-cover"}`}
                  />
                </div>
                <div className="mt-5 border-t border-stone-300 px-1 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-500">{work.category}</p>
                  <h3 className="display-font mt-2 text-2xl tracking-[-0.02em]">{work.title}</h3>
                  <p className="display-font mt-1 italic text-emerald-700">{work.tagline}</p>
                  <p className="mt-3 max-w-[60ch] text-sm leading-6 text-stone-600">{work.description}</p>
                </div>
              </article>
            ))}
          </div>
        </FadeInUp>

        {/* Progress line in the palette green */}
        <div className="mx-6 mt-10 h-px bg-stone-300 md:mx-12" aria-hidden="true">
          <div className="h-px bg-[var(--green)] transition-[width] duration-300" style={{ width: `${Math.max(progress, 0.08) * 100}%` }} />
        </div>
      </div>
    </section>
  );
}
