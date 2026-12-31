import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "default" | "link" | "view" | "hidden";

/**
 * Two-part cursor: a precise dot plus a lagging ring.
 * Elements opt in with data-cursor="view" (optionally data-cursor-label="Open").
 * Links and buttons enlarge the ring automatically.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("hidden");
  const [label, setLabel] = useState("View");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement | null;
      const view = el?.closest<HTMLElement>("[data-cursor='view']");
      if (view) {
        setLabel(view.dataset["cursorLabel"] ?? "View");
        setMode("view");
      } else if (el?.closest("a, button, [role='button'], [data-cursor='link']")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };
    const leave = () => setMode("hidden");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = mode === "view" ? 96 : mode === "link" ? 56 : 34;

  return (
    <>
      <motion.div
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border ${
          mode === "view" ? "" : "mix-blend-difference"
        }`}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: mode === "hidden" ? 0 : 1,
          backgroundColor: mode === "view" ? "var(--signal)" : "rgba(0,0,0,0)",
          borderColor: mode === "view" ? "rgba(0,0,0,0)" : "rgb(246,242,234)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        <AnimatePresence>
          {mode === "view" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-ink"
            >
              {label} ↗
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] size-1.5 rounded-full bg-signal"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: mode === "default" ? 1 : 0, scale: mode === "default" ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
