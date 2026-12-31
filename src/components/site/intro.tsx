import { createContext, useContext } from "react";

/** True once the preloader has started leaving, so hero animations can begin. */
export const IntroContext = createContext(false);

export const useIntroDone = () => useContext(IntroContext);

export const easeExpo = [0.16, 1, 0.3, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;
