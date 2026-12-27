const puffs = [[2,30,34],[14,55,26],[28,25,30],[43,12,24],[58,20,30],[72,48,28],[86,62,36],[99,35,32]];
function Bank({ color, className }: { color: string; className: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}>
      {puffs.map(([x, y, w]) => (
        <div key={x} className="absolute aspect-[1.5] -translate-x-1/2 rounded-full" style={{ left: `${x}%`, bottom: `${y - 55}%`, width: `max(${w}vw, 220px)`, background: `radial-gradient(closest-side, ${color} 45%, transparent)` }} />
      ))}
    </div>
  );
}
export default function CloudBackdrop({ night }: { night: boolean }) {
  const fade = (on: boolean) => `transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`;
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#5B9BD5] via-[#C8B6E2] to-[#FDE4C3]" />
      <div className={`fixed inset-0 -z-10 bg-gradient-to-b from-[#0B1026] via-[#1B234A] to-[#2E2747] ${fade(night)}`} />
      <div className={`fixed inset-0 ${fade(!night)}`}><Bank color="#ffd9b8" className="h-[42vh]" /></div>
      <div className={`fixed inset-0 ${fade(night)}`}><Bank color="#4a4a78" className="h-[42vh]" /></div>
    </>
  );
}
/** Lives inside the sticky stage so it can sit between the cards and the text. */
export function FrontClouds({ night }: { night: boolean }) {
  return <Bank color={night ? "#2f3159" : "#fff1df"} className="z-20 h-[20vh]" />;
}
