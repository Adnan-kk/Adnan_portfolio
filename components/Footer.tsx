import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import LinkedinIcon from "@/components/ui/LinkedinIcon";
import { nav, site } from "@/data/content";

const socials = [
  { icon: Mail, label: "Email", href: `mailto:${site.email}` },
  { icon: MessageCircle, label: "WhatsApp", href: site.whatsapp, external: true },
  { icon: LinkedinIcon, label: "LinkedIn", href: site.linkedin, external: true },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <a href="#top" className="flex items-center gap-2.5" aria-label="Back to top">
              <span className="grid size-9 place-items-center rounded-lg bg-accent font-display text-sm font-extrabold text-white">A</span>
              <span className="font-display text-[1.65rem] font-bold lowercase leading-none text-white">{site.short}</span>
            </a>
            <p className="mt-6 max-w-xs leading-relaxed text-fog">{site.tagline} building websites, online stores and digital marketing for businesses.</p>
          </div>
          <div className="md:col-span-4">
            <p className="font-display text-sm font-semibold uppercase tracking-[2px] text-white">Contact</p>
            <p className="mt-6 text-xl text-fog">{site.location}</p>
            <a href={`mailto:${site.email}`} className="link-underline mt-4 inline-block font-display text-xl font-semibold text-white">
              {site.email}
            </a>
            <a href={site.phoneHref} className="mt-3 block font-display text-[1.375rem] text-accent">
              {site.phone}
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <p className="font-display text-sm font-semibold uppercase tracking-[2px] text-white">Useful links</p>
            <ul className="mt-6 grid gap-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="inline-block py-1 text-sm text-white transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="font-display text-sm font-semibold uppercase tracking-[2px] text-white">Follow</p>
            <ul className="mt-6 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.external ? `${s.label} (opens in a new tab)` : s.label}
                    {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-11 place-items-center rounded-full border border-line-2 text-white transition-all duration-500 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:shadow-[0_0_24px_-4px_rgba(253,91,56,0.8)]"
                  >
                    <s.icon size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p aria-hidden="true" className="display mt-20 select-none whitespace-nowrap text-center text-[clamp(4rem,19vw,19rem)] leading-[0.85] text-stroke opacity-25">
        Adnan KA
      </p>

      <div className="container-x flex flex-col gap-4 border-t border-line py-7 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <a href="#top" className="group inline-flex items-center gap-3 font-semibold text-white">
          Back to top
          <span className="grid size-10 place-items-center rounded-full border border-line-2 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-accent group-hover:text-accent">
            <ArrowUp size={16} />
          </span>
        </a>
      </div>
    </footer>
  );
}
