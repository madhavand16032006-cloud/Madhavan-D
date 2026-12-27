"use client";
import { Download, Eye, X } from "lucide-react";
import { useState } from "react";
declare global {
  interface Window {
    __RESUME__?: string;
    claude?: {
      use(name: "downloads"): Promise<{ save(f: { filename: string; data: Blob }): Promise<unknown> } | null>;
      use(name: "sample"): Promise<((input: { role: "user" | "assistant"; content: string }[], o: { cache: false }) => Promise<{ text: string }>) | null>;
    };
  }
}
const FILE = "Madhavan_D_Resume.pdf";
/** Inside the Claude preview, plain download links do nothing, so save through its downloads API. */
async function download(e: React.MouseEvent) {
  const b64 = window.__RESUME__;
  if (!b64 || !window.claude) return;
  e.preventDefault();
  const api = await window.claude.use("downloads");
  const data = new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: "application/pdf" });
  await api?.save({ filename: FILE, data }).catch(() => {});
}
export default function ResumeActions() {
  const [open, setOpen] = useState(false);
  const dl = <a href={`/${FILE}`} download onClick={download} className="flex items-center gap-2 rounded-full bg-[#14162b] px-5 py-2.5 text-white"><Download size={16} />Download resume</a>;
  return (
    <>
      <button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-full border border-[#14162b] px-5 py-2.5"><Eye size={16} />View resume</button>
      {dl}
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Resume" className="fixed inset-0 z-50 overflow-y-auto bg-[#0b1026]/85 p-4" onClick={() => setOpen(false)} onKeyDown={e => e.key === "Escape" && setOpen(false)}>
          <div className="mx-auto max-w-2xl" onClick={e => e.stopPropagation()}>
            <div className="mb-3 flex justify-end gap-3">
              <button autoFocus onClick={() => setOpen(false)} className="flex items-center gap-1 rounded-full bg-white px-4 py-2"><X size={16} />Close</button>
              {dl}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/resume.jpg" alt="Madhavan D resume, one page" className="w-full rounded-lg bg-white" />
          </div>
        </div>
      )}
    </>
  );
}
