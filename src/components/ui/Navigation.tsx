"use client";

import { useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { useLenis } from "../providers/LenisProvider";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#footer" },
];

export default function Navigation() {
  // Get the Lenis instance from context and keep a ref always in sync.
  // The ref lets handleLinkClick read the latest instance without
  // being a useCallback dependency (avoids stale closures).
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageMaskRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const innerDividerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const isAnimating = useRef(false);
  const currentTl = useRef<gsap.core.Timeline | null>(null);

  /* ─── Open ─── */
  const openMenu = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setIsOpen(true);

    const pageWrapper = document.getElementById("page-wrapper");
    const tl = gsap.timeline({
      defaults: { ease: "power4.inOut" },
      onComplete: () => {
        isAnimating.current = false;
        currentTl.current = null;
      },
    });
    currentTl.current = tl;

    // Enable the nav layer
    tl.set(navRef.current, { pointerEvents: "auto" });
    // Disable clicks on page-wrapper so they pass through to the nav
    if (pageWrapper) {
      tl.set(pageWrapper, { pointerEvents: "none" });
    }

    // Swap menu → close button
    tl.to(menuBtnRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0);
    tl.fromTo(
      closeRef.current,
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
      0.3
    );

    // 2D rotate the page clockwise around top-right corner (like edwinle.com)
    if (pageWrapper) {
      tl.to(
        pageWrapper,
        {
          rotation: 12,
          x: "40%",
          duration: 1.1,
          ease: "power4.inOut",
          transformOrigin: "100% 0%",
        },
        0
      );
    }

    // Image reveals by sliding mask up
    if (imageMaskRef.current) {
      tl.to(
        imageMaskRef.current,
        { yPercent: -100, duration: 1.1, ease: "power4.inOut" },
        0.1
      );
    }

    // Main divider scales in from top
    if (dividerRef.current) {
      tl.fromTo(
        dividerRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.8, ease: "power3.inOut" },
        0.15
      );
    }

    // Inner divider scales in from top
    if (innerDividerRef.current) {
      tl.fromTo(
        innerDividerRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.8, ease: "power3.inOut" },
        0.2
      );
    }

    // Nav links stagger in
    if (linksRef.current) {
      const links = linksRef.current.querySelectorAll(".nav-link");
      tl.fromTo(
        links,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.7,
          ease: "power3.out",
        },
        0.35
      );
    }

    // Footer fades up
    if (footerRef.current) {
      tl.fromTo(
        footerRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        0.6
      );
    }
  }, []);

  /* ─── Close ─── */
  const closeMenu = useCallback((onDone?: () => void) => {
    // If an open animation is still running, kill it so we can close immediately
    if (currentTl.current) {
      currentTl.current.kill();
      currentTl.current = null;
    }
    isAnimating.current = true;

    const pageWrapper = document.getElementById("page-wrapper");
    const tl = gsap.timeline({
      defaults: { ease: "power4.inOut" },
      onComplete: () => {
        isAnimating.current = false;
        currentTl.current = null;
        setIsOpen(false);
        if (navRef.current) {
          navRef.current.style.pointerEvents = "none";
        }
        onDone?.();
      },
    });
    currentTl.current = tl;

    // Links fade out upward
    if (linksRef.current) {
      const links = linksRef.current.querySelectorAll(".nav-link");
      tl.to(links, {
        y: -40,
        opacity: 0,
        stagger: 0.02,
        duration: 0.3,
        ease: "power2.in",
      });
    }

    // Image mask slides back down
    if (imageMaskRef.current) {
      tl.to(
        imageMaskRef.current,
        { yPercent: 0, duration: 0.9, ease: "power4.inOut" },
        0
      );
    }

    // Dividers collapse
    if (dividerRef.current) {
      tl.to(dividerRef.current, { scaleY: 0, duration: 0.5, ease: "power3.inOut" }, 0);
    }
    if (innerDividerRef.current) {
      tl.to(innerDividerRef.current, { scaleY: 0, duration: 0.5, ease: "power3.inOut" }, 0);
    }

    // Page rotates back to normal
    if (pageWrapper) {
      tl.to(
        pageWrapper,
        {
          rotation: 0,
          x: "0%",
          duration: 0.9,
          ease: "power4.inOut",
          transformOrigin: "100% 0%",
          onComplete: () => {
            gsap.set(pageWrapper, { clearProps: "all" });
            pageWrapper.style.position = "relative";
            pageWrapper.style.zIndex = "10";
            pageWrapper.style.pointerEvents = "auto";
            pageWrapper.style.transformOrigin = "100% 0%";
            pageWrapper.style.backgroundColor = "var(--color-bg)";
            pageWrapper.style.overflow = "hidden";
          },
        },
        0.05
      );
    }

    // Footer fades out
    if (footerRef.current) {
      tl.to(footerRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0);
    }

    // Swap close → menu button
    tl.to(closeRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" }, 0);
    tl.to(menuBtnRef.current, { opacity: 1, duration: 0.4, ease: "power2.out" }, 0.5);
  }, []);

  /* ─── Link click ─── */
  const handleLinkClick = useCallback(
    (href: string) => {
      closeMenu(() => {
        const lenis = lenisRef.current;
        const target = document.querySelector(href) as HTMLElement | null;

        if (lenis && target) {
          lenis.scrollTo(target, { offset: 0, duration: 1.2, force: true });
        } else if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    },
    [closeMenu]
  );

  return (
    <>
      {/* ── Menu trigger — top left, on page-wrapper ── */}
      <button
        ref={menuBtnRef}
        onClick={openMenu}
        className="fixed flex items-center gap-3"
        data-cursor="pointer"
        aria-label="Open navigation"
        style={{
          top: "2rem",
          left: "2.5rem",
          zIndex: 100,
          pointerEvents: isOpen ? "none" : "auto",
        }}
      >
        <div className="flex flex-col" style={{ gap: "5px" }}>
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1.5px",
              backgroundColor: "var(--color-text)",
            }}
          />
          <span
            style={{
              display: "block",
              width: "22px",
              height: "1.5px",
              backgroundColor: "var(--color-text)",
            }}
          />
        </div>
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.85rem",
            color: "var(--color-text)",
            letterSpacing: "0.02em",
            fontWeight: 400,
          }}
        >
          Menu
        </span>
      </button>

      {/* ── Nav layer — BEHIND page-wrapper (z-5 < page z-10) ── */}
      <div
        ref={navRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 5,
          pointerEvents: "none",
          backgroundColor: "#151515",
          overflow: "hidden",
        }}
      >
        {/* ── Left panel — 50% of viewport ── */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "50%",
            height: "100%",
          }}
        >
          {/* Close button — absolute top-left */}
          <button
            ref={closeRef}
            onClick={() => closeMenu()}
            data-cursor="pointer"
            style={{
              position: "absolute",
              top: "2rem",
              left: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "none",
              border: "none",
              cursor: "none",
              fontFamily: "var(--font-sans)",
              fontSize: "0.85rem",
              color: "var(--color-text)",
              letterSpacing: "0.02em",
              fontWeight: 400,
              zIndex: 5,
              padding: 0,
              opacity: 0,
            }}
          >
            <span style={{ fontSize: "0.9rem", fontWeight: 300, lineHeight: 1 }}>
              ✕
            </span>
            Close
          </button>

          {/* Inner vertical divider — separates close strip from links */}
          <div
            ref={innerDividerRef}
            style={{
              position: "absolute",
              top: 0,
              left: "clamp(4.5rem, 8vw, 7rem)",
              width: "1px",
              height: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              transformOrigin: "top center",
              transform: "scaleY(0)",
              zIndex: 3,
            }}
          />

          {/* Nav links — to the right of inner divider, upper portion */}
          <nav
            ref={linksRef}
            style={{
              position: "relative",
              zIndex: 2,
              paddingTop: "clamp(5rem, 10vh, 8rem)",
              paddingLeft: "clamp(6rem, 10vw, 10rem)",
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="nav-link"
                data-cursor="pointer"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.25rem, 2vw, 1.6rem)",
                  fontWeight: 400,
                  color: "#ffffff",
                  background: "none",
                  border: "none",
                  cursor: "none",
                  letterSpacing: "0",
                  lineHeight: 2.6,
                  textAlign: "left",
                  padding: 0,
                  transition: "color 0.3s ease, transform 0.3s ease",
                  display: "block",
                  opacity: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-accent)";
                  e.currentTarget.style.transform = "translateX(12px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* B/W image — bottom 55% of the left panel */}
          <div
            ref={imageRef}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: "55%",
              overflow: "hidden",
              zIndex: 1,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/navigation.jpg"
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 30%",
                filter: "grayscale(100%) brightness(0.55) contrast(1.15)",
              }}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            {/* Gradient overlay — dark at top for link readability */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, #151515 0%, transparent 40%)",
                pointerEvents: "none",
              }}
            />
            {/* Solid mask — covers image, slides up to reveal */}
            <div
              ref={imageMaskRef}
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "#151515",
                willChange: "transform",
                zIndex: 2,
              }}
            />
          </div>

          {/* Footer — bottom of left panel, over image */}
          <div
            ref={footerRef}
            style={{
              position: "absolute",
              bottom: "1.5rem",
              left: "1.5rem",
              right: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 4,
              opacity: 0,
            }}
          >
            {/* N logo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.7rem",
                  fontFamily: "var(--font-heading)",
                  color: "var(--color-text)",
                  fontWeight: 500,
                }}
              >
                N
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "rgba(255,255,255,0.4)",
                  letterSpacing: "0.05em",
                }}
              >
                © N.S. — 2026
              </span>
            </div>

            <div style={{ display: "flex", gap: "1.2rem" }}>
              <a
                href="mailto:niravsurati20@gmail.com"
                data-cursor="pointer"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "rgba(255,255,255,0.4)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-text)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(255,255,255,0.4)")
                }
              >
                email ↗
              </a>
              <a
                href="https://github.com/Nirav1810"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  color: "rgba(255,255,255,0.4)",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-text)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(255,255,255,0.4)")
                }
              >
                github ↗
              </a>
            </div>
          </div>
        </div>

        {/* ── Main vertical divider at 50% ── */}
        <div
          ref={dividerRef}
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            width: "1px",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            transformOrigin: "top center",
            transform: "scaleY(0)",
            zIndex: 2,
          }}
        />
      </div>

      {/* ── Clickable backdrop on the right half to close ── */}
      {isOpen && (
        <div
          onClick={() => closeMenu()}
          data-cursor="pointer"
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            bottom: 0,
            width: "50%",
            zIndex: 11,
            cursor: "none",
          }}
        />
      )}
    </>
  );
}
