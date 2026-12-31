import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BarChart3, Bot, Compass, Layers } from "lucide-react";

const caps = [
  {
    title: "Data & business intelligence",
    short: "Data & BI",
    desc: "Transforming raw data into reliable analysis, dashboards and decision-ready insights.",
    tools: ["Power BI", "SQL", "Python", "Excel", "Data Visualization"],
    Icon: BarChart3,
  },
  {
    title: "Strategy & research",
    short: "Strategy",
    desc: "Breaking down complex questions, researching markets and turning evidence into strategic recommendations.",
    tools: ["Business Analysis", "Market Research", "Financial Modelling", "Competitive Analysis"],
    Icon: Compass,
  },
  {
    title: "Product & delivery",
    short: "Product",
    desc: "Connecting business objectives with user needs and technical execution.",
    tools: [
      "AI-native Software Engineer",
      "Product Development",
      "Requirements",
      "PRDs",
      "User Research",
      "Roadmapping",
      "Agile",
    ],
    Icon: Layers,
  },
  {
    title: "AI & automation",
    short: "AI",
    desc: "Practical ways to use AI and automation to improve workflows, decision-making and productivity.",
    tools: ["Generative AI", "AI Agents", "AI Governance", "n8n", "Make", "Zapier"],
    Icon: Bot,
  },
];

function Card({ c, i }: { c: (typeof caps)[number]; i: number }) {
  return (
    <article className="group relative flex h-[min(68vh,560px)] w-[min(82vw,460px)] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/12 bg-[#ece6da] p-7 transition-colors duration-500 hover:bg-ink hover:text-paper lg:p-9">
      <span className="pointer-events-none absolute -bottom-10 -right-4 font-display text-[16rem] font-bold leading-none tracking-[-0.08em] text-ink/[0.05] transition-colors duration-500 group-hover:text-signal/15">
        0{i + 1}
      </span>
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] opacity-50">
          0{i + 1} / 04
        </span>
        <span className="flex size-14 items-center justify-center rounded-full border border-current/20 transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
          <c.Icon className="size-6" strokeWidth={1.5} />
        </span>
      </div>
      <div className="relative">
        <h3 className="font-display text-[clamp(2rem,3.2vw,3rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          {c.title}
        </h3>
        <p className="mt-5 max-w-[36ch] leading-relaxed opacity-70">{c.desc}</p>
        <div className="mt-7 flex flex-wrap gap-1.5">
          {c.tools.map((t) => (
            <span
              key={t}
              className="rounded-full border border-current/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider opacity-80"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Capabilities() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -distance]), {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={section}
      className="relative bg-paper text-ink"
      style={{ height: distance ? `calc(100vh + ${distance}px)` : "auto" }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-center gap-5 px-5 sm:px-8 lg:gap-8"
        >
          <div className="flex w-[min(88vw,620px)] shrink-0 flex-col justify-center pr-6 lg:pr-16">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-ink/50">
              (04) Capabilities
            </p>
            <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-semibold leading-[0.85] tracking-[-0.065em]">
              How I<br />
              create{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                value.
              </span>
            </h2>
            <p className="mt-8 max-w-[34ch] text-lg leading-relaxed text-ink/60">
              Four disciplines. One goal: better decisions.
            </p>
            <p className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink/40">
              Keep scrolling
              <motion.span
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </p>
          </div>
          {caps.map((c, i) => (
            <Card key={c.title} c={c} i={i} />
          ))}
          <div className="w-[8vw] shrink-0" />
        </motion.div>

        <div className="absolute inset-x-5 bottom-8 flex items-center gap-4 sm:inset-x-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40">
            Data
          </span>
          <div className="h-px flex-1 bg-ink/15">
            <motion.div className="h-full origin-left bg-signal" style={{ scaleX: bar }} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/40">AI</span>
        </div>
      </div>
    </section>
  );
}
