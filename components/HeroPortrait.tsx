"use client";

import Image from "next/image";
import { type MotionValue, motion, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { site, stats } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;

// Moves a layer against the pointer; deeper layers move further.
function useDepth(sx: MotionValue<number>, sy: MotionValue<number>, d: number) {
  return { x: useTransform(sx, [0, 1], [d, -d]), y: useTransform(sy, [0, 1], [d, -d]) };
}

const shape = "rounded-[50%_1.75rem_50%_1.75rem/36%_1.75rem_36%_1.75rem]";

// Hand-drawn style arrows framing the photo. Coordinates match the 100 x 112 box.
const arrows = [
  "M 22 20 Q 26 7 44 4",
  "M 97 28 L 97 60",
  "M 92 84 Q 90 100 72 106",
  "M 3 44 L 3 78",
  "M 6 86 L 6 107 L 40 107",
];

export default function HeroPortrait({
  sx,
  sy,
  reduce,
  y,
}: {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  reduce: boolean;
  y: MotionValue<string>;
}) {
  const back = useDepth(sx, sy, 26);
  const mid = useDepth(sx, sy, 14);
  const front = useDepth(sx, sy, 34);
  const p = (layer: { x: MotionValue<number>; y: MotionValue<number> }) => (reduce ? undefined : layer);
  const websites = stats[0];
  const years = stats[1];

  return (
    <motion.div
      className="relative mx-auto aspect-[100/112] w-full max-w-[30rem] lg:col-span-5 lg:max-w-[34rem]"
      style={reduce ? undefined : { y }}
    >
      {/* Colour blocks behind the photo */}
      <motion.div className="absolute right-[1%] top-[3%] w-[46%]" style={p(back)}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="aspect-[1/0.9] animate-float rounded-[1.75rem] bg-accent/15 shadow-[0_0_60px_-10px_rgba(253,91,56,0.45)] ring-1 ring-accent/35 motion-reduce:animate-none"
        />
      </motion.div>
      <motion.div className="absolute bottom-[4%] left-[0%] w-[42%]" style={p(back)}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="aspect-square animate-float rounded-[1.75rem] bg-[#ff9a6b]/15 shadow-[0_0_60px_-10px_rgba(255,154,107,0.5)] ring-1 ring-[#ff9a6b]/35 [animation-delay:-3.5s] motion-reduce:animate-none"
        />
      </motion.div>

      {/* Arrows draw themselves in */}
      <svg viewBox="0 0 100 112" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <defs>
          <marker id="hp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="rgba(255,255,255,0.7)" />
          </marker>
        </defs>
        {arrows.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth={1.2}
            vectorEffect="non-scaling-stroke"
            markerEnd="url(#hp-arrow)"
            markerStart={i === 1 || i === 3 ? "url(#hp-arrow)" : undefined}
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, delay: 0.6 + i * 0.15, ease }}
          />
        ))}
      </svg>

      {/* Photo with a glowing, rotating gradient edge */}
      <motion.div className="absolute inset-x-[13%] bottom-[9%] top-[11%]" style={p(mid)}>
        <motion.div
          className="relative size-full"
          initial={{ opacity: 0, y: 50, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.3, delay: 0.15, ease }}
        >
          <div aria-hidden="true" className={`absolute -inset-3 ${shape} glow-pulse bg-[conic-gradient(from_180deg,#fd5b38,#ff9a6b,#fd5b38)] opacity-40 blur-2xl`} />
          <div className={`glow-border relative size-full ${shape} p-[3px]`}>
            <div className={`relative size-full overflow-hidden ${shape} bg-ink-3`}>
              <Image
                src="/hero/adnan.webp"
                alt={`${site.name} working on a laptop`}
                fill
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="object-cover object-[50%_32%]"
              />
              <span aria-hidden="true" className="hero-sheen absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Glass stat cards */}
      <motion.div className="absolute left-[-2%] top-[14%] sm:left-[-6%]" style={p(front)}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.9, ease }}
          className="animate-float rounded-2xl border border-white/15 bg-ink/55 px-3 py-2 sm:px-4 sm:py-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md [animation-delay:-1.5s] motion-reduce:animate-none"
        >
          <p className="font-display text-xl font-black leading-none text-white sm:text-2xl">
            {websites.n}
            <span className="text-accent">{websites.suffix}</span>
          </p>
          <p className="mt-1 text-[0.6rem] uppercase sm:text-[0.65rem] tracking-[0.14em] text-fog">{websites.label}</p>
        </motion.div>
      </motion.div>
      <motion.div className="absolute bottom-[16%] right-[-2%] sm:right-[-5%]" style={p(front)}>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 1.05, ease }}
          className="animate-float rounded-2xl border border-white/15 bg-ink/55 px-3 py-2 sm:px-4 sm:py-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md [animation-delay:-4.5s] motion-reduce:animate-none"
        >
          <p className="font-display text-xl font-black leading-none text-white sm:text-2xl">
            {years.n}
            <span className="text-accent">{years.suffix}</span>
          </p>
          <p className="mt-1 text-[0.6rem] uppercase sm:text-[0.65rem] tracking-[0.14em] text-fog">{years.label}</p>
        </motion.div>
      </motion.div>

      {/* Spinning badge */}
      <motion.a
        href="#work"
        aria-label="View my work"
        className="absolute bottom-[1%] left-[30%] z-10 grid size-24 place-items-center rounded-full bg-ink shadow-[0_0_40px_-6px_rgba(253,91,56,0.6)] ring-1 ring-line-2 sm:size-28"
        style={p(front)}
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, delay: 1.2, ease }}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_12s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
          <defs>
            <path id="hp-ring" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
          </defs>
          <text className="fill-white font-sans text-[9.5px] font-bold uppercase tracking-[0.2em]">
            <textPath href="#hp-ring">View my work • View my work • </textPath>
          </text>
        </svg>
        <span className="grid size-9 place-items-center rounded-full bg-accent text-ink transition-transform duration-500 hover:rotate-45">
          <ArrowUpRight size={18} />
        </span>
      </motion.a>
    </motion.div>
  );
}
