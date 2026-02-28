"use client";

import dynamic from "next/dynamic";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

const WebGLBackground = dynamic(() => import("./WebGLBackground"), {
  ssr: false,
});

export default function CanvasWrapper() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        gl={{
          antialias: false,
          alpha: false,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 1] }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={null}>
          <WebGLBackground />
        </Suspense>
      </Canvas>
    </div>
  );
}
