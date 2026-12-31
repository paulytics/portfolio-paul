import { motion } from "framer-motion";
import { affiliations, awards, certs } from "../../data/portfolio";
import { AnimatedCounter } from "../motion";
import { LineReveal, SplitReveal, VelocityMarquee } from "./kinetic";
import { easeExpo } from "./intro";

export function Recognition() {
  return (
    <section className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-20 pt-28 sm:px-8 lg:pt-40">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-7">
            <LineReveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
                (06) — Certification wall
              </p>
            </LineReveal>
            <div className="flex items-end gap-6">
              <span className="font-display text-[clamp(7rem,20vw,18rem)] font-semibold leading-[0.75] tracking-[-0.08em] text-signal">
                <AnimatedCounter target={12} suffix="+" duration={1.2} />
              </span>
            </div>
            <h2 className="mt-6 max-w-[16ch] font-display text-[clamp(1.8rem,3.4vw,3.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              industry-recognized{" "}
              <span className="font-serif font-normal italic">certifications.</span>
            </h2>
            <ul className="mt-10 flex flex-wrap gap-2">
              {certs.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: easeExpo, delay: i * 0.03 }}
                  whileHover={{ y: -4, rotate: i % 2 ? 2 : -2 }}
                  className="cursor-default rounded-full border border-ink/15 bg-[#ece6da] px-4 py-2 text-sm transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
                >
                  {c}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-10">
            <LineReveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
                Recognition
              </p>
            </LineReveal>
            <h3 className="mb-8 text-balance font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1] tracking-[-0.04em]">
              Milestones that shaped{" "}
              <span className="font-serif font-normal italic">the journey.</span>
            </h3>
            <ul className="border-t border-ink/15">
              {awards.map((a, i) => (
                <motion.li
                  key={a.name}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: easeExpo, delay: i * 0.06 }}
                  className="group relative flex items-center justify-between gap-4 overflow-hidden border-b border-ink/15 py-5"
                >
                  <span className="absolute inset-y-0 left-0 w-0 bg-signal transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                  <span className="relative flex items-center gap-4 pl-0 transition-[padding] duration-500 group-hover:pl-4">
                    <span className="font-mono text-[10px] text-ink/40">0{i + 1}</span>
                    <span className="font-medium leading-snug">{a.name}</span>
                  </span>
                  <span className="relative pr-0 font-mono text-xs transition-[padding] duration-500 group-hover:pr-4">
                    {a.year}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-y border-ink/15 py-5">
        <VelocityMarquee baseVelocity={1.5}>
          {certs.map((c) => (
            <span
              key={c}
              className="mx-5 flex items-center gap-10 font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em]"
            >
              {c}
              <span className="text-signal">✦</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

export function Affiliations() {
  return (
    <section className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-32 pt-24 sm:px-8 lg:pb-40">
        <div className="mb-14 grid grid-cols-12 items-end gap-6">
          <div className="col-span-12 lg:col-span-8">
            <LineReveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
                (07) — Beyond the job title
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
              <SplitReveal text="Building, leading," />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em]">
                <SplitReveal text="teaching, contributing." delay={0.15} />
              </span>
            </h2>
          </div>
          <p className="col-span-12 max-w-sm leading-relaxed text-ink/60 lg:col-span-4 lg:justify-self-end">
            Some of my most meaningful work happens outside formal job descriptions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {affiliations.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
              className="group relative min-h-[260px] overflow-hidden bg-paper p-7"
            >
              {/* signal fill rises from bottom on hover */}
              <span className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
              <div className="relative flex h-full flex-col justify-between gap-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40 transition-colors duration-500 group-hover:text-signal">
                    0{i + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50 transition-colors duration-500 group-hover:text-paper/60">
                    {a.role}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold leading-[1] tracking-[-0.04em] transition-colors duration-500 group-hover:text-paper">
                    {a.name}
                  </h3>
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]">
                    <p className="overflow-hidden text-sm leading-relaxed text-ink/60 transition-colors duration-500 group-hover:text-paper/70">
                      <span className="block pt-4">{a.desc}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
