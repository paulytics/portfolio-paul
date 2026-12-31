import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { projects, type ProjectItem } from "../../data/portfolio";
import { LineReveal, SplitReveal } from "./kinetic";
import { easeExpo } from "./intro";

function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

const filters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Automation" },
  { id: "bi", label: "BI & Analytics" },
  { id: "sql", label: "SQL & Telemetry" },
  { id: "product", label: "Products" },
] as const;

/* ── Flagship: sticky stacking card ──────────────────────────────────── */

function FlagshipCard({
  p,
  i,
  total,
  progress,
  stack,
}: {
  p: ProjectItem;
  i: number;
  total: number;
  progress: MotionValue<number>;
  stack: boolean;
}) {
  const targetScale = 1 - (total - 1 - i) * 0.045;
  const scale = useTransform(progress, [i / total, 1], [1, stack ? targetScale : 1]);
  const dim = useTransform(progress, [i / total, 1], [0, stack && i < total - 1 ? 0.55 : 0]);
  const primary = p.links?.find((l) => l.primary) ?? p.links?.[0];

  return (
    <div className={stack ? "sticky top-0 flex h-screen items-center" : ""}>
      <motion.article
        style={{ scale, top: stack ? `${i * 26}px` : 0 }}
        className="relative w-full origin-top overflow-hidden rounded-[1.75rem] border border-paper/10 bg-surface text-paper shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)] lg:rounded-[2.25rem]"
      >
        <motion.div
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 z-20 bg-ink"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* image */}
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            data-cursor-label="Open"
            className="group/img relative block overflow-hidden p-3 sm:p-4 lg:col-span-7 lg:p-5"
          >
            <div className="overflow-hidden rounded-[1.25rem] border border-paper/10 bg-ink">
              <div className="flex items-center justify-between border-b border-paper/10 px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-paper/20" />
                  <span className="size-2 rounded-full bg-paper/20" />
                  <span className="size-2 rounded-full bg-paper/20" />
                </div>
                <div className="flex max-w-[60%] items-center gap-1.5 truncate rounded-md bg-paper/5 px-3 py-1 font-mono text-[10px] text-paper/50">
                  <Lock className="size-2.5 shrink-0 text-signal" />
                  <span className="truncate">{p.domainUrl ?? "paulytics.io"}</span>
                </div>
                <ArrowUpRight className="size-3.5 text-paper/40 transition-all duration-300 group-hover/img:-translate-y-0.5 group-hover/img:translate-x-0.5 group-hover/img:text-signal" />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.06]"
                />
              </div>
            </div>
          </a>

          {/* content */}
          <div className="flex flex-col justify-between gap-8 p-6 pt-3 sm:p-8 lg:col-span-5 lg:p-10 lg:pl-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-[clamp(3.5rem,6vw,6rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-paper/10">
                  {p.no}
                </span>
                <span className="mt-1 rounded-full border border-signal/40 bg-signal/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-signal">
                  {p.badge}
                </span>
              </div>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/45">
                {p.sector} · {p.org}
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,2.4vw,2.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-paper/60 lg:text-[15px]">{p.intro}</p>

              {p.metrics.length > 2 ? (
                <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-paper/10 bg-paper/10">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="bg-surface p-3">
                      <p className="font-display text-xl font-semibold tracking-[-0.03em] text-signal">
                        {m.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.15em] text-paper/45">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-6 space-y-2 border-t border-paper/10 pt-5 text-sm text-paper/70">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-signal" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      t === p.lead ? "bg-paper text-ink" : "border border-paper/15 text-paper/60"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {primary && (
                  <a
                    href={primary.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-signal px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-ink"
                  >
                    <span className="absolute inset-0 translate-y-full bg-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-y-0" />
                    <span className="relative">{primary.label}</span>
                    <ArrowUpRight className="relative size-3.5 transition-transform duration-300 group-hover/btn:rotate-45" />
                  </a>
                )}
                {p.links
                  ?.filter((l) => l !== primary)
                  .map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-paper/80 transition-colors hover:border-paper hover:text-paper"
                    >
                      {l.label}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function FlagshipStack({ items }: { items: ProjectItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const stack = useMedia("(min-width: 1024px) and (min-height: 720px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className={`relative flex flex-col ${stack ? "" : "gap-6"}`}>
      {items.map((p, i) => (
        <FlagshipCard
          key={p.no}
          p={p}
          i={i}
          total={items.length}
          progress={scrollYProgress}
          stack={stack}
        />
      ))}
    </div>
  );
}

/* ── Explorations: bento grid of image-led cards ─────────────────────── */

const codeArt: Record<string, { file: string; lang: "sql" | "py"; code: string }> = {
  "07": {
    file: "covid_exploration.sql",
    lang: "sql",
    code: `WITH pop_vs_vac AS (
  SELECT d.location, d.date, d.population,
    SUM(v.new_vaccinations) OVER (
      PARTITION BY d.location ORDER BY d.date
    ) AS rolling_vaccinated
  FROM covid_deaths d
  JOIN covid_vax v USING (location, date)
)
SELECT *, rolling_vaccinated / population * 100
  AS pct_vaccinated
FROM pop_vs_vac;`,
  },
  "08": {
    file: "health_metrics.py",
    lang: "py",
    code: `import pandas as pd

def classify(bmi: float) -> str:
    if bmi < 18.5: return "underweight"
    if bmi < 25:   return "healthy"
    return "at risk"

df["bmi"] = df.weight / (df.height / 100) ** 2
df["risk"] = df.bmi.apply(classify)
df.groupby("risk").size().plot.bar()`,
  },
};

const KEYWORDS = new Set([
  "WITH",
  "AS",
  "SELECT",
  "SUM",
  "OVER",
  "PARTITION",
  "BY",
  "ORDER",
  "FROM",
  "JOIN",
  "USING",
  "import",
  "def",
  "if",
  "return",
  "as",
]);

function highlight(line: string) {
  return line.split(/(\s+|[(),.:*/<>=[\]]|"[^"]*")/).map((tok, i) => {
    if (!tok) return null;
    if (KEYWORDS.has(tok))
      return (
        <span key={i} className="text-signal">
          {tok}
        </span>
      );
    if (/^"/.test(tok))
      return (
        <span key={i} className="text-[#b5c99a]">
          {tok}
        </span>
      );
    if (/^\d/.test(tok))
      return (
        <span key={i} className="text-[#e9c46a]">
          {tok}
        </span>
      );
    return <span key={i}>{tok}</span>;
  });
}

function CodeVisual({ no }: { no: string }) {
  const art = codeArt[no];
  if (!art) return null;
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_80%_0%,color-mix(in_oklch,var(--signal)_22%,transparent),transparent_55%)] p-5 sm:p-7">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(246,242,234,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(246,242,234,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="theme-lock relative h-full overflow-hidden rounded-xl border border-paper/10 bg-ink/80 shadow-2xl backdrop-blur transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-1 group-hover:scale-[1.03]">
        <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-2.5">
          <span className="size-2 rounded-full bg-paper/20" />
          <span className="size-2 rounded-full bg-paper/20" />
          <span className="size-2 rounded-full bg-paper/20" />
          <span className="ml-3 font-mono text-[10px] text-paper/45">{art.file}</span>
        </div>
        <pre className="overflow-hidden p-4 font-mono text-[11px] leading-[1.7] text-paper/75 sm:text-xs">
          {art.code.split("\n").map((line, i) => (
            <div key={i} className="flex">
              <span className="mr-4 w-4 shrink-0 select-none text-right text-paper/20">
                {i + 1}
              </span>
              <span className="whitespace-pre">{highlight(line)}</span>
            </div>
          ))}
          <span className="ml-8 inline-block h-3.5 w-1.5 animate-pulse bg-signal align-middle" />
        </pre>
      </div>
    </div>
  );
}

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

function ExploreCard({ p, i }: { p: ProjectItem; i: number }) {
  const href = p.links?.find((l) => l.primary)?.url ?? p.link;
  const Wrapper = href ? "a" : "div";
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: easeExpo, delay: (i % 2) * 0.08 }}
      className={`col-span-12 ${spans[i % spans.length]}`}
    >
      <Wrapper
        {...(href
          ? { href, target: "_blank", rel: "noopener noreferrer", "data-cursor": "view" }
          : {})}
        onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-paper/10 bg-surface transition-colors duration-500 hover:border-paper/25"
      >
        {/* pointer spotlight */}
        <span className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(500px_circle_at_var(--mx)_var(--my),color-mix(in_oklch,var(--signal)_12%,transparent),transparent_45%)]" />

        <div className="relative h-[240px] overflow-hidden sm:h-[300px] lg:h-[340px]">
          {p.image ? (
            <>
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
            </>
          ) : (
            <CodeVisual no={p.no} />
          )}
          <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3">
            <span className="rounded-full border border-paper/15 bg-ink/90 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-paper backdrop-blur">
              {p.no}
            </span>
            <span className="rounded-full bg-ink/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-signal backdrop-blur">
              {p.badge}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/45">
              {p.sector}
            </p>
            <h4 className="mt-3 text-balance font-display text-[clamp(1.5rem,2.3vw,2.2rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              {p.title}
            </h4>
            <p className="mt-3 line-clamp-3 max-w-[60ch] text-sm leading-relaxed text-paper/55">
              {p.intro}
            </p>
          </div>
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {p.tags.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                    t === p.lead ? "bg-paper text-ink" : "border border-paper/15 text-paper/55"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
            {href && (
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-paper text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-signal">
                <ArrowUpRight className="size-5" />
              </span>
            )}
          </div>
        </div>
      </Wrapper>
    </motion.div>
  );
}

