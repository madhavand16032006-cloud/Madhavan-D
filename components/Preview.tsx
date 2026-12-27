import { Play } from "lucide-react";
import type { Reel } from "@/data/reels";
function Art({ layout, fg, accent }: Reel) {
  const bars = (h: number[], c: string) => <div className="flex h-full items-end gap-1">{h.map((v, i) => <i key={i} className="flex-1 rounded-sm" style={{ height: `${v}%`, background: c }} />)}</div>;
  const box = (s: React.CSSProperties) => <i className="absolute block" style={s} />;
  switch (layout) {
    case "site": return <>{box({ inset: "10% 18% 0", borderRadius: "99px 99px 0 0", background: accent })}{box({ left: "34%", bottom: "12%", width: "32%", height: "28%", borderRadius: "4px 4px 30px 30px", background: fg })}</>;
    case "agent": return <div className="space-y-2">{["GPA and CGPA?", "Calculator", "Past papers?", "PYQs ✓"].map((t, i) => <p key={t} className="w-fit rounded-xl px-2 py-1 text-[9px]" style={{ background: i % 2 ? accent : "#fff", color: i % 2 ? "#fff" : fg, marginLeft: i % 2 ? 0 : "auto" }}>{t}</p>)}</div>;
    case "dash": return <><b className="text-sm">Orders</b><div className="h-3/4">{bars([30, 45, 38, 60, 55, 80, 95], accent)}</div></>;
    case "studio": return <>{box({ inset: "12% 8% 38%", border: `4px solid ${fg}`, borderRadius: 6, background: `linear-gradient(135deg,#5A7BFF,${accent})` })}{box({ left: 0, right: 0, bottom: "22%", height: 8, background: accent })}{box({ right: "8%", bottom: "26%", width: 14, height: 22, background: fg })}</>;
    case "reel": return <div className="grid h-full place-items-center"><span className="rounded-full p-4" style={{ background: accent, color: "#40101c" }}><Play fill="currentColor" /></span></div>;
    case "shop": return <div className="grid h-full grid-cols-2 gap-2">{[99, 30, 12, 60].map((r, i) => <i key={i} className="rounded-t-full" style={{ background: i % 3 ? fg : accent, borderRadius: `${r}px ${r}px 14px 14px` }} />)}</div>;
    case "type": return <p className="font-serif text-6xl italic leading-[.85]" style={{ color: accent }}>M D</p>;
    case "audio": return <div className="h-1/2 pt-4">{bars([20, 60, 35, 90, 50, 100, 40, 70, 25, 55], accent)}</div>;
    case "map": return <svg viewBox="0 0 100 100" className="h-full w-full"><path d="M0 70Q30 45 55 65T100 50V100H0Z" fill="#f2d9a0" /><path d="M15 85C40 30 60 90 82 25" fill="none" stroke={fg} strokeDasharray="4 3" /><circle cx="82" cy="25" r="7" fill={accent} /></svg>;
  }
}
export default function Preview({ reel }: { reel: Reel }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (reel.image) return <img src={reel.image} alt={`${reel.title} website`} draggable={false} className="h-full w-full object-cover object-top" />;
  return (
    <div className="flex h-full flex-col p-3" style={{ background: reel.bg, color: reel.fg }}>
      <span className="text-[9px] opacity-70">{reel.tag}</span>
      <h3 className="mb-2 font-serif text-xl leading-none">{reel.title}</h3>
      <div className="relative min-h-0 flex-1"><Art {...reel} /></div>
    </div>
  );
}
