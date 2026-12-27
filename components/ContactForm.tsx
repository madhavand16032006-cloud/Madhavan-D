"use client";
import { useState } from "react";
const EMAIL = "madhavand16032006@gmail.com";
const field = "w-full rounded-2xl border border-[#1b2045]/15 bg-[#f4f1fb] px-5 py-3.5 text-[#1b2045] placeholder:text-[#1b2045]/50 focus:border-[#5A7BFF] focus:outline-none";
const empty = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [data, setData] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio: ${data.subject}`, _template: "table" }),
      });
      const out = (await res.json()) as { success?: string | boolean };
      if (!res.ok || String(out.success) !== "true") throw new Error("not accepted");
      setData(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };
  const bind = (k: keyof typeof empty) => ({ name: k, value: data[k], required: true, className: field, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setData({ ...data, [k]: e.target.value }) });
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)}`;

  return (
    <form aria-label="Send Madhavan a message" onSubmit={send} className="space-y-4">
      <input {...bind("name")} aria-label="Your Name" placeholder="Your Name" />
      <input {...bind("email")} type="email" aria-label="Your Email" placeholder="Your Email" />
      <input {...bind("subject")} aria-label="Subject" placeholder="Subject" />
      <textarea {...bind("message")} rows={6} aria-label="Message" placeholder="Tell me about your project or opportunity…" />
      <button disabled={status === "sending"} className="rounded-full bg-[#14162b] px-8 py-3.5 font-medium text-white disabled:opacity-60">{status === "sending" ? "Sending…" : "Send Message →"}</button>
      <p role="status" className="text-sm">
        {status === "sent" && "Message sent. Thank you!"}
        {status === "failed" && <>The message could not be sent from here. <a href={mailto} target="_blank" rel="noopener" className="underline">Send it with your email app</a>.</>}
      </p>
    </form>
  );
}
