"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useScrollVelocity } from "../providers/ScrollVelocityContext";
import liquidVertexShader from "./shaders/liquid.vert";
import liquidFragmentShader from "./shaders/liquid.frag";

export default function WebGLBackground() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const scrollRef = useScrollVelocity();
  const lerpedVelocity = useRef(0);
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  // Track mouse via window event (no React state)
  useMemo(() => {
    if (typeof window === "undefined") return;
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.set(
        e.clientX / window.innerWidth,
        1.0 - e.clientY / window.innerHeight
      );
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((_, delta) => {
    if (!materialRef.current) return;

    const targetVelocity = scrollRef.current.velocity;
    lerpedVelocity.current = THREE.MathUtils.lerp(
      lerpedVelocity.current,
      targetVelocity,
      0.08
    );

    materialRef.current.uniforms.uTime.value += delta;
    materialRef.current.uniforms.uVelocity.value = lerpedVelocity.current;
    materialRef.current.uniforms.uResolution.value.set(
      size.width,
      size.height
    );
    materialRef.current.uniforms.uMouse.value.lerp(mouseRef.current, 0.05);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={liquidVertexShader}
        fragmentShader={liquidFragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
