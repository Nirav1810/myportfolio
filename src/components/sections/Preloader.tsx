"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

const FULL_NAME = "Nirav Surati.";

export default function Preloader({ onComplete }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const nameTextRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);

  // Stable ref for onComplete — prevents useEffect from re-running
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const el = nameTextRef.current;
    const cursor = cursorRef.current;
    if (!el || !cursor) return;

    el.textContent = "";
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    // Start preloading the navigation image immediately
    const navImg = new window.Image();
    navImg.src = "/navigation.jpg";
    const navImgReady = navImg.decode().catch(() => {});

    // Phase 1: Type out name character by character
    let i = 0;
    const typeNext = () => {
      if (i < FULL_NAME.length) {
        el.textContent = FULL_NAME.slice(0, i + 1);
        i++;
        timeouts.push(setTimeout(typeNext, 70 + Math.random() * 40));
      } else {
        // Phase 2: Hold for a moment, then exit (only after nav image is ready)
        timeouts.push(
          setTimeout(() => {
            navImgReady.then(() => exitAnimation());
          }, 800)
        );
      }
    };

    const exitAnimation = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (overlayRef.current) {
            overlayRef.current.style.display = "none";
          }
          onCompleteRef.current();
        },
      });

      // Fade out name + cursor
      tl.to([el, cursor], {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: "power3.in",
      });

      // Curtain split
      tl.to(topCurtainRef.current, {
        y: "-100%",
        duration: 0.8,
        ease: "power4.inOut",
      }, "-=0.1");

      tl.to(bottomCurtainRef.current, {
        y: "100%",
        duration: 0.8,
        ease: "power4.inOut",
      }, "<");
    };

    // Start typing after a short delay
    timeouts.push(setTimeout(typeNext, 400));

    return () => {
      timeouts.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999]"
      style={{ pointerEvents: "auto" }}
    >
      {/* Top curtain */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 w-full h-1/2"
        style={{ backgroundColor: "#0A0A0A", willChange: "transform" }}
      />
      {/* Bottom curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 w-full h-1/2"
        style={{ backgroundColor: "#0A0A0A", willChange: "transform" }}
      />

      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div
          className="flex items-center"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 4rem)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-text)",
          }}
        >
          <span ref={nameTextRef} />
          <span
            ref={cursorRef}
            className="inline-block w-[3px] ml-[2px]"
            style={{
              height: "1.1em",
              backgroundColor: "var(--color-text)",
              animation: "blink 1s step-end infinite",
            }}
          />
        </div>
      </div>

    </div>
  );
}
