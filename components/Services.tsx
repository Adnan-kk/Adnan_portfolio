import { ArrowUpRight, Code2, Megaphone, RefreshCcw, ShoppingBag, ShoppingCart, TrendingUp } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/content";

export function ViewAll({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2">
      <span className="rounded-full border border-white/40 px-5 py-2 font-display text-xs font-semibold uppercase text-white transition-colors group-hover:border-accent group-hover:bg-accent">
        {label}
      </span>
      <span className="grid size-9 place-items-center rounded-full border border-line-2 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:text-accent">
        <ArrowUpRight size={15} />
      </span>
    </a>
  );
}

const cta: Record<string, string> = {
  "WordPress Development": "Plan a website",
  "WooCommerce Development": "Start a store",
  "Shopify Development": "Build on Shopify",
  "Frontend Development": "Discuss a build",
  "Digital Marketing": "Plan a campaign",
  "Website Redesign": "Plan a redesign",
  "Hosting & Maintenance": "Set up hosting",
};

const tile = "rounded-2xl border border-white/10 bg-gradient-to-b from-[#232326] to-[#18181b] shadow-[0_20px_40px_-18px_rgba(0,0,0,0.9)]";
const chip = "grid place-items-center rounded-xl border border-white/10 bg-[#1d1d20] text-white transition-all duration-500 group-hover:border-accent/50 group-hover:text-accent group-hover:shadow-[0_0_24px_-4px_rgba(253,91,56,0.7)]";
const bar = (w: string, c = "bg-white/15") => <span className={`block h-1.5 rounded-full ${c} ${w}`} />;

