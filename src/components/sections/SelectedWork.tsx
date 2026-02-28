"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const PROJECTS = [
  {
    title: "Decentralized Voting",
    marquee: "DECENTRALIZED VOTING",
    tags: ["Blockchain", "Solidity", "Web3"],
    image: "/projects/Blockchain.png",
    link: "https://blockchain-voting-frontend-eta.vercel.app/",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  },
  {
    title: "Smart Attendance",
    marquee: "SMART ATTENDANCE",
    tags: ["React Native", "Computer Vision", "QR"],
    image: "/projects/SmartAttendance.png",
    link: "https://teacher-website-pi.vercel.app/login",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1f1f1f 100%)",
  },
  {
    title: "More Coming Soon",
    marquee: "COMING SOON",
    tags: ["In Progress"],
    image: null,
    link: null,
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
  },
];

/* ── Infinite horizontal marquee ─────────────────── */
function Marquee({ text, reverse = false }: { text: string; reverse?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    // Each "block" is one set of repeated text. We shift by exactly one block
    // width so the loop is seamless.
    const singleBlockWidth = el.scrollWidth / 2;
    const dir = reverse ? 1 : -1;

    gsap.fromTo(
      el,
      { x: 0 },
      {
        x: dir * singleBlockWidth,
        duration: 60,
        ease: "none",
        repeat: -1,
      }
    );
  }, [reverse]);

  // Repeat text enough times to fill width; we render two identical blocks
  // so shifting by one block width creates a seamless loop.
  const block = `${text}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0${text}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0${text}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0`;

  return (
    <div
      style={{
        overflow: "hidden",
        whiteSpace: "nowrap",
        width: "100%",
        position: "absolute",
        top: "50%",
        left: 0,
        transform: "translateY(-50%)",
        pointerEvents: "none",
        zIndex: 0,
        display: "flex",
        justifyContent: "center",
        maskImage:
          "linear-gradient(to right, transparent 0%, white 10%, white 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, white 10%, white 90%, transparent 100%)",
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(4rem, 12vw, 10rem)",
          fontWeight: 900,
          letterSpacing: "-0.04em",
          color: "var(--color-text)",
          opacity: 0.08,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {block}{block}
      </div>
    </div>
  );
}

/* ── Single project card with sticky + 3D scroll ── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapperRef.current || !mockupRef.current) return;

      // As we scroll through this card's tall wrapper,
      // the mockup rotateX goes: 55° → 0° → -65° (tilt in, flat, tilt away)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top bottom",     // when wrapper top hits viewport bottom
          end: "bottom top",       // when wrapper bottom hits viewport top
          scrub: 1,
        },
      });

      tl.fromTo(
        mockupRef.current,
        { rotateX: 55, scale: 0.85, opacity: 0.6 },
        { rotateX: 0, scale: 1.0, opacity: 1, duration: 0.45, ease: "none" }
      );

      tl.to(mockupRef.current, {
        rotateX: -65,
        scale: 0.8,
        opacity: 0.3,
        duration: 0.55,
        ease: "none",
      });

      // Info fades in as card approaches flat
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top 40%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      style={{
        // Tall wrapper gives scroll room for the 3D animation
        height: "85vh",
        position: "relative",
      }}
    >
      <div
        ref={stickyRef}
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          overflow: "visible",
        }}
      >
        {/* Marquee behind */}
        <Marquee text={project.marquee} reverse={index % 2 === 1} />

        {/* 3D Perspective container */}
        <div
          style={{
            perspective: "1200px",
            width: "100%",
            maxWidth: "1050px",
            position: "relative",
            zIndex: 1,
            padding: "0 clamp(1rem, 2vw, 3rem)",
          }}
        >
          <div
            ref={mockupRef}
            className="project-mockup"
            style={{
              transformStyle: "preserve-3d",
              transformOrigin: "center bottom",
              willChange: "transform",
            }}
          >
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "block" }}
                data-cursor="pointer"
              >
                <MockupFrame gradient={project.gradient} title={project.title} image={project.image} />
              </a>
            ) : (
              <MockupFrame gradient={project.gradient} title={project.title} image={project.image} />
            )}
          </div>
        </div>

        {/* Project info below mockup */}
        <div
          ref={infoRef}
          style={{
            marginTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.75rem",
            position: "relative",
            zIndex: 1,
            opacity: 0,
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            {project.title}
          </h3>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              justifyContent: "center",
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  color: "var(--color-text-muted)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "999px",
                  padding: "0.35rem 0.85rem",
                  letterSpacing: "0.02em",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main component ──────────────────────────────── */
export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !headingRef.current) return;

      const words = headingRef.current.querySelectorAll(".sw-word");
      gsap.from(words, {
        y: "110%",
        opacity: 0,
        stagger: 0.06,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative"
      style={{ paddingTop: "4rem" }}
    >
      {/* Heading */}
      <div
        ref={headingRef}
        style={{
          marginBottom: "2rem",
          paddingLeft: "clamp(1.5rem, 6vw, 10rem)",
          paddingRight: "clamp(1.5rem, 6vw, 10rem)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          <span className="clip-overflow inline-block">
            <span className="sw-word inline-block">Selected work</span>
          </span>
          <sup
            className="clip-overflow inline-block"
            style={{
              fontSize: "0.35em",
              fontWeight: 400,
              color: "var(--color-text-muted)",
              verticalAlign: "super",
              marginLeft: "0.15em",
            }}
          >
            <span className="sw-word inline-block">
              ({PROJECTS.length})
            </span>
          </sup>
        </h2>
      </div>

      {/* Stacked sticky project cards */}
      {PROJECTS.map((project, i) => (
        <ProjectCard
          key={project.title}
          project={project}
          index={i}
        />
      ))}
    </section>
  );
}

/* ── Device mockup frame ─────────────────────────── */
function MockupFrame({
  gradient,
  title,
  image,
}: {
  gradient: string;
  title: string;
  image: string | null;
}) {
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16 / 10",
        borderRadius: "1rem",
        overflow: "hidden",
        position: "relative",
        background: "#111",
        boxShadow:
          "0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {/* Top bar — device bezel */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2rem",
          background:
            "linear-gradient(180deg, rgba(30,30,30,0.95) 0%, rgba(20,20,20,0.9) 100%)",
          display: "flex",
          alignItems: "center",
          paddingLeft: "0.75rem",
          gap: "0.35rem",
          zIndex: 2,
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff5f57" }} />
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ffbd2e" }} />
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#28c840" }} />
      </div>

      {/* Content area */}
      <div
        style={{
          width: "100%",
          height: "100%",
          paddingTop: "2rem",
          background: image ? "#0a0a0a" : gradient,
          position: "relative",
        }}
      >
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            style={{ objectFit: "cover", objectPosition: "center top" }}
            sizes="(max-width: 768px) 100vw, 950px"
            priority
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background:
                "radial-gradient(ellipse at 30% 50%, rgba(200,255,0,0.06) 0%, transparent 60%), " +
                "radial-gradient(ellipse at 70% 60%, rgba(200,255,0,0.04) 0%, transparent 50%), " +
                gradient,
              gap: "1.5rem",
            }}
          >
            {/* Animated dashed border ring */}
            <div
              style={{
                width: "5rem",
                height: "5rem",
                borderRadius: "50%",
                border: "2px dashed rgba(200,255,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "spin 12s linear infinite",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(200,255,0,0.5)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.2rem, 3vw, 2rem)",
                fontWeight: 600,
                color: "rgba(255,255,255,0.2)",
                letterSpacing: "-0.02em",
                userSelect: "none",
                textAlign: "center",
              }}
            >
              More projects coming soon
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "rgba(200,255,0,0.3)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Stay tuned
            </span>
          </div>
        )}
      </div>

      {/* Screen glare overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "50%",
          height: "100%",
          background:
            "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.02) 50%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
