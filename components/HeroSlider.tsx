"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides, site } from "@/data/content";

const DELAY = 4000; // ms each slide stays before autoplay advances
const SPEED = 1200; // ms slide transition
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

// Full-screen project slider: slides move horizontally while their contents
// move at half speed (parallax curtain), backgrounds ease from 1.15x to 1x.
export default function HeroSlider() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0); // restarts the progress ring
  const sectionRef = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const count = heroSlides.length;
  const autoplay = playing && !reduce;

  const go = useCallback(
    (to: number) => {
      setIndex(((to % count) + count) % count);
      setCycle((c) => c + 1);
    },
    [count],
  );

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => go(index + 1), DELAY + SPEED);
    return () => window.clearTimeout(t);
  }, [autoplay, index, cycle, go]);

  // Pause autoplay while the slider is off screen or the tab is hidden.
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const running = autoplay && visible;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  }
  function onPointerDown(e: React.PointerEvent) {
    drag.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e: React.PointerEvent) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - d.y)) go(index + (dx < 0 ? 1 : -1));
  }

  const transition = reduce ? "none" : `transform ${SPEED}ms ${EASE}`;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[560px] select-none overflow-hidden bg-ink"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={onKey}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <h1 className="sr-only">
        {site.name}, {site.tagline}
      </h1>

      {/* Track */}
      <div className="flex h-full" style={{ transform: `translate3d(${-index * 100}%,0,0)`, transition }}>
        {heroSlides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.slug}
              className="relative h-full w-full shrink-0 overflow-hidden"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
            >
              <div className="absolute inset-0" style={{ transform: `translate3d(${(i - index) * -50}%,0,0)`, transition }}>
                {/* Background */}
                <div
                  className="absolute inset-0"
                  style={{
                    transform: `scale(${active || reduce ? 1 : 1.15})`,
                    transition: reduce ? "none" : "transform 2s cubic-bezier(0.16,1,0.3,1) 0.7s",
                  }}
                >
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="100vw"
                      preload={i === 0}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0" style={{ background: s.tint }} />
                  )}
                </div>
                <div className={`absolute inset-0 ${s.image ? "bg-black/55" : "bg-black/10"}`} />
                <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.1)_100%)]" />

                {/* Text */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center px-4"
                  style={reduce ? undefined : { y: contentY }}
                >
                  <div className="flex flex-col items-center text-center">
                    <span aria-hidden="true" className="intro-dot relative block size-4 rounded-full bg-white" />
                    <h2 className="mt-[clamp(2.5rem,8vh,4.7rem)] font-display text-[clamp(2rem,9vw,4.7rem)] font-black uppercase leading-[1.15] tracking-[-0.04em] text-white">
                      {s.solid}
                      <span className="block text-transparent [-webkit-text-stroke:1px_#fff]">{s.outline}</span>
                    </h2>
                    <a
                      href={s.href}
                      tabIndex={active ? 0 : -1}
                      className="group relative mt-[clamp(1.5rem,4vh,2.4rem)] grid size-[120px] place-items-center"
                    >
                      <span className="absolute inset-0 rounded-full border-[1.6px] border-dashed border-mist transition-transform duration-700 group-hover:rotate-90 group-hover:scale-110" />
                      <span className="absolute inset-3 scale-0 rounded-full bg-white transition-transform duration-500 group-hover:scale-100" />
                      <span className="relative font-display text-[10px] font-extrabold uppercase text-mist transition-colors duration-300 group-hover:text-ink">
                        {s.cta}
                      </span>
                      <span className="sr-only">: {s.solid} {s.outline}</span>
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-lines" />

      {/* Vertical bullets, bottom left */}
      <div className="absolute bottom-[clamp(5rem,12vh,8rem)] left-4 z-10 flex flex-col gap-3 sm:left-[50px]" role="tablist" aria-label="Choose slide">
        {heroSlides.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}: ${s.solid} ${s.outline}`}
            onClick={() => go(i)}
            className="grid size-6 place-items-center"
          >
            <span className={`block size-1.5 rounded-full bg-white transition-transform duration-500 ${i === index ? "scale-[1.8]" : "opacity-70"}`} />
          </button>
        ))}
      </div>

      {/* Progress line, bottom centre */}
      <div aria-hidden="true" className="absolute bottom-[65px] left-1/2 z-10 hidden h-px w-[300px] -translate-x-1/2 bg-[rgba(119,119,119,0.75)] md:block">
        <span
          className="absolute -top-2 block size-4 rounded-full bg-white"
          style={{ left: `${(index / (count - 1)) * (300 - 16)}px`, transition: reduce ? "none" : `left ${SPEED}ms ${EASE}` }}
        />
      </div>

      {/* Play / pause and arrows, bottom right */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 md:bottom-[50px] md:left-auto md:right-[112px] md:translate-x-0">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={running ? "Pause slideshow" : "Play slideshow"}
          aria-pressed={!playing}
          className="relative grid size-[50px] place-items-center rounded-full text-white"
        >
          <svg viewBox="0 0 50 50" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="25" cy="25" r="23" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" strokeDasharray="2 3" />
            {running && (
              <circle
                key={cycle}
                cx="25"
                cy="25"
                r="23"
                fill="none"
                stroke="#fff"
                strokeWidth="1.6"
                pathLength={1}
                strokeDasharray="1"
                className="hero-ring"
                style={{ animationDuration: `${DELAY + SPEED}ms` }}
              />
            )}
          </svg>
          {running ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="grid size-[50px] place-items-center rounded-full bg-white text-ink transition-transform duration-300 hover:scale-110"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="grid size-[50px] place-items-center rounded-full bg-white text-ink transition-transform duration-300 hover:scale-110"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {count}: {heroSlides[index].solid} {heroSlides[index].outline}
      </p>
    </section>
  );
}
