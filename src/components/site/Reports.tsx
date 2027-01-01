import { useRef } from "react";
import type React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { reports } from "../../data/portfolio";
import { LineReveal, SplitReveal } from "./kinetic";
import { easeExpo } from "./intro";

/* ── Generative cover art, one motif per report ──────────────────────── */

const SIGNAL = "var(--signal)";

/** Media: an engagement waveform around a play button. */
function WaveArt({ ink }: { ink: string }) {
  const bars = Array.from({ length: 28 }, (_, i) => {
    const h = Math.round(14 + Math.abs(Math.sin(i * 0.9) * 46 + Math.cos(i * 0.37) * 26));
    return { x: Math.round((8 + i * 6.6) * 10) / 10, h };
  });
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={80 - b.h / 2}
          width="3.2"
          height={b.h}
          rx="1.6"
          fill={ink}
          className="transition-transform duration-500 group-hover:scale-y-125"
          style={{
            transitionDelay: `${i * 10}ms`,
            transformBox: "fill-box",
            transformOrigin: "center",
          }}
        />
      ))}
      <circle cx="100" cy="80" r="26" fill={ink} />
      <path d="M93 68 L113 80 L93 92 Z" fill={SIGNAL} />
    </svg>
  );
}

/** HR: a grid of people where a share drift away. */
function PeopleArt({ ink }: { ink: string }) {
  const dots = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 12; c++) {
      const leaving = (r * 7 + c * 3) % 9 === 0 || (r + c * 5) % 13 === 0;
      dots.push({ x: 18 + c * 15, y: 22 + r * 16, leaving, k: r * 12 + c });
    }
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {dots.map((d) => (
        <circle
          key={d.k}
          cx={d.x}
          cy={d.y}
          r={d.leaving ? 4 : 3}
          fill={d.leaving ? SIGNAL : ink}
          opacity={d.leaving ? 1 : 0.8}
          className={d.leaving ? "transition-transform duration-500 group-hover:translate-x-3" : ""}
        />
      ))}
    </svg>
  );
}

/** Governance: a neural network held inside a frame. */
function NetworkArt({ ink }: { ink: string }) {
  const layers = [3, 5, 5, 2];
  const nodes = layers.flatMap((n, li) =>
    Array.from({ length: n }, (_, ni) => ({
      x: 30 + li * 47,
      y: 80 + (ni - (n - 1) / 2) * 26,
      li,
    })),
  );
  const edges = nodes.flatMap((a) => nodes.filter((b) => b.li === a.li + 1).map((b) => ({ a, b })));
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      <rect
        x="10"
        y="10"
        width="180"
        height="140"
        rx="10"
        fill="none"
        stroke={SIGNAL}
        strokeDasharray="4 4"
      />
      {edges.map(({ a, b }, i) => (
        <line
          key={i}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke={ink}
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r="5"
          fill={n.li === 3 ? SIGNAL : ink}
          className="transition-transform duration-500 group-hover:scale-125"
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            transitionDelay: `${i * 20}ms`,
          }}
        />
      ))}
    </svg>
  );
}

/** Privacy: concentric rings locking around a padlock. */
function ShieldArt({ ink }: { ink: string }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {[62, 50, 38, 26].map((r, i) => (
        <circle
          key={r}
          cx="100"
          cy="80"
          r={r}
          fill="none"
          stroke={i === 1 ? SIGNAL : ink}
          strokeWidth={i === 1 ? 2.5 : 1}
          strokeDasharray={`${r * 1.6} ${r * 0.5}`}
          className="transition-transform duration-700 ease-out group-hover:rotate-180"
          style={{ transformOrigin: "100px 80px", transitionDelay: `${i * 50}ms` }}
        />
      ))}
      <rect x="88" y="76" width="24" height="20" rx="3" fill={ink} />
      <path d="M93 76 v-6 a7 7 0 0 1 14 0 v6" fill="none" stroke={ink} strokeWidth="3" />
      <circle cx="100" cy="86" r="2.5" fill={SIGNAL} />
    </svg>
  );
}

