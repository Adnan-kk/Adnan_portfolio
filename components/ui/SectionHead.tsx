"use client";

import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";

type Props = {
  eyebrow: string;
  solid: string;
  outline: string;
  intro?: string;
  id?: string;
  className?: string;
  /** Optional element on the right, such as a "View all" link. */
  aside?: React.ReactNode;
};

// Letters flip up into place one after another when the heading scrolls in.
function Flip({ text, start, thin = false }: { text: string; start: number; thin?: boolean }) {
  return (
    <span className={thin ? "text-outline" : ""}>
      {text.split(" ").map((word, wi, words) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {[...word].map((ch, ci) => (
            <motion.span
              key={ci}
              className="inline-block origin-bottom [backface-visibility:hidden]"
              variants={{
                hidden: { rotateX: -90, opacity: 0, y: "0.3em" },
                show: {
                  rotateX: 0,
                  opacity: 1,
                  y: "0em",
                  transition: { duration: 0.7, delay: (start + wi * 3 + ci) * 0.035, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {ch}
            </motion.span>
          ))}
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

export default function SectionHead({ eyebrow, solid, outline, intro, id, className = "", aside }: Props) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-10 gap-y-6 ${className}`}>
      <div className="min-w-0 max-w-3xl">
        <Reveal y={12}>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <motion.h2
          id={id}
          className="display mt-4 text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.3] [perspective:600px]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        >
          <span className="sr-only">
            {solid} {outline}
          </span>
          <span aria-hidden="true">
            <Flip text={solid} start={0} /> <Flip text={outline} start={solid.length + 2} thin />
          </span>
        </motion.h2>
      </div>
      {(intro || aside) && (
        <Reveal className="max-w-md" delay={0.15}>
          {intro && <p className="text-base leading-relaxed text-fog">{intro}</p>}
          {aside && <div className={intro ? "mt-5" : ""}>{aside}</div>}
        </Reveal>
      )}
    </div>
  );
}
