"use client";
import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  body: z.string().min(10)
});

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);
    setPending(true);
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const parse = schema.safeParse(data);
    if (!parse.success) {
      setStatus("Please complete all fields correctly.");
      setPending(false);
      return;
    }
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parse.data)
    });
    setPending(false);
    if (res.ok) setStatus("Thanks! I'll get back to you shortly.");
    else setStatus("Something went wrong. Please try again later.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input name="name" placeholder="Your name" required />
      <input name="email" placeholder="Email" type="email" required />
      <input name="subject" placeholder="Subject" required />
      <textarea name="body" placeholder="Tell me about the opportunity..." rows={6} required />
      <button disabled={pending} className="btn w-full">{pending ? "Sending..." : "Send"}</button>
      {status && <p className="text-sm text-white/70">{status}</p>}
    </form>
  );
}
