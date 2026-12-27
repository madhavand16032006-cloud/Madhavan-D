"use client";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reels, type Reel } from "@/data/reels";
import { FeedTitle, rowPose, wrap, type Pose } from "./FeedStrip";
import Preview from "./Preview";
import { FrontClouds } from "./CloudBackdrop";

const STEP = 180 / reels.length;
interface Geo { w: number; h: number; r: number; s: number; base: number }
function arcPose(i: number, turn: number, { r, s }: Geo): Pose {
  const a = wrap(i * STEP + turn + 90, 180);
  const deg = 180 + a, rad = (deg * Math.PI) / 180;
  return { x: Math.cos(rad) * r, y: Math.sin(rad) * r, rotate: deg - 270, rotateY: 0, scale: s, opacity: Math.min(1, a / 10, (180 - a) / 10) };
}
// rotate is deg + 90, normalised by 360 so the morph takes the short way round.

function Card({ reel, i, turn, morph, geo, hover }: { reel: Reel; i: number; turn: MotionValue<number>; morph: MotionValue<number>; geo: Geo; hover: (v: boolean) => void }) {
  const pose = useTransform(() => {
    const m = morph.get(), t = turn.get();
    const a = arcPose(i, t, geo), b = rowPose(i, reels.length, t, geo.w, geo.h * 0.55 - (geo.h - geo.base), geo.s);
    const mix = (k: keyof Pose) => a[k] + (b[k] - a[k]) * m;
    return { x: mix("x"), y: mix("y"), rotate: mix("rotate"), rotateY: mix("rotateY"), scale: mix("scale"), opacity: mix("opacity") };
  });
  const x = useTransform(pose, p => p.x), y = useTransform(pose, p => p.y), rotate = useTransform(pose, p => p.rotate);
  const rotateY = useTransform(pose, p => p.rotateY), scale = useTransform(pose, p => p.scale), opacity = useTransform(pose, p => p.opacity);
  return (
    <motion.article aria-label={`${reel.title}, ${reel.tag}`} onHoverStart={() => hover(true)} onHoverEnd={() => hover(false)}
      className="absolute -left-20 -top-[115px] h-[230px] w-40 overflow-hidden rounded-[18px] border border-white/60 shadow-2xl shadow-indigo-950/30 will-change-transform"
      style={{ x, y, rotate, rotateY, scale, opacity, transformPerspective: 1200 }}>
      <a href={reel.url} target="_blank" rel="noopener noreferrer" draggable={false} className="block h-full"><Preview reel={reel} /></a>
    </motion.article>
  );
}

