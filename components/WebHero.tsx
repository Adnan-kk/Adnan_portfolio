"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { site, stats } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease },
});


// Condensed heading lines slide up out of a clipped box.
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden">
      <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

export default function WebHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");

  // The photo leans slightly toward the mouse.
  const px = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const lean = useTransform(sx, [0, 1], [-14, 14]);

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
      }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-[4.75rem]"
    >
      {/* Faint dot grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_50%_40%,#000,transparent_70%)]" />

      {/* Giant outlined name behind the photo */}
      <motion.p
        aria-hidden="true"
        className="text-stroke pointer-events-none absolute inset-x-0 top-[12%] -z-10 select-none whitespace-nowrap text-center font-condensed text-[clamp(7rem,30vw,30rem)] leading-none opacity-30"
        style={reduce ? undefined : { y: nameY }}
        initial={{ opacity: 0, letterSpacing: "0.2em" }}
        animate={{ opacity: 0.3, letterSpacing: "0.02em" }}
        transition={{ duration: 1.8, ease }}
      >
        {site.short}
      </motion.p>

      {/* Photo stage: orange glow and cut-out portrait */}
      <motion.div
        className="pointer-events-none relative order-1 mx-auto mt-2 w-full max-w-[40rem] lg:absolute lg:inset-x-0 lg:bottom-0 lg:order-none lg:mt-0 lg:max-w-none"
        style={reduce ? undefined : { y: photoY }}
      >
        <div aria-hidden="true" className="glow-pulse absolute bottom-0 left-1/2 size-[min(46rem,90vw)] -translate-x-1/2 translate-y-[30%] rounded-full bg-[radial-gradient(circle,rgba(253,91,56,0.5)_0%,rgba(253,91,56,0.12)_40%,transparent_68%)] blur-2xl" />
        <motion.div
          className="relative mx-auto w-full lg:w-[min(74rem,94vw)]"
          style={reduce ? undefined : { x: lean }}
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.1, ease }}
        >
          <Image
            src="/hero/adnan-cutout.png"
            alt={`${site.name}, ${site.tagline}`}
            width={1671}
            height={941}
            preload
            sizes="(min-width: 1024px) 74rem, 100vw"
            className="h-[clamp(17rem,78vw,24rem)] w-full object-cover object-[46%_0%] [mask-image:linear-gradient(to_top,transparent_0%,#000_30%)] lg:h-auto lg:object-contain lg:[mask-image:linear-gradient(to_top,transparent_0%,#000_22%)]"
          />
        </motion.div>
      </motion.div>

      {/* Text: heading bottom left, intro and buttons bottom right */}
      <motion.div
        className="container-x relative z-10 order-2 -mt-20 flex flex-1 flex-col justify-end pb-10 lg:order-none lg:mt-0 lg:pb-14 lg:pt-10"
        style={reduce ? undefined : { y: textY }}
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.span
              {...rise(0.2)}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/5 px-4 py-2 font-display text-xs font-semibold uppercase tracking-[2px] text-white backdrop-blur"
            >
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-[2px] bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative size-2.5 rounded-[2px] bg-accent" />
              </span>
              Available for projects
            </motion.span>
            <motion.p {...rise(0.3)} className="mt-6 font-display text-lg font-semibold text-white">
              <span aria-hidden="true">👋 </span>Hi, I&apos;m {first} <span className="text-accent">{last}</span>
            </motion.p>
            <h1 className="mt-3 font-condensed text-[clamp(3.6rem,8.4vw,8.2rem)] uppercase leading-[0.9] text-white [text-shadow:0_6px_40px_rgba(0,0,0,0.6)]">
              <span className="sr-only">
                {site.name}, {site.tagline}
              </span>
              <span aria-hidden="true">
                <Line delay={0.35}>Web Developer</Line>
                <Line delay={0.47}>
                  &amp; <span className="text-accent [text-shadow:0_0_40px_rgba(253,91,56,0.5)]">Digital</span>
                </Line>
                <Line delay={0.59}>Marketer</Line>
              </span>
            </h1>
          </div>

          <motion.div {...rise(0.75)} className="lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-mist [text-shadow:0_2px_20px_rgba(0,0,0,0.8)]">
              I build WordPress, WooCommerce and Shopify websites and run Meta Ads, social media and SEO for businesses in the UAE, the GCC, India,
              the UK and the USA.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="glow group relative inline-flex items-center gap-2 overflow-hidden border border-white px-8 py-4 font-display text-lg font-semibold text-white"
              >
                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                <span className="relative">See my work</span>
                <ArrowUpRight size={20} className="relative transition-transform duration-500 group-hover:rotate-45" />
              </a>
              <a href="#contact" className="link-underline py-2 font-display text-base font-semibold text-white">
                Contact me
              </a>
            </div>
            <a href={`mailto:${site.email}`} className="mt-6 inline-block text-sm text-fog transition-colors hover:text-accent">
              {site.email}
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Spinning badge */}
      <motion.a
        href="#about"
        aria-label="About me"
        className="group absolute right-6 top-28 z-10 hidden size-32 place-items-center rounded-full bg-ink/60 backdrop-blur-md lg:grid xl:right-14"
        initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 1.4, ease }}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
          <defs>
            <path id="hero-badge" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text className="fill-white font-display text-[8.4px] font-semibold uppercase tracking-[0.16em]">
            <textPath href="#hero-badge">
              {stats[0].n}
              {stats[0].suffix} live websites • {stats[1].n}
              {stats[1].suffix} years experience •
            </textPath>
          </text>
        </svg>
        <span className="grid size-12 place-items-center rounded-full bg-accent text-white shadow-[0_0_40px_-4px_rgba(253,91,56,0.9)] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
          <ArrowUpRight size={20} />
        </span>
      </motion.a>
    </section>
  );
}