/** Value abyss: rising value bars that drop into a gap. */
function AbyssArt({ ink }: { ink: string }) {
  const vals = [30, 44, 58, 70, 0, 0, 20, 26];
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {vals.map((v, i) =>
        v ? (
          <rect
            key={i}
            x={14 + i * 22}
            y={130 - v}
            width="15"
            height={v}
            fill={i < 4 ? ink : SIGNAL}
            className="transition-transform duration-500 group-hover:scale-y-110"
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
          />
        ) : null,
      )}
      <path
        d="M100 130 Q 122 175 144 130"
        fill="none"
        stroke={SIGNAL}
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <line x1="6" y1="130" x2="194" y2="130" stroke={ink} strokeWidth="1" />
      <path d="M20 108 L 58 80 L 80 66 L 104 52" fill="none" stroke={SIGNAL} strokeWidth="1.5" />
    </svg>
  );
}

/** Streaming: a radial equaliser spinning like a record, over contour lines. */
function WrappedArt({ ink }: { ink: string }) {
  const n = 44;
  const bars = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const len = Math.round(8 + Math.abs(Math.sin(i * 1.7) * 14 + Math.cos(i * 0.6) * 8));
    const r0 = 34;
    const r = (v: number) => Math.round(v * 10) / 10;
    return {
      x1: r(100 + Math.cos(a) * r0),
      y1: r(80 + Math.sin(a) * r0),
      x2: r(100 + Math.cos(a) * (r0 + len)),
      y2: r(80 + Math.sin(a) * (r0 + len)),
      hot: i % 7 === 0,
    };
  });
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      {[0, 1, 2, 3, 4].map((k) => (
        <path
          key={k}
          d={`M-10 ${118 + k * 12} C 40 ${92 + k * 10}, 90 ${150 + k * 6}, 210 ${96 + k * 12}`}
          fill="none"
          stroke={ink}
          strokeOpacity="0.14"
          strokeWidth="0.6"
        />
      ))}
      <g
        className="transition-transform duration-1000 ease-out group-hover:rotate-90"
        style={{ transformOrigin: "100px 80px" }}
      >
        {bars.map((b, i) => (
          <line
            key={i}
            x1={b.x1}
            y1={b.y1}
            x2={b.x2}
            y2={b.y2}
            stroke={b.hot ? "#ef7a63" : ink}
            strokeOpacity={b.hot ? 1 : 0.85}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}
      </g>
      {[28, 22, 16].map((r) => (
        <circle
          key={r}
          cx="100"
          cy="80"
          r={r}
          fill="none"
          stroke={ink}
          strokeOpacity="0.25"
          strokeWidth="0.6"
        />
      ))}
      <circle cx="100" cy="80" r="11" fill="#1fd16a" />
      <circle cx="100" cy="80" r="2" fill="#0d0d10" />
    </svg>
  );
}

const covers: {
  bg: string;
  text: string;
  ink: string;
  Art: (p: { ink: string }) => React.JSX.Element;
  image?: string;
}[] = [
  {
    bg: "bg-[#0d0d10]",
    text: "text-paper",
    ink: "#f6f2ea",
    Art: WrappedArt,
    image:
      "radial-gradient(60% 45% at 0% 70%, rgba(31,209,106,0.45), transparent 70%), radial-gradient(70% 50% at 100% 85%, rgba(239,122,99,0.55), transparent 70%), radial-gradient(50% 30% at 45% 105%, rgba(190,230,240,0.35), transparent 70%)",
  },
  { bg: "bg-signal", text: "text-ink", ink: "#14120f", Art: WaveArt },
  { bg: "bg-paper", text: "text-ink", ink: "#14120f", Art: PeopleArt },
  { bg: "bg-[#24221e]", text: "text-paper", ink: "#f6f2ea", Art: NetworkArt },
  { bg: "bg-[#0f2a26]", text: "text-paper", ink: "#f6f2ea", Art: ShieldArt },
  { bg: "bg-[#e9e1d2]", text: "text-ink", ink: "#14120f", Art: AbyssArt },
];

/* ── A cover that tilts toward the pointer with a moving glare ───────── */

