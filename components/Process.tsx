import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { workflow } from "@/data/content";

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="process-title">
      <div className="container-x relative">
        <SectionHead id="process-title" eyebrow="Process" solid="How I" outline="Work." intro="Three stages, from the first conversation to a live website." />

        <ol className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-24">
          {workflow.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="group relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[15px] border border-white/5 bg-ink-2 p-7 transition-colors duration-500 hover:border-accent/40 sm:p-9">
              <span aria-hidden="true" className="display pointer-events-none absolute -right-4 -top-6 text-[11rem] text-stroke opacity-20 transition-all duration-700 group-hover:-translate-y-2 group-hover:opacity-60">
                {i + 1}
              </span>
              <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-accent">Step 0{i + 1}</span>
              <div className="relative">
                <h3 className="font-display text-[1.75rem] font-semibold">{step.title}</h3>
                <p className="mt-4 min-h-[3.25rem] leading-relaxed text-fog">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
