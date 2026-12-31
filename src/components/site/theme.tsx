import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

export type Theme = "dark" | "light";

const STORAGE_KEY = "pfa-theme";

/** Runs in <head> before paint so a saved light theme never flashes dark. */
export const themeInitScript = `try{if(localStorage.getItem("${STORAGE_KEY}")==="light")document.documentElement.classList.add("light")}catch(e){}`;

interface ThemeValue {
  theme: Theme;
  /** Switch theme; pass the click event to grow the reveal from the pointer. */
  toggle: (origin?: { clientX: number; clientY: number }) => void;
}

const ThemeContext = createContext<ThemeValue>({ theme: "dark", toggle: () => {} });

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  // pick up what the head script applied
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  const toggle = useCallback<ThemeValue["toggle"]>(
    (origin) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const apply = () => {
        document.documentElement.classList.toggle("light", next === "light");
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          /* private mode: theme just won't persist */
        }
        flushSync(() => setTheme(next));
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduced) {
        apply();
        return;
      }

      const x = origin?.clientX ?? window.innerWidth - 40;
      const y = origin?.clientY ?? 40;
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const transition = document.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            {
              duration: 750,
              easing: "cubic-bezier(0.76, 0, 0.24, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [theme],
  );

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}
