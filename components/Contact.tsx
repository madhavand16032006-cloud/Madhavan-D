"use client";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import ContactForm from "./ContactForm";
const EMAIL = "madhavand16032006@gmail.com";
const tiles = [
  { icon: Phone, label: "Phone", value: "+91 81225 80372", href: "tel:+918122580372" },
  { icon: Linkedin, label: "LinkedIn", value: "madhavan-d", href: "https://linkedin.com/in/madhavan-d-725630416" },
  { icon: Github, label: "GitHub", value: "madhavand16032006-cloud", href: "https://github.com/madhavand16032006-cloud" },
];
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {});
  return (
    <section id="contact" className="scroll-mt-20 py-10">
      <div className="overflow-hidden rounded-[32px] grid gap-10 border border-white/40 bg-white/90 p-6 text-[#1b2045] shadow-xl shadow-indigo-950/10 md:p-10 lg:grid-cols-2">
        <div>
        <h2 className="max-w-lg font-serif text-5xl leading-none md:text-6xl">Let’s work together.</h2>
        <p className="mt-4 max-w-md text-sm opacity-80">Open to internships, freelance projects and full-time roles.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${EMAIL}`} target="_blank" rel="noopener" className="flex max-w-full items-center gap-2 break-all rounded-full bg-[#14162b] px-5 py-3 text-sm font-medium text-white"><Mail size={16} className="shrink-0" />{EMAIL}</a>
          <button onClick={copy} className="flex items-center gap-2 rounded-full border border-[#1b2045]/30 px-4 py-3 text-sm">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? "Copied" : "Copy email"}</button>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {tiles.map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-[#1b2045]/10 bg-[#f4f1fb] p-4 transition-transform hover:-translate-y-1">
              <span className="flex justify-between"><Icon size={20} /><ArrowUpRight size={16} className="opacity-50 group-hover:opacity-100" /></span>
              <span className="mt-5 block text-xs opacity-60">{label}</span>
              <span className="block break-all text-sm">{value}</span>
            </a>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm opacity-70"><MapPin size={14} />Chennai, Tamil Nadu</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
