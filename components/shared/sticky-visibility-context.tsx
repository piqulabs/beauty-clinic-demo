"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const StickyVisibilityContext = createContext(false);

export function StickyVisibilityProvider({ children }: { children: ReactNode }) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0.1 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <StickyVisibilityContext.Provider value={pastHero}>
      {children}
    </StickyVisibilityContext.Provider>
  );
}

export function usePastHero() {
  return useContext(StickyVisibilityContext);
}