// Small illustration at the top of each card, built from shapes rather than images.
function Art({ title }: { title: string }) {
  switch (title) {
    case "WordPress Development":
      return (
        <div className="flex items-center gap-3">
          <div className={`${tile} w-44 p-4`}>
            <div className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-white/30" />)}</div>
            <div className="mt-4 space-y-2">{bar("w-24", "bg-white/40")}{bar("w-32")}{bar("w-28")}</div>
            <span className="mt-4 block h-5 w-14 rounded-full bg-accent shadow-[0_0_20px_-2px_rgba(253,91,56,0.8)]" />
          </div>
          <span className={`${chip} h-24 w-11`}>
            <Code2 size={16} />
          </span>
        </div>
      );
    case "WooCommerce Development":
      return (
        <div className="flex items-end gap-3">
          <div className={`${tile} w-36 p-3`}>
            <div className="h-16 rounded-lg bg-gradient-to-br from-accent/40 to-accent/5" />
            <div className="mt-3 space-y-1.5">{bar("w-20", "bg-white/40")}{bar("w-12")}</div>
          </div>
          <span className={`${chip} size-12 animate-float motion-reduce:animate-none`}>
            <ShoppingCart size={18} />
          </span>
        </div>
      );
    case "Shopify Development":
      return (
        <div className="relative grid grid-cols-2 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`${tile} size-16 p-2`}>
              <div className={`h-8 rounded-md ${i === 1 ? "bg-accent/50" : "bg-white/10"}`} />
              <div className="mt-1.5">{bar("w-8")}</div>
            </div>
          ))}
          <span className={`${chip} absolute -right-6 -top-4 size-11 animate-float motion-reduce:animate-none`}>
            <ShoppingBag size={17} />
          </span>
        </div>
      );
    case "Frontend Development":
      return (
        <div className={`${tile} w-52 p-4 font-mono text-[10px] leading-5`}>
          <p><span className="text-accent">const</span> <span className="text-white">site</span> = {"{"}</p>
          <p className="pl-3 text-fog">fast: <span className="text-[#ffb547]">true</span>,</p>
          <p className="pl-3 text-fog">mobile: <span className="text-[#ffb547]">true</span>,</p>
          <p>{"}"}<span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-[blink_1s_steps(1)_infinite] bg-accent motion-reduce:animate-none" /></p>
        </div>
      );
    case "Digital Marketing":
      return (
        <div className="relative grid size-44 place-items-center">
          <span className="absolute inset-0 rounded-full border border-white/10" />
          <span className="absolute inset-7 rounded-full border border-white/10" />
          <span className="absolute inset-0 animate-[spin_12s_linear_infinite] motion-reduce:animate-none">
            {[0, 90, 180, 270].map((d) => (
              <span key={d} className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-white/40" style={{ transform: `rotate(${d}deg) translateX(88px)` }} />
            ))}
          </span>
          <span className="absolute h-16 w-px bg-white/20" />
          <span className={`${chip} absolute -top-1 size-11`}>
            <Megaphone size={16} />
          </span>
          <span className="size-2.5 rounded-full bg-accent shadow-[0_0_14px_rgba(253,91,56,0.9)]" />
          <span className={`${chip} absolute -bottom-1 size-11`}>
            <TrendingUp size={16} />
          </span>
        </div>
      );
    case "Website Redesign":
      return (
        <div className="flex items-center gap-3">
          <div className={`${tile} w-24 p-3 opacity-50`}>
            <div className="h-8 rounded bg-white/10" />
            <div className="mt-2 space-y-1.5">{bar("w-14")}{bar("w-10")}</div>
          </div>
          <span className={`${chip} size-10`}>
            <RefreshCcw size={15} className="animate-[spin_6s_linear_infinite] motion-reduce:animate-none" />
          </span>
          <div className={`${tile} w-28 p-3`}>
            <div className="h-10 rounded bg-gradient-to-br from-accent/50 to-accent/10" />
            <div className="mt-2 space-y-1.5">{bar("w-16", "bg-white/40")}{bar("w-12")}</div>
          </div>
        </div>
      );
    default:
      return (
        <div className="flex items-end gap-4">
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`${tile} flex w-36 items-center justify-between rounded-xl px-3 py-2.5`}>
                {bar("w-14")}
                <span className={`size-1.5 rounded-full ${i === 1 ? "animate-pulse bg-accent" : "bg-[#28c840]"}`} />
              </div>
            ))}
          </div>
          <div className="flex h-24 items-end gap-1">
            {[40, 65, 50, 85, 70, 95].map((h, i) => (
              <span key={i} className={`w-2 rounded-t ${i === 5 ? "bg-accent shadow-[0_0_14px_rgba(253,91,56,0.8)]" : "bg-white/15"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
  }
}

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <Reveal className="text-center">
          <span className="eyebrow">What I do</span>
          <h2 id="services-title" className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-tight text-white">
            What I build <span className="font-extralight">for you</span>
          </h2>
        </Reveal>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10 lg:pb-28">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.08} y={40} className={i % 3 === 1 ? "lg:translate-y-28" : ""}>
              <article className="group relative h-full rounded-[1.75rem] p-px">
                {/* Gradient border that appears and turns on hover */}
                <span aria-hidden="true" className="glow-border absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span aria-hidden="true" className="absolute inset-0 rounded-[1.75rem] border border-white/[0.07] transition-opacity duration-500 group-hover:opacity-0" />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] bg-ink-2 transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-30px_rgba(253,91,56,0.45)]">
                  {/* Illustration stage with circuit lines */}
                  <div className="relative grid h-64 place-items-center overflow-hidden">
                    <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-white/[0.07]" />
                    <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-white/[0.07]" />
                    <span aria-hidden="true" className="absolute left-[18%] top-[22%] size-1 rounded-full bg-white/25" />
                    <span aria-hidden="true" className="absolute bottom-[18%] right-[16%] size-1 rounded-full bg-white/25" />
                    <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(253,91,56,0.12),transparent_60%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-105">
                      <Art title={s.title} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col px-8 pb-9 sm:px-9">
                    <h3 className="font-display text-[1.6rem] font-medium text-white">{s.title}</h3>
                    <p className="mt-4 leading-relaxed text-fog">{s.text}</p>
                    <div className="mt-auto pt-8">
                      <a
                        href="#contact"
                        className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-display text-sm text-white shadow-[inset_0_-2px_0_0_rgba(253,91,56,0.85)] transition-all duration-500 hover:border-accent hover:bg-accent hover:shadow-[0_0_30px_-6px_rgba(253,91,56,0.8)]"
                      >
                        {cta[s.title] ?? "Get in touch"}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
