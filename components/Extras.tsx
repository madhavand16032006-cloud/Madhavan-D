"use client";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { reels } from "@/data/reels";

const answers: Record<string, string> = {
  help: "Commands: about, skills, projects, open 1, contact, clear",
  about: "Madhavan D. MERN stack developer in Chennai. B.Tech IT, 2023 to 2027.",
  skills: "MongoDB, Express.js, React.js, Node.js, REST APIs, Git, Android APK packaging",
  projects: reels.map((r, i) => `${i + 1}. ${r.title}`).join("\n"),
  contact: "madhavand16032006@gmail.com\n+91 81225 80372",
};
export function Terminal() {
  const [lines, setLines] = useState<string[]>([answers.help]);
  const [input, setInput] = useState("");
  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setInput("");
    if (cmd === "clear") return setLines([]);
    const project = cmd.startsWith("open ") ? reels[Number(cmd.slice(5)) - 1] : undefined;
    if (project) window.open(project.url, "_blank", "noopener");
    setLines(l => [...l, `> ${cmd}`, project ? `Opening ${project.title}` : answers[cmd] ?? "Unknown command. Type help."]);
  };
  return (
    <div className="rounded-2xl bg-[#0b1026] p-5 font-mono text-sm text-emerald-200 shadow-xl">
      <div aria-live="polite" className="flex max-h-60 flex-col-reverse overflow-y-auto">
        <div>{lines.map((l, i) => <p key={i} className="whitespace-pre-wrap py-0.5">{l}</p>)}</div>
      </div>
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && run(input)} aria-label="Terminal command" placeholder="Type a command and press Enter" className="mt-3 w-full border-b border-white/20 bg-transparent py-2 outline-none focus:border-emerald-300" />
      <div className="mt-3 flex flex-wrap gap-2">{["about", "skills", "projects", "contact"].map(c => <button key={c} onClick={() => run(c)} className="rounded-full border border-white/20 px-3 py-1 text-xs">{c}</button>)}</div>
    </div>
  );
}

export function ScrollAids() {
  const { scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", v => setShow(v > 0.15));
  return (
    <>
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#5A7BFF] via-[#F59E56] to-[#E85D75]" />
      {show && <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-4 left-4 z-40 grid h-11 w-11 place-items-center rounded-full bg-[#14162b] text-white shadow-xl"><ArrowUp size={18} /></button>}
    </>
  );
}
