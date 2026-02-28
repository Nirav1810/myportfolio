"use client";

import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
  type MutableRefObject,
} from "react";
import { useLenis } from "lenis/react";

interface ScrollData {
  velocity: number;
  progress: number;
  scroll: number;
  direction: number;
}

const ScrollVelocityContext = createContext<MutableRefObject<ScrollData> | null>(
  null
);

export function ScrollVelocityProvider({ children }: { children: ReactNode }) {
  const scrollRef = useRef<ScrollData>({
    velocity: 0,
    progress: 0,
    scroll: 0,
    direction: 0,
  });

  useLenis(({ velocity, progress, scroll, direction }) => {
    scrollRef.current.velocity = velocity;
    scrollRef.current.progress = progress;
    scrollRef.current.scroll = scroll;
    scrollRef.current.direction = direction;
  });

  return (
    <ScrollVelocityContext.Provider value={scrollRef}>
      {children}
    </ScrollVelocityContext.Provider>
  );
}

export function useScrollVelocity() {
  const ctx = useContext(ScrollVelocityContext);
  if (!ctx)
    throw new Error(
      "useScrollVelocity must be used within ScrollVelocityProvider"
    );
  return ctx;
}
