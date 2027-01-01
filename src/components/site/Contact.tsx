import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Magnetic, RollText, SplitReveal } from "./kinetic";
import { scrollToTarget } from "./SmoothScroll";

const EMAIL = "femiadejobipaulolorunjedalo@gmail.com";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/paul-femi-adejobi" },
  { label: "WhatsApp", href: "https://wa.me/2349017748447" },
  { label: "GitHub", href: "https://github.com/paulytics" },
  { label: "Tableau", href: "https://public.tableau.com/app/profile/paul.femi.adejobi" },
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
  const circle = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="theme-invert relative overflow-hidden bg-ink text-paper"
    >
      <motion.div
        style={{ y }}
        className="mx-auto flex min-h-[100svh] max-w-[1600px] flex-col px-5 pt-28 sm:px-8"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
          (09) Contact
        </p>

        <div className="relative mt-10 flex-1">
          <h2 className="font-display text-[clamp(3.4rem,11vw,11.5rem)] font-semibold leading-[0.84] tracking-[-0.065em]">
            <SplitReveal text="Let's turn data" />
            <br />
            <span className="font-serif font-normal italic tracking-[-0.03em] text-signal">
              <SplitReveal text="into decisions." delay={0.15} />
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-12 items-end gap-8 lg:-mt-6">
            <p className="col-span-12 max-w-[44ch] text-pretty text-lg leading-relaxed text-paper/60 lg:col-span-5">
              Have a business problem, data challenge, AI opportunity or technology idea? Let&apos;s
              talk.
            </p>
            <div className="col-span-12 flex justify-start lg:col-span-7 lg:justify-end">
              <Magnetic strength={0.3}>
                <motion.a
                  href={`mailto:${EMAIL}`}
                  style={{ scale: circle }}
                  className="theme-lock group relative flex size-[min(56vw,240px)] items-center justify-center overflow-hidden rounded-full bg-signal text-ink"
                >
                  <span className="absolute inset-0 scale-0 rounded-full bg-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100" />
                  <span className="relative flex flex-col items-center gap-2 font-display text-2xl font-semibold tracking-[-0.03em]">
                    <ArrowUpRight
                      className="size-9 transition-transform duration-500 group-hover:rotate-45"
                      strokeWidth={1.5}
                    />
                    Get in touch
                  </span>
                </motion.a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-8 border-t border-paper/15 py-10">
          <div className="col-span-12 lg:col-span-6">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/40">
              Email
            </p>
            <button
              onClick={copy}
              className="group flex max-w-full items-center gap-3 text-left font-display text-[clamp(1rem,2.2vw,1.9rem)] font-medium tracking-[-0.03em]"
            >
              <span className="truncate bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                {EMAIL}
              </span>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-paper/20 transition-colors group-hover:border-signal group-hover:text-signal">
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </span>
            </button>
            <p className="mt-2 h-4 font-mono text-[10px] uppercase tracking-[0.2em] text-signal">
              {copied ? "Copied to clipboard" : ""}
            </p>
          </div>
          <div className="col-span-6 lg:col-span-3">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/40">
              Socials
            </p>
            <ul className="space-y-1.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg">
                    <RollText>{s.label}</RollText>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 lg:col-span-3">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/40">
              Based in
            </p>
            <p className="text-lg">Lagos, Nigeria</p>
            <p className="mt-1.5 text-lg text-paper/50">Remote · Worldwide</p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-signal">
              <span className="size-1.5 rounded-full bg-signal pulse-dot" /> Available for projects
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-paper/15 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/40">
          <span>© {new Date().getFullYear()} Paul Femi-Adejobi</span>
          <span className="hidden sm:block">Lagos, NG · Working worldwide</span>
          <button onClick={() => scrollToTarget(0)} className="hover:text-signal">
            <RollText>Back to top ↑</RollText>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
