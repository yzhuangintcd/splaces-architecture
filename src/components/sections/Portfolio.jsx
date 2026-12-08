import { recentWorks } from "@/data/siteData";
import { FadeInUp } from "@/components/ScrollReveal";

export default function Portfolio() {
  return (
    <section id="work" className="bg-stone-900 py-20 text-stone-50 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-400">04 / Selected work</p>
            <h2 className="display-font text-5xl tracking-[-0.04em] md:text-7xl">Recent works.</h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.16em] text-stone-400 md:block">
            {String(recentWorks.length).padStart(2, "0")} projects
          </span>
        </div>

        {/* Uniform grid: equal columns, equal gaps, all cards top-aligned */}
        <div className="grid gap-14 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {recentWorks.map((work, index) => (
            <FadeInUp key={work.title} delay={(index % 3) * 0.1}>
              <article>
                {/* data-cursor (no label) makes the cursor ring enlarge over the image */}
                <div data-cursor="" className={`relative aspect-[4/3] overflow-hidden ${work.fit === "contain" ? "bg-white p-5" : "bg-stone-700"}`}>
                  <img
                    src={work.image}
                    alt={`${work.title}: ${work.tagline}`}
                    loading="lazy"
                    className={`h-full w-full ${work.fit === "contain" ? "object-contain" : "object-cover"}`}
                  />
                  {work.status ? (
                    <span className="absolute left-4 top-4 bg-stone-900 px-3 py-1.5 text-xs text-stone-50">{work.status}</span>
                  ) : null}
                </div>
                <div className="mt-5 border-t border-stone-700 px-1 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-400">{work.category}</p>
                  <h3 className="display-font mt-2 text-2xl tracking-[-0.02em] text-stone-50">{work.title}</h3>
                  <p className="display-font mt-1 italic text-emerald-400">{work.tagline}</p>
                  <p className="mt-3 text-sm leading-6 text-stone-300">{work.description}</p>
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
