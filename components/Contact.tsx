import { Download, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import LinkedinIcon from "@/components/ui/LinkedinIcon";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { site } from "@/data/content";

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MessageCircle, label: "WhatsApp", value: site.phone, href: site.whatsapp, external: true },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: LinkedinIcon, label: "LinkedIn", value: "Mohammed Adnan KA", href: site.linkedin, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="contact-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(253,91,56,0.12),transparent_60%)] blur-2xl"
      />
      <div className="container-x relative">
        <SectionHead id="contact-title" eyebrow="Contact" solid="Let's work" outline="Together." />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-fog">
                For a website, an online store, digital marketing or a job role, send a message here or reach me directly.
              </p>
            </Reveal>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {channels.map((c, i) => (
                <Reveal as="li" key={c.label} delay={i * 0.05}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-5 py-5"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-2 text-white transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <c.icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-fog">{c.label}</span>
                      <span className="block truncate font-display text-base font-semibold text-white sm:text-lg">{c.value}</span>
                    </span>
                    {c.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={site.cv}
                download
                className="group inline-flex items-center gap-3 rounded-[30px] border border-white px-7 py-3.5 font-display text-base text-white transition-colors hover:border-accent hover:bg-accent"
              >
                <Download size={16} />
                Download CV
              </a>
              <span className="inline-flex items-center gap-2 text-sm text-fog">
                <MapPin size={15} className="text-accent" />
                {site.location}
              </span>
            </Reveal>
          </div>

          <Reveal className="rounded-[15px] border border-white/5 bg-ink-2 p-6 sm:p-10 lg:col-span-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
