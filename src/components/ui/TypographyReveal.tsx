"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

interface TypographyRevealProps {
  children: ReactNode;
  as?: keyof HTMLElementTagNameMap;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  scrub?: boolean;
  once?: boolean;
}

export default function TypographyReveal({
  children,
  as: Tag = "h2",
  className = "",
  stagger = 0.04,
  duration = 0.9,
  delay = 0,
  scrub = false,
  once = true,
}: TypographyRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const el = containerRef.current;
      const text = el.textContent || "";

      // Manual word splitting (no GSAP Club SplitText dependency)
      const words = text.split(/\s+/).filter(Boolean);
      el.innerHTML = "";

      const wordSpans: HTMLSpanElement[] = [];

      words.forEach((word, i) => {
        const wordWrapper = document.createElement("span");
        wordWrapper.style.display = "inline-block";
        wordWrapper.style.overflow = "hidden";
        wordWrapper.style.verticalAlign = "top";

        const inner = document.createElement("span");
        inner.style.display = "inline-block";
        inner.textContent = word;
        inner.className = "word-inner";

        wordWrapper.appendChild(inner);
        el.appendChild(wordWrapper);

        if (i < words.length - 1) {
          const space = document.createTextNode("\u00A0");
          el.appendChild(space);
        }

        wordSpans.push(inner);
      });

      const animProps: gsap.TweenVars = {
        y: "110%",
        rotateX: -15,
        opacity: 0,
        duration,
        stagger,
        delay,
        ease: "power3.out",
      };

      if (scrub) {
        gsap.from(wordSpans, {
          ...animProps,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 30%",
            scrub: 1,
          },
        });
      } else {
        gsap.from(wordSpans, {
          ...animProps,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: once
              ? "play none none none"
              : "play reverse play reverse",
          },
        });
      }
    },
    { scope: containerRef }
  );

  // We use a div wrapper and render Tag inside
  return (
    <div ref={containerRef} className={`clip-overflow ${className}`}>
      <Tag>{children}</Tag>
    </div>
  );
}
