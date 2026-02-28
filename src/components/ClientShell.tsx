"use client";

import dynamic from "next/dynamic";
import { type ReactNode, useState } from "react";
import { LenisProvider } from "./providers/LenisProvider";
import { GSAPProvider } from "./providers/GSAPProvider";
import { ScrollVelocityProvider } from "./providers/ScrollVelocityContext";
import { PreloaderProvider } from "./providers/PreloaderContext";
import Navigation from "./ui/Navigation";
import CustomCursor from "./ui/CustomCursor";
import Preloader from "./sections/Preloader";

// Dynamic import with SSR disabled — Three.js requires browser APIs
const CanvasWrapper = dynamic(() => import("./canvas/CanvasWrapper"), {
  ssr: false,
});

export default function ClientShell({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  return (
    <LenisProvider>
      <GSAPProvider>
        <ScrollVelocityProvider>
          <PreloaderProvider value={isReady}>
            <div style={{ position: "relative", minHeight: "100vh" }}>
              {/* Preloader — outside page-wrapper so z-index is in root stacking context */}
              {!isReady && <Preloader onComplete={() => setIsReady(true)} />}

              {/* WebGL background — fixed, behind everything */}
              <CanvasWrapper />

              {/* Nav layer — sits BEHIND the page so tilting reveals it */}
              <Navigation />

              {/* Content layer — higher z-index, tilts to reveal nav */}
              <div id="page-wrapper" style={{ position: "relative", zIndex: 10, transformOrigin: "100% 0%", backgroundColor: "var(--color-bg)", overflow: "hidden" }}>
                <main>
                  {children}
                </main>
              </div>

              {/* Cursor always on top */}
              <CustomCursor />
            </div>
          </PreloaderProvider>
        </ScrollVelocityProvider>
      </GSAPProvider>
    </LenisProvider>
  );
}
