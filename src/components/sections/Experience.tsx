"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const EXPERIENCE = [
  {
    role: "Web Development Intern",
    company: "Growlity Pvt Ltd",
    period: "Feb 2026 — May 2026",
    description: "Maintaining and improving design and SEO for web products.",
    location: "Surat, Gujarat",
    type: "internship",
  },
  {
    role: "B.Tech — Computer Science",
    company: "Sarvajanik College of Engineering & Technology",
    period: "2022 — 2026",
    description:
      "Focused on full-stack development, blockchain, and software engineering.",
    location: "Surat, Gujarat",
    type: "education",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      /* ── Label slide-in ── */
      const label = sectionRef.current.querySelector(".exp-label");
      if (label) {
        gsap.from(label, {
          x: -30,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        });
      }

      /* ── Heading word-by-word reveal ── */
      const headingWords = sectionRef.current.querySelectorAll(".exp-word");
      gsap.from(headingWords, {
        y: "120%",
        rotateX: 40,
        opacity: 0,
        stagger: 0.07,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      });

      /* ── Timeline items — per-item orchestrated animation ── */
      const items = sectionRef.current.querySelectorAll(".exp-item");
      items.forEach((item, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });

        // Divider line draws in
        const line = item.querySelector(".exp-line");
        if (line) {
          tl.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power3.inOut",
          });
        }

        // Period + badge slide from left
        const left = item.querySelector(".exp-left");
        if (left) {
          tl.from(
            left,
            {
              x: -40,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
            },
            "-=0.6"
          );
        }

        // Role title clips up
        const title = item.querySelector(".exp-title");
        if (title) {
          tl.from(
            title,
            {
              y: "100%",
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.5"
          );
        }

        // Company + description + location fade in staggered
        const details = item.querySelectorAll(".exp-detail");
        if (details.length) {
          tl.from(
            details,
            {
              y: 20,
              opacity: 0,
              stagger: 0.08,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.4"
          );
        }

        // Badge scales in with bounce
        const badge = item.querySelector(".exp-badge");
        if (badge) {
          tl.from(
            badge,
            {
              scale: 0,
              opacity: 0,
              duration: 0.5,
              ease: "back.out(3)",
            },
            "-=0.6"
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        paddingTop: "clamp(6rem, 12vh, 10rem)",
        paddingBottom: "clamp(6rem, 12vh, 10rem)",
        paddingLeft: "clamp(1.5rem, 6vw, 10rem)",
        paddingRight: "clamp(1.5rem, 6vw, 10rem)",
      }}
    >
      {/* Section label */}
      <div
        className="exp-label"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--color-accent)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "1.5rem",
        }}
      >
        experience & education
      </div>
      <h2
        style={{
          fontSize: "clamp(2rem, 5vw, 4rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          marginBottom: "clamp(3rem, 6vh, 5rem)",
        }}
      >
        <span className="clip-overflow inline-block">
          <span className="exp-word inline-block">Where&nbsp;</span>
        </span>
        <span className="clip-overflow inline-block">
          <span className="exp-word inline-block">I&apos;ve&nbsp;</span>
        </span>
        <span
          className="clip-overflow inline-block"
          style={{ color: "var(--color-text-muted)" }}
        >
          <span className="exp-word inline-block">been</span>
        </span>
      </h2>

      {/* Timeline */}
      <div>
        {EXPERIENCE.map((item, i) => (
          <div
            key={i}
            className="exp-item"
            style={{
              paddingTop: "clamp(2rem, 4vh, 3rem)",
              paddingBottom: "clamp(2rem, 4vh, 3rem)",
            }}
          >
            {/* Animated line */}
            <div
              className="exp-line"
              style={{
                height: "1px",
                backgroundColor: "var(--color-border)",
                marginBottom: "clamp(1.5rem, 3vh, 2.5rem)",
                willChange: "transform",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: "clamp(2rem, 4vw, 5rem)",
              }}
            >
              {/* Left — period + type */}
              <div className="exp-left">
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                    color: "var(--color-text-muted)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {item.period}
                </div>
                <span
                  className="exp-badge"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color:
                      item.type === "internship"
                        ? "var(--color-accent)"
                        : "var(--color-text-muted)",
                    border: `1px solid ${item.type === "internship" ? "var(--color-accent)" : "var(--color-border)"}`,
                    padding: "0.3rem 0.65rem",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    borderRadius: "999px",
                    display: "inline-block",
                  }}
                >
                  {item.type}
                </span>
              </div>

              {/* Right — details */}
              <div>
                <div className="clip-overflow" style={{ marginBottom: "0.5rem" }}>
                  <h3
                    className="exp-title"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.role}
                  </h3>
                </div>
                <div
                  className="exp-detail"
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--color-text-muted)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {item.company}
                </div>
                <p
                  className="exp-detail"
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.7,
                    color: "var(--color-text-muted)",
                    maxWidth: "480px",
                  }}
                >
                  {item.description}
                </p>
                <div
                  className="exp-detail"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "var(--color-text-muted)",
                    marginTop: "1rem",
                    opacity: 0.7,
                  }}
                >
                  {item.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .exp-item > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