export default function ReelHalo({ night, onContact }: { night: boolean; onContact: () => void }) {
  const root = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo>({ w: 1280, h: 800, r: 320, s: 0.84, base: 210 });
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      const base = w < 768 ? 300 : 320;
      const wanted = w < 640 ? 190 : w < 1024 ? 310 : 440;
      const r = Math.max(150, Math.min(wanted, (h - base - 70) / 1.3));
      setGeo({ w, h, base, r, s: Math.min(1, Math.max(0.55, r / 380)) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 20 });
  const morph = useTransform(progress, [0.05, 0.42, 0.58, 0.95], [0, 1, 1, 0]);
  const heroO = useTransform(progress, [0, 0.2], [1, 0]);
  const feedO = useTransform(progress, [0.28, 0.45, 0.55, 0.72], [0, 1, 1, 0]);
  const ctaO = useTransform(progress, [0.8, 0.96], [0, 1]);
  const photoY = useTransform(progress, [0, 0.25], [0, -160]);
  const heroV = useTransform(heroO, v => (v > 0.05 ? "visible" : "hidden"));
  const ctaV = useTransform(ctaO, v => (v > 0.05 ? "visible" : "hidden"));

  const target = useMotionValue(0);
  const turn = useSpring(target, { stiffness: 110, damping: 20 });
  const paused = useRef(false);
  const reduced = useReducedMotion();
  // Bring the next project to the centre, hold it, then move on.
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (!paused.current) target.set((Math.round(target.get() / STEP) - 1) * STEP);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduced, target]);
  const step = (d: number) => target.set((Math.round(target.get() / STEP) + d) * STEP);
  const hover = (v: boolean) => { paused.current = v; };
  const arrow = "absolute z-30 grid h-10 w-10 place-items-center rounded-full border border-white/50 bg-white/25 backdrop-blur";

  return (
    <div ref={root} className="relative h-[300vh]">
      {[["websites", "0"], ["agents", "100vh"], ["reels", "200vh"]].map(([id, top]) => <span key={id} id={id} className="absolute" style={{ top }} />)}
      <motion.div ref={stage} className="sticky top-0 h-screen touch-pan-y select-none overflow-hidden supports-[height:100svh]:h-[100svh]"
        onPan={(_, info) => { if (Math.abs(info.delta.x) > Math.abs(info.delta.y)) target.set(target.get() + info.delta.x * 0.2); }}
        onPanStart={() => hover(true)} onPanEnd={() => hover(false)}>
        <div className="absolute left-1/2 z-10" style={{ top: geo.h - geo.base }}>
          {reels.map((reel, i) => <Card key={reel.title} reel={reel} i={i} turn={turn} morph={morph} geo={geo} hover={hover} />)}
        </div>
        <motion.div aria-hidden={false} style={{ opacity: heroO, y: photoY, visibility: heroV, height: Math.max(200, geo.base + geo.r - 210 - 60 * geo.s), bottom: 205 }} className="pointer-events-none absolute inset-x-0 z-20 flex justify-center">
          <div className="absolute bottom-0 aspect-square h-full rounded-full bg-violet-500/50 blur-3xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/madhavan.png" alt="Madhavan D" className="relative h-full w-auto max-w-none [mask-image:linear-gradient(to_bottom,black_78%,transparent)]" />
        </motion.div>
        <FrontClouds night={night} />
        <button aria-label="Previous card" onClick={() => step(-1)} className={`${arrow} left-3 top-1/2`}><ChevronLeft size={18} /></button>
        <button aria-label="Next card" onClick={() => step(1)} className={`${arrow} right-3 top-1/2`}><ChevronRight size={18} /></button>

        <motion.div style={{ opacity: heroO, visibility: heroV }} className="absolute inset-x-0 bottom-0 z-30 px-5 pb-3 text-center">
          <h1 className="mx-auto max-w-2xl font-serif text-4xl leading-none md:text-6xl">Let’s build your next product.</h1>
          <p className="mt-3 text-sm opacity-80">Software developer and MERN stack developer</p>
          <div className="mt-4 flex justify-center gap-3 text-sm font-medium">
            <button onClick={onContact} className="rounded-full bg-white px-6 py-3 text-[#14162b] shadow-lg">Hire me</button>
            <a href="#projects" className="rounded-full bg-[#0b1026] px-6 py-3 text-white">View projects</a>
          </div>
          <button type="button" aria-label="Scroll down to my projects" onClick={() => document.getElementById("agents")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })} className="mx-auto mt-3 flex h-12 w-16 cursor-pointer justify-center">
            <span className="relative h-full w-px overflow-hidden bg-slate-400/40">
              <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-current" animate={reduced ? undefined : { y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
            </span>
          </button>
        </motion.div>

        <FeedTitle opacity={feedO} />

        <motion.div style={{ opacity: ctaO, visibility: ctaV, bottom: geo.base - 90, width: Math.max(230, geo.r * 2 - 230 * geo.s) }} className="absolute left-1/2 z-30 -translate-x-1/2 text-center">
          <h2 className={`font-serif text-3xl leading-none text-white drop-shadow-[0_2px_10px_rgba(30,20,70,.6)] md:text-5xl ${night ? "" : "[text-shadow:0_1px_14px_#5b4a8a]"}`}>Have a project in mind?</h2>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-medium">
            <button onClick={onContact} className="rounded-full bg-white px-5 py-2.5 text-[#14162b]">Hire me</button>
            <a href="#projects" className="rounded-full bg-[#14162b] px-5 py-2.5 text-white">View projects</a>
          </div>
          <button type="button" aria-label="Scroll down to my projects" onClick={() => document.getElementById("agents")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })} className="mx-auto mt-3 flex h-12 w-16 cursor-pointer justify-center">
            <span className="relative h-full w-px overflow-hidden bg-slate-400/40">
              <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-current" animate={reduced ? undefined : { y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}

