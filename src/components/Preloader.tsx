import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { easeInOut } from "./site/intro";

const greetings = [
  "Bonjour",
  "Hola",
  "Ciao",
  "Olá",
  "Hallo",
  "Привет",
  "こんにちは",
  "你好",
  "안녕하세요",
  "Bawo ni",
  "Sannu",
  "Hello",
];

const STEP_MS = 80;
const HOLD_MS = 300;
const TOTAL_S = (greetings.length * STEP_MS + HOLD_MS) / 1000;

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const done = useRef(false);
  const progress = useMotionValue(0);
  const counter = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(progress, (v) => v / 100);

  useEffect(() => {
    const controls = animate(progress, 100, {
      duration: TOTAL_S - 0.15,
      ease: [0.65, 0, 0.35, 1],
    });
    const timers = greetings.map((_, i) => setTimeout(() => setIndex(i), i * STEP_MS));
    const end = setTimeout(() => {
      if (done.current) return;
      done.current = true;
      onComplete();
    }, TOTAL_S * 1000);
    return () => {
      controls.stop();
      timers.forEach(clearTimeout);
      clearTimeout(end);
    };
  }, [onComplete, progress]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.75, ease: easeInOut }}
      className="fixed inset-0 z-[120] bg-ink text-paper"
    >
      {/* curved trailing edge */}
      <svg
        className="absolute left-0 top-full h-[18vh] w-full fill-ink"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <motion.path
          initial={{ d: "M0 0 L100 0 L100 0 Q50 100 0 0 Z" }}
          exit={{ d: "M0 0 L100 0 L100 0 Q50 0 0 0 Z" }}
          transition={{ duration: 0.75, ease: easeInOut, delay: 0.1 }}
        />
      </svg>

      <motion.div
        exit={{ opacity: 0, y: -60 }}
        transition={{ duration: 0.35, ease: easeInOut }}
        className="relative flex h-full flex-col justify-between p-6 sm:p-10"
      >
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
          <span>Paul Femi-Adejobi</span>
          <span>Portfolio ©2026</span>
        </div>

        <div className="flex items-center justify-center">
          <span className="mr-4 size-2.5 rounded-full bg-signal pulse-dot" />
          <div className="flex items-baseline overflow-hidden">
            <motion.span
              key={greetings[index]}
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.09, ease: "easeOut" }}
              className="block font-display text-[clamp(2.5rem,7vw,6rem)] font-medium tracking-[-0.04em]"
            >
              {greetings[index]}
            </motion.span>
            <span className="whitespace-pre font-display text-[clamp(2.5rem,7vw,6rem)] font-medium tracking-[-0.04em]">
              , I&apos;m <span className="font-serif font-normal italic">Paul</span>
              <span className="text-signal">.</span>
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between">
            <p className="max-w-[28ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-mute">
              Data · AI · Strategy · Product
            </p>
            <motion.span className="font-display text-[clamp(3.5rem,12vw,10rem)] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums">
              {counter}
            </motion.span>
          </div>
          <div className="mt-6 h-px w-full bg-line">
            <motion.div className="h-full origin-left bg-signal" style={{ scaleX: bar }} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
