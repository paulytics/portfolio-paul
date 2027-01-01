import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { testimonials } from "../../data/portfolio";
import { LineReveal, ScrollWords, SplitReveal } from "./kinetic";
import { easeExpo } from "./intro";

const LINKEDIN_RECS = "https://www.linkedin.com/in/paul-femi-adejobi/details/recommendations/";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-28 sm:px-8 lg:pt-40">
        <div className="mb-16 grid grid-cols-12 items-end gap-6 lg:mb-24">
          <div className="col-span-12 lg:col-span-8">
            <LineReveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
                (06) Kind words
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(2.6rem,6.5vw,6.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
              <SplitReveal text="In the words of" />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                <SplitReveal text="colleagues and leaders." delay={0.1} />
              </span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
            <a
              href={LINKEDIN_RECS}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper"
            >
              {String(testimonials.length).padStart(2, "0")} recommendations on LinkedIn
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </div>

        <ol>
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className="grid grid-cols-12 gap-x-6 border-t border-ink/15 py-14 lg:py-20"
            >
              <span className="col-span-12 mb-6 font-mono text-[11px] tracking-[0.2em] text-ink/40 lg:col-span-1 lg:mb-0 lg:pt-4">
                {String(i + 1).padStart(2, "0")}/{String(testimonials.length).padStart(2, "0")}
              </span>

              <div className="col-span-12 lg:col-span-11">
                <div className="relative">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -left-1 -top-[0.35em] select-none font-serif text-[clamp(5rem,10vw,9rem)] leading-none text-signal sm:-left-[0.55em]"
                  >
                    “
                  </span>
                  <ScrollWords
                    className="relative pt-10 font-display text-[clamp(1.9rem,4.2vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.04em] sm:pt-0"
                    accent={t.accent}
                    text={t.pull}
                  />
                </div>

                <div className="mt-12 grid grid-cols-12 gap-x-6 gap-y-8">
                  <motion.figure
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: easeExpo }}
                    className="col-span-12 flex items-start gap-4 lg:col-span-4"
                  >
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-display text-lg font-semibold tracking-[-0.03em] text-paper">
                      {initials(t.name)}
                    </span>
                    <figcaption>
                      <p className="font-display text-xl font-semibold tracking-[-0.03em]">
                        {t.name}
                        {t.credentials && (
                          <span className="ml-1.5 text-sm font-normal text-ink/45">
                            {t.credentials}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-sm leading-snug text-ink/60">{t.title}</p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">
                        {t.relation} · {t.date}
                      </p>
                    </figcaption>
                  </motion.figure>

                  <motion.blockquote
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: easeExpo, delay: 0.1 }}
                    cite={LINKEDIN_RECS}
                    className="col-span-12 space-y-4 text-pretty leading-relaxed text-ink/65 lg:col-span-7 lg:col-start-6"
                  >
                    {t.body.map((para) => (
                      <p key={para.slice(0, 24)}>{para}</p>
                    ))}
                  </motion.blockquote>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
