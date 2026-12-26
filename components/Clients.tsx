import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { clients } from "@/data/content";

type Client = (typeof clients)[number];

function Logo({ c, hidden = false }: { c: Client; hidden?: boolean }) {
  return (
    <li className={`shrink-0 ${hidden ? "motion-reduce:hidden" : ""}`} aria-hidden={hidden || undefined}>
      <a
        href={c.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined}
        aria-label={`${c.name} (opens in a new tab)`}
        className={`group block h-24 w-44 overflow-hidden rounded-2xl px-6 py-4 transition-transform duration-500 hover:-translate-y-1 sm:h-28 sm:w-56 ${
          c.dark ? "bg-ink-3 ring-1 ring-line-2" : "bg-white"
        }`}
      >
        <Image
          src={c.src}
          alt={hidden ? "" : `${c.name} logo`}
          width={c.width}
          height={c.height}
          sizes="224px"
          loading="lazy"
          className="size-full object-contain grayscale-[35%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
      </a>
    </li>
  );
}

function Row({ items, reverse = false }: { items: Client[]; reverse?: boolean }) {
  return (
    <div className="group/row flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:[mask-image:none]">
      <ul
        className={`flex w-max shrink-0 animate-marquee gap-4 pr-4 [animation-duration:60s] group-hover/row:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {items.map((c) => (
          <Logo key={c.src} c={c} />
        ))}
        {/* Second copy makes the loop seamless; hidden from assistive tech. */}
        {items.map((c) => (
          <Logo key={`dup-${c.src}`} c={c} hidden />
        ))}
      </ul>
    </div>
  );
}

export default function Clients() {
  const half = Math.ceil(clients.length / 2);
  return (
    <section id="clients" className="relative overflow-hidden pb-24 pt-10 sm:pb-32" aria-labelledby="clients-title">
      {/* Divider with a pill on the line */}
      <div className="relative flex justify-center">
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-line" />
        <Reveal className="relative rounded-full border border-line bg-ink px-6 py-3 text-sm text-fog">
          <span className="font-semibold text-white">{clients.length} companies</span> trusted me with their websites
        </Reveal>
      </div>
      <Reveal className="container-x mt-20 text-center">
        <h2 id="clients-title" className="mx-auto max-w-2xl font-display text-[clamp(1.8rem,3.4vw,2.5rem)] font-semibold leading-[1.3] text-white">
          I&apos;m proud to work with <span className="text-dim">a diverse range of companies.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-fog">Businesses in the UAE, Saudi Arabia, Oman, Qatar and India. Logos link to their live websites.</p>
      </Reveal>
      <div className="mt-16 space-y-4 lg:mt-20">
        <Row items={clients.slice(0, half)} />
        <Row items={clients.slice(half)} reverse />
      </div>
    </section>
  );
}
