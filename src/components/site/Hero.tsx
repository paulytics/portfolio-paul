import { lazy, Suspense, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { LineReveal, Magnetic, RotatingWord, SplitReveal } from "./kinetic";
import { scrollToTarget } from "./SmoothScroll";
import { easeExpo, useIntroDone } from "./intro";

// three.js is heavy: it is code-split and only requested once the intro has finished
const HeroScene = lazy(() => import("../HeroScene"));

export function Hero() {
  const intro = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const nameFade = useTransform(scrollYProgress, [0.35, 0.9], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section
      id="top"
      ref={ref}
      className="theme-invert relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* Mount the 3D scene only after the intro, so its download and parse never compete
          with first paint or the intro animation. */}
      {intro && (
        <Suspense fallback={null}>
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={intro ? { opacity: 1 } : {}}
            transition={{ duration: 1.2 }}
          >
            <HeroScene active={inView} />
          </motion.div>
        </Suspense>
      )}
      {/* vignette so text stays legible over the terrain */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_0%,var(--ink)_75%)] opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-12 gap-6 px-5 pb-6 pt-28 sm:px-8 lg:pt-32"
      >
        <div className="col-span-12 flex flex-col justify-center lg:col-span-7">
          <LineReveal play={intro} delay={0.05}>
            <p className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
              <span className="size-2 rounded-full bg-signal pulse-dot" />
              Open to opportunities · Lagos / Remote
            </p>
          </LineReveal>

          <h1 className="font-display text-[clamp(2.4rem,5.6vw,5.5rem)] font-medium leading-[1] tracking-[-0.045em]">
            <LineReveal play={intro} delay={0.1}>
              <span>I turn data into</span>
            </LineReveal>
            <LineReveal play={intro} delay={0.15}>
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                <RotatingWord words={["decisions.", "products.", "strategy.", "growth."]} />
              </span>
            </LineReveal>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={intro ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeExpo, delay: 0.3 }}
            className="mt-8 max-w-[48ch] text-pretty text-[clamp(1rem,1.3vw,1.2rem)] leading-relaxed text-paper/65"
          >
            Tech Consultant (Data &amp; AI) and AI-native developer. I help businesses grow with
            data, AI and the software I build.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={intro ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: easeExpo, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button
                onClick={() => scrollToTarget("#work")}
                className="group relative overflow-hidden rounded-full bg-paper px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative">View selected work ↓</span>
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollToTarget("#contact")}
                className="rounded-full border border-paper/25 px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:border-signal hover:text-signal"
              >
                Let&apos;s talk
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* portrait */}
        <div className="col-span-12 flex items-center justify-start lg:col-span-5 lg:justify-end">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={intro ? { clipPath: "inset(0% 0% 0% 0%)" } : {}}
            transition={{ duration: 0.9, ease: easeExpo, delay: 0.15 }}
            className="group relative mt-6 w-full max-w-[250px] overflow-hidden rounded-[1.5rem] sm:max-w-[300px] lg:mt-0 lg:max-w-[340px]"
          >
            <motion.img
              src="/paul-portrait.webp"
              alt="Paul Femi-Adejobi portrait"
              width={680}
              height={850}
              fetchPriority="high"
              decoding="async"
              style={{ scale: photoScale }}
              className="aspect-[4/5] w-full object-cover object-top grayscale transition-[filter] duration-500 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <div>
                <p className="font-display text-base font-semibold normal-case tracking-[-0.02em] text-paper">
                  Paul Femi-Adejobi
                </p>
                <p className="mt-1 text-paper/60">Lagos, Nigeria</p>
              </div>
              <div className="text-right">
                <p className="font-display text-3xl font-semibold normal-case tracking-[-0.04em] text-signal">
                  3+
                </p>
                <p className="text-paper/60">yrs exp.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* giant name */}
      <motion.div
        style={{ y: nameY, opacity: nameFade }}
        className="relative z-10 px-3 pb-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-[1600px] items-end justify-between border-t border-paper/15 pt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50 sm:text-[11px]">
          <motion.span
            initial={{ opacity: 0 }}
            animate={intro ? { opacity: 1 } : {}}
            transition={{ delay: 0.55 }}
          >
            Analyst · Tech Consultant · AI-native Developer
          </motion.span>
          <motion.button
            initial={{ opacity: 0 }}
            animate={intro ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            onClick={() => scrollToTarget("#about")}
            className="flex items-center gap-2 hover:text-signal"
          >
            Scroll
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </motion.button>
        </div>
        <h2 className="mx-auto max-w-[1600px] select-none font-display text-[17vw] font-semibold leading-[0.84] tracking-[-0.065em] sm:whitespace-nowrap sm:text-[min(13.4vw,13.4rem)]">
          <SplitReveal text="Paul Femi-Adejobi" play={intro} delay={0.05} stagger={0.02} />
        </h2>
      </motion.div>
    </section>
  );
}
