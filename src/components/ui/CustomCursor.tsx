"use client";

import { useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  const lerp = useCallback((a: number, b: number, n: number) => {
    return a + (b - a) * n;
  }, []);

  useEffect(() => {
    // Don't init on mobile / touch
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };

    const animate = () => {
      followerPos.current.x = lerp(
        followerPos.current.x,
        pos.current.x,
        0.12
      );
      followerPos.current.y = lerp(
        followerPos.current.y,
        pos.current.y,
        0.12
      );

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${followerPos.current.x - 20}px, ${followerPos.current.y - 20}px)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    // Hover scaling on interactive elements
    const handleMouseEnter = () => {
      if (followerRef.current) {
        gsap.to(followerRef.current, {
          scale: 2.5,
          duration: 0.3,
          ease: "power2.out",
        });
      }
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          scale: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleMouseLeave = () => {
      if (followerRef.current) {
        gsap.to(followerRef.current, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      }
      if (dotRef.current) {
        gsap.to(dotRef.current, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    // Attach hover listeners to interactive elements
    const interactives = document.querySelectorAll(
      'a, button, [data-cursor="pointer"]'
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    // Re-attach on DOM changes
    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll(
        'a, button, [data-cursor="pointer"]'
      );
      newInteractives.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      observer.disconnect();
    };
  }, [lerp]);

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#EDEDED",
          pointerEvents: "none",
          zIndex: 9998,
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      />
      <div
        ref={followerRef}
        className="custom-cursor"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1px solid rgba(237, 237, 237, 0.5)",
          pointerEvents: "none",
          zIndex: 9997,
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      />
    </>
  );
}
