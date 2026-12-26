"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { type MotionValue, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { type Project, projectHost } from "@/data/content";

type CardProps = { p: Project; i: number; n: number; progress: MotionValue<number>; reduce: boolean };

// One stacked card. It sticks under the header; as later cards slide over it,
// it shrinks a little so the pile reads as layers.
function Card({ p, i, n, progress, reduce }: CardProps) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - i) * 0.025]);
  return (
    <li className="sticky" style={{ top: `calc(6.5rem + ${i * 14}px)` }}>
      <motion.article
        style={reduce ? undefined : { scale }}
        className="spotlight group origin-top overflow-hidden rounded-[10px] border border-white/5 bg-ink-2 shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.9)]"
      >
        <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div className="order-2 lg:order-1">
            <ul className="flex flex-wrap gap-2" aria-label="Built with">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-white/5 px-3.5 py-1.5 text-xs uppercase text-white">
                  {s}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2rem)] font-semibold text-white">{p.title}</h3>
            <p className="mt-4 max-w-md leading-relaxed text-fog">{p.desc}</p>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-1.5 border-b border-accent/60 pb-0.5 font-display text-xs font-semibold uppercase tracking-[2px] text-accent transition-colors hover:border-accent hover:text-white"
            >
              View details
              <ArrowUpRight size={14} />
              <span className="sr-only">: {projectHost(p)} (opens in a new tab)</span>
            </a>
            <p className="mt-10 font-display text-sm text-dim">
              <span className="text-white">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")} · {p.category}
            </p>
          </div>

          {/* Screenshot in a browser frame */}
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="order-1 block overflow-hidden rounded-[10px] border border-white/10 bg-[#0b0b0c] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] transition-shadow duration-700 group-hover:shadow-[0_30px_80px_-20px_rgba(253,91,56,0.35)] lg:order-2"
          >
            <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#1a1a1d] px-3 py-2">
              <span className="size-2 rounded-full bg-[#ff5f57]" />
              <span className="size-2 rounded-full bg-[#febc2e]" />
              <span className="size-2 rounded-full bg-[#28c840]" />
              <span className="ml-2 min-w-0 truncate rounded bg-white/5 px-2 py-0.5 text-[10px] text-fog">{projectHost(p)}</span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={`/projects/${p.slug}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-top transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />
            </div>
          </a>
        </div>
      </motion.article>
    </li>
  );
}

export default function FeaturedProjects({ items }: { items: Project[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ul ref={ref} className="mt-14 space-y-10 pb-10 lg:space-y-16">
      {items.map((p, i) => (
        <Card key={p.slug} p={p} i={i} n={items.length} progress={scrollYProgress} reduce={reduce} />
      ))}
    </ul>
  );
}
