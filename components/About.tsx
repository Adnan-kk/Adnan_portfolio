import Image from "next/image";
import { AE, BH, GB, IN, OM, QA, SA, US } from "country-flag-icons/react/3x2";
import { GraduationCap, MapPin } from "lucide-react";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import TechIcon from "@/components/ui/TechIcon";
import { about, site, stats } from "@/data/content";

// Flags drawn as inline SVG; emoji flags do not render on Windows.
const flags: Record<string, typeof AE> = { UAE: AE, "Saudi Arabia": SA, Bahrain: BH, Oman: OM, Qatar: QA, India: IN, UK: GB, USA: US };

// Tool icons that orbit the photo.
const orbit = [
  { name: "WordPress", className: "left-[-6%] top-[18%]" },
  { name: "Shopify", className: "right-[-6%] top-[30%]" },
  { name: "Meta Ads", className: "left-[-4%] bottom-[22%]" },
  { name: "Figma", className: "right-[-2%] bottom-[10%]" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Photo with orbit ring and floating tool icons */}
        <Reveal y={40} className="relative mx-auto w-full max-w-[24rem] lg:col-span-4">
          <div className="relative aspect-[399/600]">
            <div aria-hidden="true" className="glow-pulse absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(253,91,56,0.35),transparent_65%)] blur-2xl" />
            <div className="absolute inset-0 overflow-hidden rounded-full border border-line bg-ink-2">
              <Image src="/hero/adnan.webp" alt={`${site.name} at work`} fill sizes="(min-width: 1024px) 26vw, 80vw" className="object-cover object-[50%_40%] grayscale transition duration-700 hover:grayscale-0" />
            </div>
            <div aria-hidden="true" className="absolute -inset-[7%] animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-white/15 motion-reduce:animate-none" />
            {orbit.map((o, i) => (
              <span
                key={o.name}
                className={`absolute grid size-14 animate-float place-items-center rounded-full border border-line-2 bg-ink-2 shadow-[0_0_30px_-8px_rgba(253,91,56,0.6)] motion-reduce:animate-none ${o.className}`}
                style={{ animationDelay: `${i * -1.7}s` }}
                title={o.name}
              >
                <TechIcon name={o.name} size={24} />
              </span>
            ))}
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal y={12}>
            <span className="eyebrow">About me</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="about-title" className="mt-5 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.45] text-white">
              I&apos;m a <span className="font-light text-fog">Web Developer and Digital Marketer</span> from {site.location}, building websites and online stores and
              running Meta Ads, social media and SEO for clients.
            </h2>
          </Reveal>
          <div className="mt-6 space-y-4">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.06}>
                <p className="leading-relaxed text-fog">{p}</p>
              </Reveal>
            ))}
          </div>

          {/* Stats row */}
          <div className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.1 + i * 0.08} className="border-b border-line py-6 sm:border-b-0 sm:pr-6 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-6">
                <div className="font-display text-[2.5rem] font-light leading-none text-white">
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <div className="mt-3 font-display text-sm font-semibold uppercase tracking-wide text-fog">{s.label}</div>
              </Reveal>
            ))}
          </div>

          {/* Education and client countries */}
          <div className="mt-10 grid gap-4 xl:grid-cols-[auto_1fr]">
            <Reveal className="spotlight flex items-start gap-4 rounded-[15px] bg-ink-2 p-6">
              <GraduationCap className="mt-0.5 shrink-0 text-accent" size={24} strokeWidth={1.6} />
              <div>
                <h3 className="font-display text-base font-semibold">{about.education.degree}</h3>
                <p className="mt-1 text-sm text-fog">
                  {about.education.school}, {about.education.when}
                </p>
              </div>
            </Reveal>
            <Reveal className="spotlight rounded-[15px] bg-ink-2 p-6" delay={0.08}>
              <div className="flex items-center gap-2 text-sm text-fog">
                <MapPin size={16} className="text-accent" />
                Clients in
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {about.regions.map((r) => {
                  const Flag = flags[r];
                  return (
                    <li
                      key={r}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-2 py-1.5 pl-2 pr-3 font-display text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                    >
                      {Flag && <Flag aria-hidden="true" className="h-[13px] w-[19px] shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(255,255,255,0.15)]" />}
                      {r}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
