"use client";

import { motion } from "motion/react";

type Line = { text: string; outline?: boolean };

type Props = {
  lines: Line[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
  delay?: number;
};

// Display heading whose lines slide up from behind a mask, word by word.
export default function SplitHeading({ lines, className = "", as = "h2", immediate = false, delay = 0 }: Props) {
  const Tag = as;
  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  let i = 0;
  return (
    <Tag className={`display ${className}`}>
      <motion.span className="block" initial="hidden" {...trigger}>
        {lines.map((line, li) => (
          <span key={li} className={`block ${line.outline ? "text-outline" : ""}`}>
            {line.text.split(" ").map((word, wi) => {
              const idx = i++;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block"
                    variants={{
                      hidden: { y: "110%" },
                      show: { y: "0%", transition: { duration: 1, delay: delay + idx * 0.07, ease: [0.16, 1, 0.3, 1] } },
                    }}
                  >
                    {word}
                  </motion.span>
                  {wi < line.text.split(" ").length - 1 ? " " : null}
                </span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
