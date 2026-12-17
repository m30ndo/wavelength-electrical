"use client";
import { MotionConfig, motion, useAnimationControls, type Variants } from "motion/react";
import { useEffect } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Respect the visitor's reduced-motion setting everywhere on the public site. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fade and rise into place once, when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: {
  children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "section" | "li" | "span";
}) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, ease: EASE, delay }}>
      {children}
    </M>
  );
}

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
const item: Variants = { hidden: { opacity: 0, y: 30, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE } } };

/** A grid whose children arrive one after another. Wrap each child in <StaggerItem>. */
export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      {children}
    </motion.div>
  );
}
export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={item}>{children}</motion.div>;
}

/**
 * Hero entrance on page load. Waits for the page-load doors to open first,
 * so the headline arrives as the doors part rather than behind them.
 */
export function Entrance({ children, className }: { children: React.ReactNode; className?: string }) {
  const c = useAnimationControls();
  useEffect(() => {
    const cl = document.documentElement.classList;
    const wait = cl.contains("doors-first") || cl.contains("doors-on") ? 1.7 : 0.05;
    const t = setTimeout(() => c.start("show"), wait * 1000);
    return () => clearTimeout(t);
  }, [c]);
  return (
    <motion.div className={className} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11 } } }} initial="hidden" animate={c}>
      {children}
    </motion.div>
  );
}
export function EnterItem({ children, className, from = "up" }: { children: React.ReactNode; className?: string; from?: "up" | "right" | "pop" }) {
  const hidden = from === "right" ? { opacity: 0, x: 60, rotate: 4 } : from === "pop" ? { opacity: 0, scale: 0.6, rotate: -8 } : { opacity: 0, y: 34 };
  const show = from === "pop"
    ? { opacity: 1, scale: 1, rotate: -4, transition: { type: "spring" as const, stiffness: 260, damping: 16 } }
    : { opacity: 1, x: 0, y: 0, rotate: 0, transition: { duration: 0.8, ease: EASE } };
  return <motion.div className={className} variants={{ hidden, show }}>{children}</motion.div>;
}

/** The hand-drawn volt swoosh under a highlighted word, drawn in after the headline lands. */
export function Swoosh() {
  return (
    <motion.svg className="swoosh" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true"
      variants={{ hidden: {}, show: {} }}>
      <motion.path d="M4 16 C50 6 110 4 216 12" fill="none" stroke="#F8EC62" strokeWidth="7" strokeLinecap="round"
        variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.7, ease: EASE, delay: 0.45 } } }} />
    </motion.svg>
  );
}
