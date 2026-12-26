"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { Award } from "lucide-react";
import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { certifications, experience } from "@/data/content";

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative border-t border-line py-24 sm:py-32 lg:py-40" aria-labelledby="experience-title">
      <div className="container-x relative">
        <SectionHead
          id="experience-title"
          eyebrow="Career"
          solid="Work"
          outline="Experience."
          intro="Four companies since 2023, from frontend development to senior web development and digital marketing."
        />

        <ol ref={listRef} className="relative mt-16 lg:mt-24">
          {/* Timeline rail that fills as you scroll. */}
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[calc(33.333%+7px)]" />
          <motion.span
            aria-hidden="true"
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-accent md:left-[calc(33.333%+7px)]"
            style={{ scaleY: progress }}
          />

          {experience.map((job) => (
            <li key={job.co} className="relative grid gap-4 pb-16 pl-10 last:pb-0 md:grid-cols-3 md:gap-0 md:pl-0">
              <Reveal className="flex flex-col items-start md:items-end md:pr-12 md:text-right" delay={0.05}>
                <div
                  className={`group/logo mb-5 flex h-20 w-44 items-center justify-center rounded-2xl transition-transform ${job.logo.width / job.logo.height < 1.2 ? "p-1.5" : "p-4"} duration-500 hover:-translate-y-1 sm:h-24 sm:w-52 ${
                    job.logo.tile === "dark" ? "bg-ink-3 ring-1 ring-line-2" : "bg-white ring-1 ring-black/5"
                  }`}
                >
                  <Image
                    src={job.logo.src}
                    alt={`${job.co} logo`}
                    width={job.logo.width}
                    height={job.logo.height}
                    sizes="208px"
                    quality={95}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">{job.when}</p>
                <p className="mt-1 text-sm text-fog">{job.place}, India</p>
              </Reveal>
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 size-[15px] rounded-full border-2 md:left-[33.333%] ${
                  job.current ? "border-accent bg-accent shadow-[0_0_0_6px_rgba(253,91,56,0.15)]" : "border-line-2 bg-ink"
                }`}
              />
              <Reveal className="md:col-span-2 md:pl-14" delay={0.12}>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold sm:text-[1.75rem]">{job.role}</h3>
                  {job.current && <span className="rounded-full bg-accent px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-ink">Current</span>}
                </div>
                <p className="mt-2 font-display text-lg font-semibold text-accent">{job.co}</p>
                <ul className="mt-5 space-y-2.5">
                  {job.pts.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-fog">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-fog/60" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="spotlight mt-20 rounded-[15px] border border-line bg-ink-2 p-7 sm:p-9">
          <div className="flex items-center gap-3">
            <Award className="text-accent" size={22} strokeWidth={1.6} />
            <h3 className="font-display text-lg font-bold">Certifications</h3>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c) => (
              <li key={c} className="rounded-2xl border border-line px-4 py-3 text-sm text-mist">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
