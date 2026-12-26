"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect } from "react";

// Site-wide motion layer: glowing scroll progress bar, a soft accent light
// that follows the mouse, and the pointer position for `.spotlight` cards.
export default function Effects() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const gx = useSpring(x, { stiffness: 80, damping: 20 });
  const gy = useSpring(y, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent shadow-[0_0_14px_2px_rgba(253,91,56,0.65)]"
        style={{ scaleX: progress }}
      />
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[1] -ml-[17rem] -mt-[17rem] hidden size-[34rem] rounded-full opacity-70 mix-blend-screen md:block"
          style={{
            x: gx,
            y: gy,
            background: "radial-gradient(circle, rgba(253,91,56,0.09) 0%, rgba(253,91,56,0.03) 35%, transparent 65%)",
          }}
        />
      )}
    </>
  );
}
