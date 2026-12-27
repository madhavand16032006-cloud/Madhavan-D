"use client";
import { Bot, Send, X } from "lucide-react";
import { useState } from "react";
import { quickAnswer, RULES, type Turn } from "@/data/agent";

async function ask(turns: Turn[]): Promise<string> {
  const fallback = quickAnswer(turns[turns.length - 1].content);
  try {
    if (window.claude) {
      const sample = await window.claude.use("sample");
      return sample ? (await sample([{ role: "user", content: RULES }, ...turns.slice(-7)], { cache: false })).text : fallback;
    }
    const res = await fetch("/api/agent", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ turns }) });
    return res.ok ? ((await res.json()) as { text: string }).text : fallback;
  } catch {
    return fallback;
  }
}
export default function Agent() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const send = async (q: string) => {
    if (!q.trim() || busy) return;
    const next: Turn[] = [...turns, { role: "user", content: q.trim() }];
    setTurns(next); setInput(""); setBusy(true);
    const reply = await ask(next);
    setTurns([...next, { role: "assistant", content: reply }]); setBusy(false);
  };
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 text-sm text-[#14162b]">
      {open && (
        <div role="dialog" aria-label="AI chat" className="flex h-[min(26rem,70vh)] w-[min(20rem,calc(100vw-2rem))] flex-col rounded-3xl bg-white p-4 shadow-2xl">
          <p className="font-serif text-2xl">Ask AI</p>
          <div aria-live="polite" className="flex flex-1 flex-col-reverse overflow-y-auto py-2">
            <div className="space-y-2">
              {!turns.length && ["What can Madhavan build?", "What is his experience?", "Which projects has he done?"].map(q => <button key={q} onClick={() => send(q)} className="block rounded-full border border-slate-300 px-3 py-1.5">{q}</button>)}
              {turns.map((t, i) => <p key={i} className={`w-fit max-w-[90%] whitespace-pre-wrap rounded-2xl px-3 py-2 ${t.role === "user" ? "ml-auto bg-[#14162b] text-white" : "bg-slate-100"}`}>{t.content}</p>)}
              {busy && <p className="opacity-60">Thinking…</p>}
            </div>
          </div>
          <div className="flex gap-2">
            <input value={input} maxLength={500} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send(input)} aria-label="Your question" placeholder="Ask a question" className="min-w-0 flex-1 rounded-full border border-slate-300 px-3" />
            <button aria-label="Send" onClick={() => send(input)} disabled={busy} className="rounded-full bg-[#14162b] p-2.5 text-white disabled:opacity-50"><Send size={16} /></button>
          </div>
          <p className="mt-2 text-[10px] opacity-60">AI answers can be wrong. Check the resume for details.</p>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5A7BFF] to-[#E85D75] px-4 py-3 font-medium text-white shadow-xl">{open ? <X size={18} /> : <Bot size={18} />}{open ? "Close" : "AI"}</button>
    </div>
  );
}
