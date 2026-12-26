"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { useRef } from "react";
import Counter from "@/components/ui/Counter";
import HeroPortrait from "@/components/HeroPortrait";
import Magnetic from "@/components/ui/Magnetic";
import { site, stats } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;


// Each line slides up out of a clipped box. The heading owns the in-view
// trigger: the hidden lines are clipped, so they never intersect themselves.
function Line({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.2, delay, ease } } }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Pointer light and frame parallax.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.4);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);

  // Scroll-out parallax.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const framesY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[4.5rem]"
      aria-labelledby="hero-title"
    >
      {/* Background: column rules, pointer light, slow orbit rings. */}
      <div className="grid-lines" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 size-[56rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          left: glowX,
          top: glowY,
          background: "radial-gradient(circle, rgba(253,91,56,0.16) 0%, rgba(253,91,56,0.04) 35%, transparent 65%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-18rem] top-1/2 -z-10 hidden -translate-y-1/2 md:block">
        <div className="size-[52rem] animate-[spin_80s_linear_infinite] rounded-full border border-dashed border-white/[0.07]" />
        <div className="absolute inset-24 animate-[spin_60s_linear_infinite_reverse] rounded-full border border-white/[0.06]">
          <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-accent" />
        </div>
      </div>

      <div className="container-x relative flex flex-1 flex-col">
        <div className="grid flex-1 items-center gap-12 py-10 lg:grid-cols-12 lg:gap-6 lg:py-8">
          {/* Type */}
          <motion.div className="relative z-10 lg:col-span-7" style={reduce ? undefined : { y: textY, opacity: fade }}>
            <motion.div
              className="mb-8 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              viewport={{ once: true, amount: 0.2 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-mist backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-fog">{site.location}</span>
            </motion.div>

            <motion.h2
              id="hero-title"
              className="display text-[clamp(2.4rem,6.4vw,6.4rem)] text-white"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Line delay={0.2}>Web Developer</Line>
              <Line delay={0.32} className="pl-[8%]">
                <span className="text-outline">&amp; Digital</span>
              </Line>
              <Line delay={0.44}>
                <span className="inline-flex items-center gap-[0.18em]">
                  Marketer
                  <span className="relative hidden size-[0.72em] shrink-0 sm:inline-block" aria-hidden="true">
                    <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none">
                      <defs>
                        <path id="ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                      </defs>
                      <text className="fill-white font-sans text-[10.5px] font-bold uppercase tracking-[0.2em]">
                        <textPath href="#ring">100+ live websites delivered</textPath>
                      </text>
                    </svg>
                    <span className="absolute inset-[34%] rounded-full bg-accent" />
                  </span>
                </span>
              </Line>
            </motion.h2>

            <motion.div
              className="mt-10 grid max-w-xl gap-8"
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, amount: 0.2 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.85, ease }}
            >
              <p className="text-base leading-relaxed text-fog sm:text-lg">
                I&apos;m <strong className="font-semibold text-white">{site.name}</strong>. I build WordPress, WooCommerce and Shopify websites
                and run digital marketing, including Meta Ads, social media and SEO, for businesses in the UAE, the GCC, India, the UK
                and the USA.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Magnetic>
                  <a
                    href="#work"
                    className="glow group inline-flex items-center gap-3 rounded-full bg-accent py-2 pl-6 pr-2 font-display text-sm font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
                  >
                    View my work
                    <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={18} />
                    </span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={site.cv}
                    download
                    className="group inline-flex items-center gap-3 rounded-full border border-line-2 px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                  >
                    <Download size={16} className="transition-transform duration-500 group-hover:translate-y-0.5" />
                    Download CV
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </motion.div>

          <HeroPortrait sx={sx} sy={sy} reduce={!!reduce} y={framesY} />
        </div>

        {/* Bottom rail: stats and scroll cue */}
        <motion.div
          className="relative z-10 grid grid-cols-3 items-end gap-4 border-t border-line py-6 sm:gap-8 lg:grid-cols-12"
          initial={{ opacity: 0 }}
          viewport={{ once: true, amount: 0.2 }} whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="lg:col-span-3">
              <div className="font-display text-2xl font-black tracking-tight text-white sm:text-4xl">
                <Counter to={s.n} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-[0.7rem] uppercase leading-snug tracking-[0.14em] text-fog sm:text-xs">{s.label}</div>
            </div>
          ))}
          <a
            href="#about"
            className="group col-span-3 hidden items-center justify-end gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-fog transition-colors hover:text-white lg:flex"
          >
            Scroll
            <span className="grid size-11 place-items-center rounded-full border border-line-2 transition-colors group-hover:border-accent group-hover:text-accent">
              <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
