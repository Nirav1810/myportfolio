"use client";

import { ReactLenis, useLenis as useLenisHook } from "lenis/react";
import { type ReactNode } from "react";

export function LenisProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        orientation: "vertical",
      }}
    >
      {children}
    </ReactLenis>
  );
}

export { useLenisHook as useLenis };
