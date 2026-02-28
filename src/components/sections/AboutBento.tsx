"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const SKILLS = [
  "JavaScript",
  "TypeScript",
  "Solidity",
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Express",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "AWS",
  "Ethers.js",
  "Hardhat",
  "Git",
  "REST APIs",
  "WebSockets",
  "JWT",
];

export default function AboutBento() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      /* ── Heading word-by-word reveal ── */
      const headingWords =
        sectionRef.current.querySelectorAll(".about-heading-word");
      gsap.from(headingWords, {
        y: "120%",
        rotateX: 40,
        opacity: 0,
        stagger: 0.07,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      /* ── Section label slide-in ── */
      const label = sectionRef.current.querySelector(".about-label");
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

      /* ── Bio paragraph — words fade in ── */
      const bioWords = sectionRef.current.querySelectorAll(".bio-word");
      gsap.from(bioWords, {
        opacity: 0.1,
        y: 8,
        stagger: 0.015,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none none",
        },
      });

      /* ── Right detail items — stagger from right ── */
      const details = sectionRef.current.querySelectorAll(".detail-item");
      gsap.from(details, {
        x: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none none",
        },
      });

      /* ── Divider lines draw-in ── */
      const dividers = sectionRef.current.querySelectorAll(".about-divider");
      dividers.forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: line,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      });

      /* ── Skill tags cascade ── */
      const tags = sectionRef.current.querySelectorAll(".skill-tag");
      gsap.from(tags, {
        scale: 0.6,
        opacity: 0,
        y: 20,
        stagger: 0.04,
        duration: 0.5,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: sectionRef.current.querySelector(".skills-container"),
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      /* ── Contact links slide up ── */
      const contactLinks = sectionRef.current.querySelectorAll(".contact-link");
      gsap.from(contactLinks, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current.querySelector(".contact-row"),
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });

      /* ── Status dot pulse ── */
      const dot = sectionRef.current.querySelector(".status-dot");
      if (dot) {
        gsap.to(dot, {
          scale: 1.4,
          opacity: 0.5,
          repeat: -1,
          yoyo: true,
          duration: 0.8,
          ease: "power1.inOut",
        });
      }
    },
    { scope: sectionRef }
  );

  const bioText =
    "Computer Science student at Sarvajanik College of Engineering & Technology, Surat. I write full-stack code and smart contracts — focused on building systems where security and user experience aren't afterthoughts.";
  const bioWords = bioText.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        paddingTop: "clamp(6rem, 12vh, 10rem)",
        paddingBottom: "clamp(4rem, 8vh, 8rem)",
        paddingLeft: "clamp(1.5rem, 6vw, 10rem)",
        paddingRight: "clamp(1.5rem, 6vw, 10rem)",
      }}
    >
      {/* Section label */}
      <div
        className="about-label"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--color-accent)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "1.5rem",
        }}
      >
        about me
      </div>

      {/* Heading with word reveal */}
      <h2
        style={{
          fontSize: "clamp(2rem, 5vw, 4rem)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          marginBottom: "clamp(3rem, 6vh, 5rem)",
        }}
      >
        {"Get to know me".split(" ").map((word, i) => (
          <span key={i} className="clip-overflow inline-block">
            <span className="about-heading-word inline-block">
              {word}&nbsp;
            </span>
          </span>
        ))}
      </h2>

      {/* ── Top: Bio + Details ── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 6vw, 6rem)",
          paddingBottom: "clamp(3rem, 6vh, 5rem)",
        }}
      >
        {/* Left — bio with word-by-word animation */}
        <p
          style={{
            fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)",
            lineHeight: 1.65,
            color: "var(--color-text)",
            maxWidth: "540px",
          }}
        >
          {bioWords.map((word, i) => (
            <span
              key={i}
              className="bio-word"
              style={{ display: "inline-block", marginRight: "0.3em" }}
            >
              {word}
            </span>
          ))}
        </p>

        {/* Right — stacked details */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2.5rem",
          }}
        >
          <div className="detail-item">
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--color-text-muted)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              based in
            </div>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                fontWeight: 600,
              }}
            >
              Surat, India
            </div>
          </div>

          <div className="detail-item">
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--color-text-muted)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              education
            </div>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                fontWeight: 600,
              }}
            >
              B.Tech CS
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--color-text-muted)",
                marginTop: "0.25rem",
              }}
            >
              SCET · 2022–2026
            </div>
          </div>

          <div className="detail-item">
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--color-text-muted)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              status
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1rem, 1.5vw, 1.3rem)",
                fontWeight: 600,
                color: "var(--color-accent)",
              }}
            >
              <span
                className="status-dot"
                style={{
                  width: "0.5rem",
                  height: "0.5rem",
                  borderRadius: "50%",
                  backgroundColor: "var(--color-accent)",
                  display: "inline-block",
                }}
              />
              Available for work
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div
        className="about-divider"
        style={{
          height: "1px",
          backgroundColor: "var(--color-border)",
          willChange: "transform",
        }}
      />

      {/* ── Tech Stack ── */}
      <div
        className="skills-container"
        style={{
          paddingTop: "clamp(3rem, 6vh, 5rem)",
          paddingBottom: "clamp(3rem, 6vh, 5rem)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--color-text-muted)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "1.5rem",
          }}
        >
          tech stack
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="skill-tag"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                color: "var(--color-text)",
                padding: "0.5rem 1rem",
                border: "1px solid var(--color-border)",
                borderRadius: "999px",
                letterSpacing: "0.01em",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div
        className="about-divider"
        style={{
          height: "1px",
          backgroundColor: "var(--color-border)",
          willChange: "transform",
        }}
      />

      {/* ── Contact row ── */}
      <div
        className="contact-row"
        style={{
          paddingTop: "clamp(2rem, 4vh, 3rem)",
          display: "flex",
          gap: "2rem",
        }}
      >
        <a
          href="mailto:niravsurati20@gmail.com"
          data-cursor="pointer"
          className="contact-link"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            color: "var(--color-text)",
            textDecoration: "none",
          }}
        >
          email ↗
        </a>
        <a
          href="https://github.com/Nirav1810"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="pointer"
          className="contact-link"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            color: "var(--color-text)",
            textDecoration: "none",
          }}
        >
          github ↗
        </a>
      </div>

      {/* Responsive */}
      <style jsx>{`
        @media (max-width: 768px) {
          section > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
