// Large scrolling word band: solid and hollow words alternate, separated by a
// spinning star. Used under the hero and above the footer.
function Star() {
  return (
    <svg viewBox="0 0 48 48" className="size-[0.6em] shrink-0 animate-[spin_10s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
      <path
        d="M24 2 27 17 39 7 31 21 46 22 31 27 41 39 27 31 24 46 21 31 7 41 17 27 2 24 17 21 9 7 21 17Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WordBand({ words, reverse = false, className = "" }: { words: string[]; reverse?: boolean; className?: string }) {
  const items = [...words, ...words];
  return (
    <div className={`overflow-hidden border-y border-line bg-ink-2 py-6 sm:py-8 ${className}`} aria-hidden="true">
      <div
        className={`flex w-max animate-marquee items-center gap-10 pr-10 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-none text-white [animation-duration:40s] motion-reduce:animate-none ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={i % 2 ? "text-stroke" : ""}>{w}</span>
            <Star />
          </span>
        ))}
      </div>
    </div>
  );
}
