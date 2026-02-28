"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const QUOTE_TEXT =
  "I build systems that are trustless by design and seamless by experience.";

export default function QuoteScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);

  useGSAP(
    () => {
      if (!sectionRef.current || wordsRef.current.length === 0) return;

      // Each word fades + lifts in on scrub
      gsap.from(wordsRef.current, {
        opacity: 0.15,
        y: 20,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 40%",
          scrub: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  const words = QUOTE_TEXT.split(" ");

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center"
      style={{ padding: "12rem clamp(1.5rem, 6vw, 10rem)", minHeight: "80vh" }}
    >
      <blockquote
        className="max-w-4xl text-center"
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(1.5rem, 4vw, 3.5rem)",
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
        }}
      >
        &ldquo;
        {words.map((word, i) => (
          <span
            key={i}
            ref={(el) => {
              if (el) wordsRef.current[i] = el;
            }}
            className="inline-block"
            style={{ marginRight: "0.3em" }}
          >
            {word}
          </span>
        ))}
        &rdquo;
      </blockquote>
    </section>
  );
}
