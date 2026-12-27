import { motion, type MotionValue } from "framer-motion";
export interface Pose { x: number; y: number; rotate: number; rotateY: number; scale: number; opacity: number }
export const wrap = (v: number, span: number) => ((v % span) + span) % span;
/** Flat-row pose of card i; `turn` is the shared rotation in degrees. */
export function rowPose(i: number, count: number, turn: number, width: number, y: number, s: number): Pose {
  const gap = 236 * s, span = gap * count;
  const x = wrap(i * gap + (turn * count * gap) / 180 + span / 2, span) - span / 2;
  const edge = Math.max(-1, Math.min(1, x / (width / 2 || 1)));
  const focus = Math.max(0, 1 - Math.abs(x) / gap);
  return { x, y, rotate: 0, rotateY: -edge * 28, scale: s * 1.375 * (1 + 0.12 * focus), opacity: Math.min(1, Math.max(0, (span / 2 - Math.abs(x)) / (gap / 2))) };
}
export function FeedTitle({ opacity }: { opacity: MotionValue<number> }) {
  return <motion.h2 style={{ opacity }} className="pointer-events-none absolute inset-x-0 top-[14%] z-30 text-center font-serif text-5xl italic text-white drop-shadow-lg md:text-7xl">My projects</motion.h2>;
}
