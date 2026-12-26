"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 400 && y > prev && !open);
  });

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The open menu locks page scroll, so a plain anchor jump is swallowed.
  // Release the lock first, then scroll to the target.
  function goTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.overflow = "";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", href);
    });
  }

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid && !open ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "border-b border-line"
        }`}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-x flex h-[4.75rem] items-center justify-between gap-6">
          <a
            href="#top"
            className="group relative z-[70] flex h-full items-center gap-2.5 pr-8 lg:border-r lg:border-line"
            aria-label={`${site.name}, back to top`}
            onClick={(e) => open && goTo(e, "#top")}
          >
            <span className="grid size-9 place-items-center rounded-lg bg-accent font-display text-sm font-extrabold text-white shadow-[0_0_24px_-4px_rgba(253,91,56,0.7)] transition-transform duration-500 group-hover:-rotate-12">
              A
            </span>
            <span className="font-display text-[1.65rem] font-bold lowercase leading-none tracking-tight text-white">
              {site.short}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:ml-auto lg:mr-10 lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative inline-block py-2 font-nav text-[0.8rem] font-semibold uppercase transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-500 ${
                        isActive ? "text-accent after:w-full" : "text-white after:w-0 hover:text-accent hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-[70] flex items-center gap-3">
            <a
              href="#contact"
              className="glow group hidden items-center gap-2 rounded-[5px] bg-accent px-[18px] py-2 font-display text-base text-white transition-colors hover:bg-white hover:text-ink sm:inline-flex"
            >
              Let&apos;s contact
              <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-line-2 text-white transition-colors hover:border-white lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-px bg-current transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
                <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-ink-2 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.25rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.25rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-lines" />
            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center pb-10 pt-28">
              <ul className="space-y-2">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={(e) => goTo(e, item.href)}
                      className="display group flex items-baseline gap-4 py-1 text-[clamp(2.2rem,10vw,3.6rem)] text-white"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="font-sans text-xs font-semibold tracking-normal text-fog">0{i + 1}</span>
                      <span className="transition-colors group-hover:text-accent">{item.label}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                className="mt-12 grid gap-2 border-t border-line pt-8 text-sm text-fog"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <a className="text-white" href={`mailto:${site.email}`}>{site.email}</a>
                <a href={site.phoneHref}>{site.phone}</a>
                <span>{site.location}</span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
