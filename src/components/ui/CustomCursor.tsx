"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#763C24] via-[#A15B3E] to-[#60A172] pointer-events-none"
    />
  );
}

export function CustomCursor() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverType, setHoverType] = useState<"default" | "interactive" | "label">(
    "default"
  );
  const [labelText, setLabelText] = useState("");
  const [pressed, setPressed] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Reset cursor label cleanly whenever route changes
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setHoverType("default");
      setLabelText("");
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    const checkEligible = () => {
      const isFinePointer = window.matchMedia(
        "(pointer: fine) and (hover: hover)"
      ).matches;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDesktopWidth = window.innerWidth >= 1024;
      return isFinePointer && !prefersReduced && isDesktopWidth;
    };

    const syncEnabled = () => {
      const ok = checkEligible();
      setEnabled(ok);
      if (!ok) {
        setVisible(false);
        setHoverType("default");
        setLabelText("");
      }
    };

    const initFrame = requestAnimationFrame(syncEnabled);
    window.addEventListener("resize", syncEnabled);

    return () => {
      cancelAnimationFrame(initFrame);
      window.removeEventListener("resize", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -120;
    let mouseY = -120;
    let ringX = -120;
    let ringY = -120;
    let dotX = -120;
    let dotY = -120;
    let rafId = 0;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      dotX += (mouseX - dotX) * 0.42;
      dotY += (mouseY - dotY) * 0.42;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const evaluateTarget = (target: HTMLElement | null) => {
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        const txt = labelled.getAttribute("data-cursor") || "";
        if (txt) {
          setLabelText(txt);
          setHoverType("label");
          return;
        }
      }

      const interactive = target?.closest(
        'a, button, [role="button"], [role="link"], input, select, textarea, [tabindex="0"]'
      );
      if (interactive) {
        setLabelText("");
        setHoverType("interactive");
      } else {
        setLabelText("");
        setHoverType("default");
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      evaluateTarget(e.target as HTMLElement | null);
    };

    // CRITICAL: Reset stuck pill label whenever page scrolls beneath cursor!
    const onScroll = () => {
      if (mouseX < 0 || mouseY < 0) return;
      const elUnderPointer = document.elementFromPoint(
        mouseX,
        mouseY
      ) as HTMLElement | null;
      evaluateTarget(elUnderPointer);
    };

    const onLeave = () => {
      setVisible(false);
      setHoverType("default");
      setLabelText("");
    };
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`hidden lg:block pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing Ring / Editorial Pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-120px, -120px, 0)" }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            hoverType === "label"
              ? "h-10 px-4 bg-[#21100A]/94 border border-[#60A172]/85 shadow-[0_10px_28px_rgba(33,16,10,0.45)] backdrop-blur-md"
              : hoverType === "interactive"
                ? "w-11 h-11 bg-[#60A172]/16 border border-[#60A172] shadow-[0_0_24px_rgba(96,161,114,0.3)]"
                : "w-7 h-7 border border-[#60A172]/70 bg-transparent"
          } ${pressed ? "scale-90" : "scale-100"}`}
        >
          {hoverType === "label" && (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7CC290] whitespace-nowrap">
              {labelText}
            </span>
          )}
        </div>
      </div>

      {/* Crisp Mineral Center Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-120px, -120px, 0)" }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200 ${
            hoverType === "label"
              ? "w-0 h-0 opacity-0"
              : hoverType === "interactive"
                ? "w-1.5 h-1.5 bg-[#763C24]"
                : "w-1.5 h-1.5 bg-[#60A172]"
          }`}
        />
      </div>
    </div>
  );
}
