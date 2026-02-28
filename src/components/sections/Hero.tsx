"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import MagneticButton from "../ui/MagneticButton";
import { usePreloaderReady } from "../providers/PreloaderContext";

const TYPED_WORDS = [
  "Full-Stack Developer.",
  "Blockchain Engineer.",
  "CS Student.",
];

export default function Hero() {
  const isReady = usePreloaderReady();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const wordIndex = useRef(0);
  const hasAnimated = useRef(false);

  // Entrance animations triggered when preloader completes
  useEffect(() => {
    if (!isReady || hasAnimated.current || !sectionRef.current) return;
    hasAnimated.current = true;

    const tl = gsap.timeline({ delay: 0.3 });

    // Headline words reveal
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll(".hero-word");
      tl.to(words, {
        y: 0,
        rotateX: 0,
        opacity: 1,
        stagger: 0.06,
        duration: 1,
        ease: "power3.out",
      });
    }

    // Subtitle
    if (subtitleRef.current) {
      tl.to(
        subtitleRef.current.parentElement!,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5"
      );
    }

    // Description
    if (descRef.current) {
      tl.to(
        descRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5"
      );
    }

    // CTA
    if (ctaRef.current) {
      tl.to(
        ctaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5"
      );
    }

    // Scroll indicator
    if (scrollIndicatorRef.current) {
      tl.to(
        scrollIndicatorRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.3"
      );

      // Continuous bounce
      gsap.to(scrollIndicatorRef.current, {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.2,
        ease: "power1.inOut",
        delay: 3,
      });
    }

    return () => {
      tl.kill();
    };
  }, [isReady]);

  // Typed subtitle effect
  useEffect(() => {
    if (!isReady || !subtitleRef.current) return;

    const el = subtitleRef.current;
    let charTimeout: ReturnType<typeof setTimeout>;
    let wordTimeout: ReturnType<typeof setTimeout>;

    const typeWord = (word: string, onDone: () => void) => {
      let i = 0;
      el.textContent = "";
      const type = () => {
        if (i < word.length) {
          el.textContent += word[i];
          i++;
          charTimeout = setTimeout(type, 60);
        } else {
          wordTimeout = setTimeout(onDone, 2000);
        }
      };
      type();
    };

    const deleteWord = (onDone: () => void) => {
      const text = el.textContent || "";
      let i = text.length;
      const del = () => {
        if (i > 0) {
          el.textContent = text.slice(0, i - 1);
          i--;
          charTimeout = setTimeout(del, 30);
        } else {
          wordTimeout = setTimeout(onDone, 400);
        }
      };
      del();
    };

    const cycle = () => {
      const word = TYPED_WORDS[wordIndex.current % TYPED_WORDS.length];
      typeWord(word, () => {
        deleteWord(() => {
          wordIndex.current++;
          cycle();
        });
      });
    };

    // Start after entrance animation
    const startTimeout = setTimeout(cycle, 1800);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(charTimeout);
      clearTimeout(wordTimeout);
    };
  }, [isReady]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center"
      style={{ padding: "0 clamp(1.5rem, 6vw, 10rem)" }}
    >
      <div className="max-w-5xl">
        {/* Small label */}
        <div
          className="mb-6"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--color-text-muted)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          portfolio — 2026
        </div>

        {/* Main headline */}
        <h1
          ref={headlineRef}
          style={{
            fontSize: "clamp(2.2rem, 7vw, 7rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          <span className="clip-overflow inline-block">
            <span className="hero-word inline-block" style={{ transform: "translateY(110%) rotateX(-15deg)", opacity: 0 }}>Hey,&nbsp;</span>
          </span>
          <span className="clip-overflow inline-block">
            <span className="hero-word inline-block" style={{ transform: "translateY(110%) rotateX(-15deg)", opacity: 0 }}>I&apos;m</span>
          </span>
          <br />
          <span className="clip-overflow inline-block">
            <span
              className="hero-word inline-block"
              style={{ color: "var(--color-accent)", transform: "translateY(110%) rotateX(-15deg)", opacity: 0 }}
            >
              Nirav&nbsp;
            </span>
          </span>
          <span className="clip-overflow inline-block">
            <span
              className="hero-word inline-block"
              style={{ color: "var(--color-accent)", transform: "translateY(110%) rotateX(-15deg)", opacity: 0 }}
            >
              Surati.
            </span>
          </span>
        </h1>

        {/* Typed subtitle */}
        <div
          className="mt-6 flex items-center"
          style={{
            minHeight: "2.5rem",
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
            fontWeight: 500,
            color: "var(--color-text-muted)",
            opacity: 0,
            transform: "translateY(20px)",
          }}
        >
          <span ref={subtitleRef} />
          <span
            className="inline-block w-[2px] ml-[2px]"
            style={{
              height: "1.15em",
              backgroundColor: "var(--color-accent)",
              animation: "blink 1s step-end infinite",
              flexShrink: 0,
            }}
          />
        </div>

        {/* Description */}
        <p
          ref={descRef}
          className="mt-8 max-w-xl"
          style={{
            fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
            lineHeight: 1.7,
            color: "var(--color-text-muted)",
            opacity: 0,
            transform: "translateY(20px)",
          }}
        >
          Building full-stack applications and blockchain solutions.
          <br />
          Clean code. Trustless systems. Seamless experiences.
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="mt-12 flex items-center gap-6" style={{ opacity: 0, transform: "translateY(20px)" }}>
          <MagneticButton>
            <a
              href="#work"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-medium tracking-wide uppercase"
              style={{
                fontFamily: "var(--font-mono)",
                backgroundColor: "var(--color-accent)",
                color: "var(--color-bg)",
                borderRadius: "0",
              }}
            >
              Selected Work
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 12L12 4M12 4H6M12 4V10" />
              </svg>
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="mailto:niravsurati20@gmail.com"
              className="inline-flex items-center gap-2 text-sm tracking-wide"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-text-muted)",
              }}
            >
              Get in touch →
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0, transform: "translateY(-10px)" }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--color-text-muted)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          scroll
        </span>
        <svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          stroke="var(--color-text-muted)"
          strokeWidth="1.5"
        >
          <path d="M8 4V20M8 20L2 14M8 20L14 14" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
