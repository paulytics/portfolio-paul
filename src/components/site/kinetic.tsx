import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useVelocity,
  useAnimationFrame,
  type MotionValue,
} from "framer-motion";
import { easeExpo } from "./intro";

/* ── SplitReveal: characters rise out of a mask ──────────────────────── */

interface SplitRevealProps {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  /** Start when this is true. Defaults to "when scrolled into view". */
  play?: boolean;
}

export function SplitReveal({
  text,
  className,
  charClassName,
  delay = 0,
  stagger = 0.018,
  play,
}: SplitRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const active = play ?? inView;
  const words = text.split(" ");
  let charIndex = 0;

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {word.split("").map((ch) => {
            const i = charIndex++;
            return (
              <span
                key={i}
                className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-bottom"
              >
                <motion.span
                  className={`inline-block will-change-transform ${charClassName ?? ""}`}
                  initial={{ y: "110%", rotate: 8 }}
                  animate={active ? { y: "0%", rotate: 0 } : {}}
                  transition={{ duration: 0.75, ease: easeExpo, delay: delay + i * stagger }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* ── LineReveal: a whole block slides up from a mask ─────────────────── */

export function LineReveal({
  children,
  className,
  delay = 0,
  play,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  play?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const active = play ?? inView;
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ y: "105%" }}
        animate={active ? { y: "0%" } : {}}
        transition={{ duration: 0.7, ease: easeExpo, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── ScrollWords: words light up as the paragraph scrolls past ───────── */

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function ScrollWords({
  text,
  className,
  accent = [],
}: {
  text: string;
  className?: string;
  /** Words (lower-case, punctuation stripped) to render in the serif accent face. */
  accent?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const key = w.toLowerCase().replace(/[^a-z]/g, "");
        return (
          <span
            key={i}
            className={accent.includes(key) ? "font-serif italic font-normal text-signal" : ""}
          >
            <Word progress={scrollYProgress} range={[start, start + 1 / words.length]}>
              {w}
            </Word>
          </span>
        );
      })}
    </p>
  );
}

/* ── RollText: hover rolls the label up and a copy in from below ─────── */

export function RollText({ children, className }: { children: string; className?: string }) {
  return (
    <span className={`group/roll relative inline-flex overflow-hidden ${className ?? ""}`}>
      <span className="flex">
        {children.split("").map((ch, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/roll:-translate-y-full"
            style={{ transitionDelay: `${i * 18}ms` }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
      <span className="absolute inset-0 flex" aria-hidden>
        {children.split("").map((ch, i) => (
          <span
            key={i}
            className="inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/roll:translate-y-0"
            style={{ transitionDelay: `${i * 18}ms` }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ── Magnetic: child drifts toward the pointer ───────────────────────── */

export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 });
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── VelocityMarquee: loops forever, speeds up & skews with scroll ───── */

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

export function VelocityMarquee({
  children,
  baseVelocity = 3,
  className,
}: {
  children: ReactNode;
  baseVelocity?: number;
  className?: string;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [8, -8]);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className ?? ""}`}>
      <motion.div className="flex shrink-0 flex-nowrap" style={{ x, skewX: skew }}>
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="flex shrink-0 items-center" aria-hidden={k > 0}>
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ── Rotating word: cycles through words in a mask ───────────────────── */

export function RotatingWord({ words, className }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 1800);
    return () => clearInterval(id);
  }, [inView, words.length]);
  return (
    <span
      ref={ref}
      className={`relative inline-grid overflow-hidden align-bottom ${className ?? ""}`}
    >
      {/* widest word reserves the space */}
      {words.map((w, k) => (
        <motion.span
          key={w}
          className="col-start-1 row-start-1 inline-block whitespace-nowrap"
          initial={false}
          animate={{
            y: k === i ? "0%" : k === (i - 1 + words.length) % words.length ? "-110%" : "110%",
            opacity: k === i ? 1 : 0,
          }}
          transition={{ duration: 0.6, ease: easeExpo }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
