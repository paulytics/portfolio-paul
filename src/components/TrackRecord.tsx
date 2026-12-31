import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LineReveal, SplitReveal } from "./site/kinetic";
import { easeExpo } from "./site/intro";

interface Role {
  period: string;
  title: string;
  org: string;
  note: string;
}

export function TrackRecord({ roles }: { roles: Role[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="theme-invert relative bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 lg:py-40">
        <div className="mb-16 grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 lg:col-span-9">
            <LineReveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
                (05) Track record
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(2.8rem,7.5vw,7.5rem)] font-semibold leading-[0.86] tracking-[-0.06em]">
              <SplitReveal text="A career built" />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                <SplitReveal text="around decisions." delay={0.15} />
              </span>
            </h2>
          </div>
          <p className="col-span-12 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/40 lg:col-span-3 lg:text-right">
            2022 → Present · {String(roles.length).padStart(2, "0")} roles
          </p>
        </div>

        <ol ref={listRef} className="relative">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-paper/10 lg:left-[calc(25%+7px)]">
            <motion.div className="h-full w-full origin-top bg-signal" style={{ scaleY }} />
          </div>

          {roles.map((r) => (
            <motion.li
              key={r.title + r.period}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: easeExpo }}
              className="group relative grid grid-cols-12 gap-x-6 gap-y-2 pb-14 pl-8 lg:pl-0"
            >
              <div className="col-span-12 lg:col-span-3">
                <p className="font-mono text-xs text-paper/45 transition-colors duration-300 group-hover:text-signal">
                  {r.period}
                </p>
              </div>
              <span className="absolute left-0 top-1 z-10 flex size-[15px] items-center justify-center rounded-full border border-paper/25 bg-ink transition-colors duration-500 group-hover:border-signal lg:left-[25%]">
                <span className="size-[5px] rounded-full bg-paper/40 transition-all duration-500 group-hover:scale-150 group-hover:bg-signal" />
              </span>
              <div className="col-span-12 lg:col-span-5 lg:pl-12">
                <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                  {r.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/45">
                  {r.org}
                </p>
              </div>
              <p className="col-span-12 mt-2 max-w-[52ch] text-pretty text-sm leading-relaxed text-paper/60 lg:col-span-4 lg:mt-1">
                {r.note}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
