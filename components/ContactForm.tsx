"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, ChevronDown, Loader2, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { type ContactErrors, type ContactInput, LIMITS, validateContact } from "@/lib/contact";
import { projectTypes, site } from "@/data/content";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; message: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as unknown as ContactInput;
    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      setStatus({ kind: "idle" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = (await r.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (r.ok) {
        setStatus({ kind: "ok" });
        form.reset();
      } else {
        if (j.errors) setErrors(j.errors);
        setStatus({ kind: "error", message: j.error || "Could not send. Please email me directly." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please email me directly." });
    }
  }

  const clear = (field: keyof ContactErrors) => () => errors[field] && setErrors((x) => ({ ...x, [field]: undefined }));


  const aria = (name: keyof ContactErrors) => ({
    id: `cf-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-err` : undefined,
    onInput: clear(name),
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-8" aria-label="Contact form">
      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <FieldBox errors={errors} name="name" label="Full name">
          <input {...aria("name")} className="field" autoComplete="name" maxLength={LIMITS.name} placeholder="Your name" />
        </FieldBox>
        <FieldBox errors={errors} name="email" label="Email">
          <input {...aria("email")} type="email" className="field" autoComplete="email" placeholder="you@company.com" />
        </FieldBox>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <FieldBox errors={errors} name="subject" label="Subject">
          <input {...aria("subject")} className="field" maxLength={LIMITS.subject} placeholder="What is it about?" />
        </FieldBox>
        <FieldBox errors={errors} name="type" label="Project type">
          <div className="relative">
            <select id="cf-type" name="type" className="field pr-8" defaultValue={projectTypes[0]}>
              {projectTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-fog" />
          </div>
        </FieldBox>
      </div>
      <FieldBox errors={errors} name="message" label="Message">
        <textarea {...aria("message")} rows={5} maxLength={LIMITS.message} className="field resize-y" placeholder="Tell me about your project or role" />
      </FieldBox>

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="glow group inline-flex items-center gap-3 rounded-[30px] bg-accent py-2 pl-7 pr-2 font-display text-base font-semibold text-white transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
        >
          {status.kind === "sending" ? "Sending" : "Send message"}
          <span className="grid size-11 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
            {status.kind === "sending" ? <Loader2 size={18} className="animate-spin" /> : <ArrowUpRight size={18} />}
          </span>
        </button>
        <p className="text-sm text-fog">
          Or email <a className="link-underline text-white" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>

      <div aria-live="polite" role="status">
        <AnimatePresence mode="wait">
          {status.kind === "ok" && (
            <motion.p key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-sm text-white">
              <CheckCircle2 size={18} className="shrink-0 text-accent" />
              Message sent. I will reply by email.
            </motion.p>
          )}
          {status.kind === "error" && (
            <motion.p key="err" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 rounded-2xl border border-[#ff8a8a]/40 bg-[#ff8a8a]/10 px-5 py-4 text-sm text-white">
              <TriangleAlert size={18} className="shrink-0 text-[#ff8a8a]" />
              {status.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function FieldBox({ name, label, errors, children }: { name: keyof ContactErrors | "type"; label: string; errors: ContactErrors; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`cf-${name}`} className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">
        {label}
      </label>
      {children}
      {name !== "type" && errors[name] && (
        <p id={`cf-${name}-err`} className="mt-2 text-sm text-[#ff8a8a]">
          {errors[name]}
        </p>
      )}
    </div>
  );
}
