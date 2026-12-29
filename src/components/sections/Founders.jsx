import { founders } from "@/data/siteData";
import { FadeInUp } from "@/components/ScrollReveal";

function Portrait({ founder }) {
  if (founder.image) {
    return <img loading="lazy" src={founder.image} alt={`Portrait of ${founder.name}`} className="h-full w-full object-cover object-[center_20%]" />;
  }

  // Placeholder until the real portrait arrives — set `image` in siteData.js.
  const initials = founder.name.split(" ").map((part) => part[0]).join("").slice(0, 2);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-stone-900/10">
      <span className="display-font text-7xl tracking-[-0.04em] text-stone-900/40 md:text-8xl">{initials}</span>
      <span className="text-[10px] uppercase tracking-[0.18em] text-stone-600">Portrait coming soon</span>
    </div>
  );
}

export default function Founders() {
  return (
    <section id="founders" className="border-t border-stone-300 px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <FadeInUp className="mb-14 md:mb-20">
          <p className="mb-5 text-xs uppercase tracking-[0.18em] text-emerald-800">04 / The founders</p>
          <h2 className="display-font max-w-2xl text-5xl leading-[0.98] tracking-[-0.04em] md:text-7xl">The people behind the spaces.</h2>
        </FadeInUp>

        <div className="grid max-w-5xl grid-cols-2 gap-4 md:gap-10">
          {founders.map((founder, index) => (
            <FadeInUp key={founder.name} delay={index * 0.12}>
              <article>
                <div className="aspect-[4/5] overflow-hidden">
                  <Portrait founder={founder} />
                </div>
                <div className="mt-4 border-t border-stone-900/25 pt-4 md:mt-6 md:pt-5">
                  <p className="mb-2 text-xs uppercase tracking-[0.18em] text-emerald-800 md:mb-3">Co-founder</p>
                  <h3 className="display-font text-xl leading-tight tracking-[-0.02em] sm:text-3xl md:text-4xl">{founder.name}</h3>
                  <p className="mt-2 text-sm text-stone-700">{founder.credentials}</p>
                </div>
                {founder.bio ? <p className="mt-4 max-w-md text-sm leading-6 text-stone-700 md:mt-5 md:text-base md:leading-7">{founder.bio}</p> : null}
                <ul className="mt-4 grid gap-2 text-xs text-stone-900 md:mt-5 md:grid-cols-2 md:uppercase md:tracking-[0.12em]">
                  {founder.focus.map((item) => <li key={item}>/ {item}</li>)}
                </ul>
              </article>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
