"use client";
import { useState } from "react";

// [label, pattern, is it on the resume?]
const skills: [string, RegExp, boolean][] = [
  ["HTML", /\bhtml5?\b/i, true], ["CSS", /\bcss3?\b/i, true], ["JavaScript", /\bjavascript\b|\bJS\b/, true],
  ["React", /\breact(\.?js)?\b(?![\s-]native)/i, true], ["Node.js", /\bnode(\.?js)?\b/i, true], ["Express", /\bexpress(\.js|JS)\b|\bExpress\b/, true],
  ["MongoDB", /\bmongo(db)?\b/i, true], ["REST APIs", /\brest(ful)?\b[\s-]*apis?\b/i, true], ["Git and GitHub", /\bgit(hub)?\b/i, true],
  ["Responsive design", /\bresponsive\b/i, true], ["Chatbots", /\bchatbots?\b/i, true],
  ["TypeScript", /\btypescript\b/i, false], ["Next.js", /\bnext\.?js\b/i, false], ["React Native", /\breact[\s-]native\b/i, false],
  ["SQL", /\b(my|postgre)?sql\b/i, false], ["Python", /\bpython\b/i, false], ["Java", /\bjava\b/i, false],
  ["Docker", /\bdocker\b/i, false], ["AWS", /\baws\b/i, false], ["Angular", /\bangular\b/i, false],
];

export default function JobMatch() {
  const [text, setText] = useState("");
  const found = skills.filter(([, re]) => re.test(text));
  const group = (title: string, have: boolean, style: string) => {
    const list = found.filter(s => s[2] === have);
    return list.length > 0 && (
      <div className="mt-4">
        <p className="mb-2 font-semibold">{title}</p>
        <div className="flex flex-wrap gap-2">{list.map(([l]) => <span key={l} className={`rounded-full px-3 py-1.5 ${style}`}>{l}</span>)}</div>
      </div>
    );
  };
  return (
    <div className="rounded-2xl border border-white/40 bg-white/90 p-5 text-sm text-[#1b2045] shadow-xl">
      <label htmlFor="jd">Hiring? Paste your job description to see how my skills line up.</label>
      <textarea id="jd" rows={5} value={text} onChange={e => setText(e.target.value)} placeholder="We need a developer with React, Node.js and MongoDB…" className="mt-3 w-full rounded-2xl border border-[#1b2045]/15 bg-[#f4f1fb] p-4" />
      <div aria-live="polite">
        {group("On my resume", true, "bg-emerald-100 text-emerald-900")}
        {group("Not on my resume yet", false, "bg-amber-100 text-amber-900")}
        {text.trim() !== "" && !found.length && <p className="mt-3">No skills recognised. Ask me directly in the contact section.</p>}
      </div>
      <p className="mt-4 text-xs opacity-60">A simple keyword check that runs in your browser. Nothing you paste is sent anywhere.</p>
    </div>
  );
}
