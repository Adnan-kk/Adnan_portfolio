// Validation shared by the contact form and the /api/contact route.
export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  type: string;
  message: string;
  website?: string; // honeypot
};

export type ContactErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

export const LIMITS = { name: 80, subject: 120, message: 3000, messageMin: 10 };

export function validateContact(d: Partial<ContactInput>): ContactErrors {
  const errors: ContactErrors = {};
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  if (!s(d.name)) errors.name = "Please enter your name.";
  else if (s(d.name).length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s(d.email))) errors.email = "Please enter a valid email address.";
  if (!s(d.subject)) errors.subject = "Please add a subject.";
  else if (s(d.subject).length > LIMITS.subject) errors.subject = `Keep the subject under ${LIMITS.subject} characters.`;
  if (s(d.message).length < LIMITS.messageMin) errors.message = `Please write at least ${LIMITS.messageMin} characters.`;
  else if (s(d.message).length > LIMITS.message) errors.message = `Keep the message under ${LIMITS.message} characters.`;
  return errors;
}
