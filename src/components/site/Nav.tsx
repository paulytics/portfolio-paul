import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { RollText } from "./kinetic";
import { scrollToTarget } from "./SmoothScroll";
import { easeExpo, easeInOut, useIntroDone } from "./intro";
import { useTheme } from "./theme";

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const light = theme === "light";
  return (
    <button
      onClick={(e) => toggle(e)}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Dark mode" : "Light mode"}
      className="relative flex size-8 items-center justify-center overflow-hidden rounded-full border border-current/40 transition-colors hover:border-current"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg
          key={theme}
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          initial={{ y: 14, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: easeExpo }}
        >
          {light ? (
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
          ) : (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          )}
        </motion.svg>
      </AnimatePresence>
    </button>
  );
}

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function LagosClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "--:--:--"}</span>;
}

export function Nav() {
  const intro = useIntroDone();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 200);
  });

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollToTarget(href), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: "-120%" }}
        animate={{ y: intro && (!hidden || open) ? "0%" : "-120%" }}
        transition={{ duration: 0.6, ease: easeExpo, delay: intro && !hidden ? 0.25 : 0 }}
        className={`fixed inset-x-0 top-0 z-[80] ${open ? "text-ink" : "text-paper mix-blend-difference"}`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 font-mono text-[11px] uppercase tracking-[0.2em] sm:px-8">
          <button onClick={() => go("#top")} className="flex items-center gap-2 font-semibold">
            <span className="font-display text-base font-bold normal-case tracking-[-0.03em]">
              PFA
            </span>
            <span className="text-paper/60">©{String(new Date().getFullYear()).slice(2)}</span>
          </button>

          <div className="hidden items-center gap-3 text-paper/70 md:flex">
            <span className="size-1.5 rounded-full bg-paper" />
            <span>Lagos</span>
            <LagosClock />
            <span>GMT+1</span>
          </div>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <button key={l.href} onClick={() => go(l.href)}>
                <RollText>{l.label}</RollText>
              </button>
            ))}
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-4 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-2"
              aria-expanded={open}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="relative block h-2 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-px w-full bg-current"
                  animate={open ? { rotate: 45, top: 4 } : { rotate: 0, top: 0 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-px w-full bg-current"
                  animate={open ? { rotate: -45, bottom: 3 } : { rotate: 0, bottom: 0 }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: easeInOut }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-signal px-5 pb-8 pt-24 text-ink md:hidden"
            data-lenis-prevent
          >
            <nav className="flex flex-col">
              {links.map((l, i) => (
                <div key={l.href} className="overflow-hidden border-b border-ink/20">
                  <motion.button
                    onClick={() => go(l.href)}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.7, ease: easeExpo, delay: 0.15 + i * 0.06 }}
                    className="flex w-full items-baseline justify-between py-3 text-left"
                  >
                    <span className="font-display text-[15vw] font-semibold leading-none tracking-[-0.05em]">
                      {l.label}
                    </span>
                    <span className="font-mono text-xs">0{i + 1}</span>
                  </motion.button>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="flex items-end justify-between font-mono text-[11px] uppercase tracking-[0.2em]"
            >
              <div className="flex flex-col gap-1">
                <a
                  href="https://www.linkedin.com/in/paul-femi-adejobi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
                <a href="https://wa.me/2349017748447" target="_blank" rel="noopener noreferrer">
                  WhatsApp ↗
                </a>
              </div>
              <span>
                Lagos <LagosClock />
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
