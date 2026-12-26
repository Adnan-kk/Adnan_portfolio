import { Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import TechIcon from "@/components/ui/TechIcon";
import { aiTools, tech } from "@/data/content";

const main = ["WordPress", "Shopify", "WooCommerce", "Elementor", "Meta Ads", "Figma", "Next.js"];

export default function Skills() {
  const groups = Object.entries(tech);
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Skills &amp; tools</span>
          <h2 id="skills-title" className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-semibold leading-[1.3] text-white">
            The platforms and tools <span className="text-dim">I use on client projects.</span>
          </h2>
        </Reveal>

        {/* Main tools in glowing rings */}
        <ul className="mt-16 grid grid-cols-2 gap-y-12 sm:grid-cols-3 lg:grid-cols-7">
          {main.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 0.07} y={30} className="flex flex-col items-center text-center">
              <span className="group relative grid size-28 place-items-center sm:size-32">
                <span aria-hidden="true" className="absolute inset-0 rounded-full border border-line-2" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-full border-2 border-transparent border-t-accent [filter:drop-shadow(0_0_6px_rgba(253,91,56,0.8))] motion-reduce:animate-none"
                  style={{ animationDelay: `${i * -0.9}s` }}
                />
                <span className="grid size-[72%] place-items-center rounded-full bg-ink-2 transition-transform duration-500 group-hover:scale-110">
                  <TechIcon name={t} size={34} />
                </span>
              </span>
              <span className="mt-5 font-display text-lg font-semibold text-white">{t}</span>
            </Reveal>
          ))}
        </ul>

        {/* Everything else, grouped */}
        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map(([group, list], i) => (
            <Reveal key={group} delay={(i % 3) * 0.06} className="spotlight rounded-[15px] bg-ink-2 p-7">
              <h3 className="font-display text-lg font-semibold">{group}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {list.map((t) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white/5 py-1.5 pl-2.5 pr-3.5 text-sm text-mist">
                    <TechIcon name={t} size={16} />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal delay={0.12} className="relative overflow-hidden rounded-[15px] bg-accent p-7 text-white shadow-[0_0_60px_-15px_rgba(253,91,56,0.8)]">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">AI tools</h3>
              <Sparkles size={20} />
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {aiTools.map((t) => (
                <li key={t} className="inline-flex items-center gap-2 rounded-full bg-black/15 py-1.5 pl-2.5 pr-3.5 text-sm font-semibold">
                  <TechIcon name={t} mono size={16} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/80">Used to speed up development.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
