"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import MagneticButton from "../ui/MagneticButton";

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Heading reveal
      const words = sectionRef.current.querySelectorAll(".footer-word");
      gsap.from(words, {
        y: "110%",
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      // Links reveal
      const links = sectionRef.current.querySelectorAll(".footer-link");
      gsap.from(links, {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="footer"
      ref={sectionRef}
      className="relative pt-32 pb-12"
      style={{ paddingLeft: "clamp(1.5rem, 6vw, 10rem)", paddingRight: "clamp(1.5rem, 6vw, 10rem)" }}
    >
      {/* Big CTA heading */}
      <div className="mb-16">
        <div
          className="mb-4"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--color-accent)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span className="clip-overflow inline-block">
            <span className="footer-word inline-block">get in touch</span>
          </span>
        </div>

        <h2
          style={{
            fontSize: "clamp(2.5rem, 7vw, 6rem)",
            fontWeight: 900,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
        >
          <span className="clip-overflow inline-block">
            <span className="footer-word inline-block">Let&apos;s&nbsp;</span>
          </span>
          <span className="clip-overflow inline-block">
            <span className="footer-word inline-block">work&nbsp;</span>
          </span>
          <br />
          <span
            className="clip-overflow inline-block"
            style={{ color: "var(--color-accent)" }}
          >
            <span className="footer-word inline-block">together.</span>
          </span>
        </h2>
      </div>

      {/* Email */}
      <div className="mb-16">
        <MagneticButton strength={0.15}>
          <a
            href="mailto:niravsurati20@gmail.com"
            data-cursor="pointer"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
              fontWeight: 500,
              color: "var(--color-text-muted)",
              borderBottom: "1px solid var(--color-border)",
              paddingBottom: "0.25rem",
            }}
          >
            niravsurati20@gmail.com
          </a>
        </MagneticButton>
      </div>

      {/* Divider */}
      <div
        style={{
          height: "1px",
          backgroundColor: "var(--color-border)",
          marginBottom: "2rem",
        }}
      />

      {/* Footer bottom */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--color-text-muted)",
          }}
        >
          © Nirav Surati. — 2026
        </div>

        <div className="flex gap-8">
          <a
            href="https://github.com/Nirav1810"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="footer-link"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--color-text-muted)",
            }}
          >
            GitHub ↗
          </a>
          <a
            href="mailto:niravsurati20@gmail.com"
            data-cursor="pointer"
            className="footer-link"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--color-text-muted)",
            }}
          >
            Email ↗
          </a>
          <a
            href="tel:+916353795646"
            data-cursor="pointer"
            className="footer-link"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--color-text-muted)",
            }}
          >
            Phone ↗
          </a>
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            color: "var(--color-text-muted)",
            opacity: 0.5,
          }}
        >
          Built with Next.js, GSAP, Three.js & Tailwind
        </div>
      </div>
    </section>
  );
}
