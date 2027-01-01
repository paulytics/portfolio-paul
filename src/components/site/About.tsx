import { AnimatedCounter } from "../motion";
import { LineReveal, ScrollWords, VelocityMarquee } from "./kinetic";

const disciplines = [
  "Data & Analytics",
  "Artificial Intelligence",
  "Strategy",
  "Product",
  "Automation",
  "AI-native Development",
];

export function MarqueeBands() {
  return (
    <section
      aria-hidden
      className="relative z-10 overflow-hidden bg-[linear-gradient(to_bottom,var(--section)_50%,var(--paper)_50%)] py-16 sm:py-24"
    >
      <div className="-rotate-[3deg] scale-110 bg-signal py-3 text-ink sm:py-4">
        <VelocityMarquee baseVelocity={-2.5}>
          {disciplines.map((d) => (
            <span
              key={d}
              className="mx-6 flex items-center gap-12 font-display text-[clamp(2rem,5vw,4.5rem)] font-semibold uppercase tracking-[-0.04em]"
            >
              {d}
              <span className="text-[0.6em]">✦</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-[2.5deg] scale-110 border-y border-paper/15 bg-ink py-3 text-paper sm:py-4">
        <VelocityMarquee baseVelocity={2}>
          {disciplines.map((d) => (
            <span
              key={d}
              className="mx-6 flex items-center gap-12 font-serif text-[clamp(1.6rem,3.8vw,3.4rem)] italic"
            >
              {d}
              <span className="font-display text-[0.5em] not-italic text-signal">●</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

const stats = [
  { value: 3, suffix: "+", label: "Years of experience", note: "Research, strategy & analytics" },
  { value: 10, suffix: "+", label: "Systems shipped", note: "AI, BI, SQL & live products" },
  { value: 12, suffix: "+", label: "Certifications", note: "Microsoft, Google, AWS & more" },
  {
    value: 5,
    suffix: "+",
    label: "Awards & honours",
    note: "Incl. 10alytics Global Hackathon win, 2026",
  },
];

export function About() {
  return (
    <section id="about" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-32 sm:px-8 lg:pb-36 lg:pt-44">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3">
            <LineReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
                (01) About
              </p>
            </LineReveal>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <ScrollWords
              className="font-display text-[clamp(1.9rem,4.4vw,4.4rem)] font-medium leading-[1.05] tracking-[-0.04em]"
              accent={["data", "ai", "decisions"]}
              text="I work at the intersection of data, technology, strategy and AI, helping organizations turn complex information into clearer insights, better products and smarter decisions."
            />
            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <LineReveal>
                <p className="max-w-[46ch] text-pretty leading-relaxed text-ink/70">
                  Currently a Research, Strategy &amp; Intelligence Analyst at Dataleum, leading
                  analytics projects, building new products, and delivering consulting and
                  capacity-building for organizations including Access Bank, FMN and One Acre Fund.
                </p>
              </LineReveal>
              <LineReveal delay={0.1}>
                <p className="max-w-[46ch] text-pretty leading-relaxed text-ink/70">
                  BSc Computer Science, Bowen University, First Class Honours, 4.8/5.0. Lagos-based,
                  working with teams worldwide.
                </p>
              </LineReveal>
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 border-l border-t border-ink/15 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="group relative overflow-hidden border-b border-r border-ink/15 p-5 sm:p-7"
            >
              <span className="absolute inset-x-0 bottom-0 h-0 bg-ink transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:h-full" />
              <div className="relative transition-colors duration-500 group-hover:text-paper">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">
                  0{i + 1}
                </p>
                <p className="mt-6 font-display text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.85] tracking-[-0.06em] transition-colors duration-500 group-hover:text-signal">
                  <AnimatedCounter target={s.value} suffix={s.suffix} duration={1.2} />
                </p>
                <p className="mt-4 font-medium">{s.label}</p>
                <p className="mt-1 text-sm opacity-60">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
