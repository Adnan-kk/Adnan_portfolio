import { NextResponse } from "next/server";
import { type ContactInput, validateContact } from "@/lib/contact";

// Same behaviour as the original portfolio: rate limit, honeypot, validation,
// then send through Resend using RESEND_API_KEY, CONTACT_TO and CONTACT_FROM.
const hits = new Map<string, number>();
const WINDOW_MS = 30_000;

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  if ((hits.get(ip) ?? 0) > now - WINDOW_MS) {
    return NextResponse.json({ error: "Please wait a moment before sending again." }, { status: 429 });
  }

  const d = (await req.json().catch(() => ({}))) as Partial<ContactInput>;
  if (d.website) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const errors = validateContact(d);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return NextResponse.json({ error: "The contact form is not configured yet. Please email me directly." }, { status: 503 });
  }

  hits.set(ip, now);
  const name = d.name!.trim();
  const email = d.email!.trim();
  const subject = d.subject!.trim();
  const type = (d.type ?? "").trim();
  const message = d.message!.trim();

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `<p><b>${esc(name)}</b> (${esc(email)})${type ? `, ${esc(type)}` : ""}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!r.ok) return NextResponse.json({ error: "Could not send the email. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not reach the email service. Please try again later." }, { status: 502 });
  }
}
