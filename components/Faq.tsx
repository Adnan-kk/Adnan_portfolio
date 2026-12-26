"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/data/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="faq" className="relative py-24 sm:py-32" aria-labelledby="faq-title">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal y={12}>
              <span className="eyebrow">FAQs</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="faq-title" className="display mt-4 text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.3]">
                Common <span className="block text-outline">Questions.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <ul className="min-w-0 lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const btn = `${base}-q${i}`;
            const panel = `${base}-a${i}`;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.04} className="border-b border-line first:border-t">
                <h3>
                  <button
                    id={btn}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span className={`min-w-0 font-display text-lg font-semibold transition-colors sm:text-xl ${isOpen ? "text-white" : "text-mist group-hover:text-white"}`}>{f.q}</span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                        isOpen ? "rotate-45 border-accent bg-accent text-ink" : "border-line-2 text-white group-hover:border-white"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panel}
                      role="region"
                      aria-labelledby={btn}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 pr-14 leading-relaxed text-fog">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