function Cover({ r, i }: { r: (typeof reports)[number]; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rx = useSpring(0, { stiffness: 220, damping: 18 });
  const ry = useSpring(0, { stiffness: 220, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.4), transparent 55%)`;
  const c = covers[i % covers.length]!;

  return (
    <motion.li
      initial={{ opacity: 0, y: 60, rotate: i % 2 ? 3 : -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: easeExpo, delay: i * 0.05 }}
      className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto"
      style={{ perspective: 900 }}
    >
      <motion.a
        ref={ref}
        href={r.link}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="view"
        data-cursor-label="Read"
        onPointerMove={(e) => {
          if (!ref.current || e.pointerType !== "mouse") return;
          const b = ref.current.getBoundingClientRect();
          const px = (e.clientX - b.left) / b.width;
          const py = (e.clientY - b.top) / b.height;
          ry.set((px - 0.5) * 16);
          rx.set((0.5 - py) * 16);
          gx.set(px * 100);
          gy.set(py * 100);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        style={{
          ...(c.image ? { backgroundImage: c.image } : {}),
          rotateX: rx,
          rotateY: ry,
          transformStyle: "preserve-3d",
        }}
        className={`theme-lock group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[1.25rem] p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] transition-shadow duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] ${c.bg} ${c.text}`}
      >
        {/* spine shading + glare */}
        <span className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/20 to-transparent" />
        <motion.span
          className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare }}
        />

        {/* masthead */}
        <div className="relative flex items-start justify-between border-b border-current/20 pb-3">
          <div>
            <p className="font-display text-lg font-bold leading-none tracking-[-0.04em]">
              {r.org}
              <span className="font-serif font-normal italic"> Research</span>
            </p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.25em] opacity-60">
              {r.sector}
            </p>
          </div>
          <span className="font-mono text-[10px] tracking-[0.15em]">No.{r.no}</span>
        </div>

        {/* art */}
        <div
          className="relative -mx-2 min-h-0 flex-1 py-3"
          style={{ transform: "translateZ(30px)" }}
        >
          <c.Art ink={c.ink} />
        </div>

        {/* title */}
        <div className="relative" style={{ transform: "translateZ(40px)" }}>
          <h3 className="text-balance font-display text-[clamp(1.35rem,1.9vw,1.85rem)] font-semibold xl:text-[clamp(1.2rem,1.55vw,1.75rem)] leading-[0.95] tracking-[-0.045em]">
            {r.title}
          </h3>
          <div className="mt-3 flex items-center justify-between border-t border-current/20 pt-3 font-mono text-[9px] uppercase tracking-[0.2em] xl:tracking-[0.14em]">
            <span className="min-w-0 truncate opacity-60">{r.lead}</span>
            <span className="flex shrink-0 items-center gap-1 pl-2">
              Read
              <ArrowUpRight className="size-3 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </div>
        </div>
      </motion.a>
      <p className="mt-4 line-clamp-3 pr-2 text-sm leading-relaxed text-paper/50">{r.intro}</p>
    </motion.li>
  );
}

export function Reports() {
  return (
    <section className="theme-invert relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pb-32 pt-8 sm:px-8">
        <div className="mb-14 grid grid-cols-12 items-end gap-6 border-t border-paper/15 pt-16">
          <div className="col-span-12 lg:col-span-8">
            <LineReveal>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
                (03) Reports &amp; publications
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(2.6rem,6.5vw,6.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
              <SplitReveal text="Research that" />
              <br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-signal">
                <SplitReveal text="shapes strategy." delay={0.1} />
              </span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
            <p className="max-w-sm text-pretty leading-relaxed text-paper/55">
              Industry intelligence reports, policy whitepapers and ecosystem research published
              with Dataleum.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/35 lg:hidden">
              Swipe →
            </p>
          </div>
        </div>

        <ul
          data-lenis-prevent-horizontal
          className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 sm:scroll-pl-8 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 xl:grid-cols-6 lg:overflow-visible lg:px-0"
        >
          {reports.map((r, i) => (
            <Cover key={r.no} r={r} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
