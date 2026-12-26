"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { type Project, projectHost } from "@/data/content";

const filters = ["All", "E-commerce", "Business"] as const;
const INITIAL = 6;
type Filter = (typeof filters)[number];

export default function ProjectArchive({ items }: { items: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const matching = filter === "All" ? items : items.filter((p) => p.category === filter);
  const shown = expanded ? matching : matching.slice(0, INITIAL);
  const hiddenCount = matching.length - shown.length;

  return (
    <div className="mt-28 sm:mt-36">
      <div className="flex flex-col gap-8 border-t border-line pt-10 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            More <span className="text-outline">Projects.</span>
          </h3>
          <p className="mt-3 text-fog">{items.length} more websites and stores, all live.</p>
        </div>
        <div role="group" aria-label="Filter projects" className="flex gap-1 self-start rounded-full border border-line-2 p-1 md:self-auto">
          {filters.map((f) => {
            const count = f === "All" ? items.length : items.filter((p) => p.category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${active ? "text-ink" : "text-fog hover:text-white"}`}
              >
                {active && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">
                  {f} <span className="opacity-60">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight group flex h-full flex-col overflow-hidden rounded-[15px] border border-line bg-ink-2 transition-[border-color,transform] duration-500 hover:-translate-y-1.5 hover:border-line-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-ink-3">
                  <Image
                    src={`/projects/${p.slug}.webp`}
                    alt={`Homepage of ${p.title}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-display text-xl font-bold leading-tight text-white">{p.title}</h4>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line-2 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-fog">{p.desc}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                    <span className="truncate text-mist">{projectHost(p)}</span>
                    <span className="text-fog">{p.stack.join(" · ")}</span>
                  </div>
                </div>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {(hiddenCount > 0 || expanded) && matching.length > INITIAL && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className="group inline-flex items-center gap-3 rounded-full border border-line-2 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            {expanded ? "Show fewer" : `Show all ${matching.length}`}
            <ChevronDown size={16} className={`transition-transform duration-500 ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}