function ExploreGrid({ items }: { items: ProjectItem[] }) {
  return (
    <div className="grid grid-cols-12 gap-4 lg:gap-5">
      {items.map((p, i) => (
        <ExploreCard key={p.no} p={p} i={i} />
      ))}
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────────── */

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const flagship = visible.filter((p) => p.isFlagship && p.image);
  const rest = visible.filter((p) => !flagship.includes(p));

  return (
    <section id="work" className="theme-invert relative bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-28 sm:px-8 lg:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div>
            <LineReveal>
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
                (02) Featured systems &amp; analytics
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(3.5rem,12vw,12rem)] font-semibold leading-[0.82] tracking-[-0.065em]">
              <SplitReveal text="Selected" />
              <span className="ml-[0.15em] align-top font-serif text-[0.32em] font-normal italic tracking-normal text-signal">
                ({String(projects.length).padStart(2, "0")})
              </span>
              <br />
              <span className="font-serif font-normal italic tracking-[-0.03em]">
                <SplitReveal text="work." delay={0.2} />
              </span>
            </h2>
          </div>
          <div className="max-w-sm">
            <LineReveal>
              <p className="text-pretty leading-relaxed text-paper/60">
                Production-grade AI workflows, executive BI economics, and user-journey telemetry
                engines, built for measurable business impact.
              </p>
            </LineReveal>
            <LayoutGroup id="filters">
              <div className="mt-6 flex flex-wrap gap-1.5">
                {filters.map((f) => {
                  const count =
                    f.id === "all"
                      ? projects.length
                      : projects.filter((p) => p.category === f.id).length;
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id)}
                      className={`relative rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-300 ${
                        active ? "text-ink" : "text-paper/60 hover:text-paper"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="filter-pill"
                          className="absolute inset-0 rounded-full bg-paper"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {!active && (
                        <span className="absolute inset-0 rounded-full border border-paper/15" />
                      )}
                      <span className="relative">
                        {f.label} <sup className="text-[8px]">{count}</sup>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: easeExpo }}
          >
            {flagship.length > 0 && (
              <div className="mt-16 lg:mt-10">
                <FlagshipStack items={flagship} />
              </div>
            )}

            {rest.length > 0 && (
              <div className="mt-24 lg:mt-32">
                <div className="mb-10 grid grid-cols-12 items-end gap-6 border-t border-paper/15 pt-10">
                  <h3 className="col-span-12 font-display text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.88] tracking-[-0.055em] lg:col-span-8">
                    <SplitReveal text="More explorations" />
                    <br />
                    <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                      <SplitReveal text="& live products." delay={0.1} />
                    </span>
                  </h3>
                  <div className="col-span-12 flex items-end justify-between gap-6 lg:col-span-4 lg:flex-col lg:items-end">
                    <span className="font-display text-[clamp(3rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.06em] text-paper/15">
                      {String(rest.length).padStart(2, "0")}
                    </span>
                    <p className="max-w-[34ch] text-sm leading-relaxed text-paper/50 lg:text-right">
                      Dashboards, SQL & Python deep-dives, and AI products shipped end-to-end.
                    </p>
                  </div>
                </div>
                <ExploreGrid items={rest} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
