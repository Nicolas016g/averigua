"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { Magnetic } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const AUTHORITY_PILLARS = [
  "Desde 2017 · Atuação Nacional",
  "Geologia, Solo & Sondagens",
  "EIA/RIMA · PBA · Licenciamento",
  "Estabilidade de Encostas & Riscos",
  "Padrões de Desempenho IFC (ESIA)",
];

export function HeroParallax() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const farMistRef = useRef<HTMLDivElement>(null);
  const distantRangeRef = useRef<HTMLDivElement>(null);
  const midgroundPeaksRef = useRef<HTMLDivElement>(null);
  const sunCtaRef = useRef<HTMLDivElement>(null);
  const foregroundRidgeRef = useRef<HTMLDivElement>(null);
  const authorityStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Subtle editorial mount choreography (silky expo curve)
      if (!prefersReducedMotion && headlineRef.current) {
        gsap.from(headlineRef.current.children, {
          y: 22,
          opacity: 0,
          duration: 1.15,
          stagger: 0.14,
          ease: "expo.out",
          clearProps: "transform",
        });
      }

      if (prefersReducedMotion) return;

      const mm = gsap.matchMedia();

      // Desktop full to-top.ch multi-plane scroll choreography with dampened 0.75s inertia
      mm.add("(min-width: 992px)", () => {
        const triggerConfig: ScrollTrigger.Vars = {
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.75,
        };

        // Layer 5 — Furthest misty ridge moves slowest downward (+52% counter-translate) & fades
        if (farMistRef.current) {
          gsap.fromTo(
            farMistRef.current,
            { yPercent: 0, opacity: 0.85 },
            {
              yPercent: 50,
              opacity: 0.2,
              ease: "none",
              scrollTrigger: triggerConfig,
            }
          );
        }

        // Layer 4 — Distant Mantiqueira peaks (+40% counter-translate + mist fade)
        if (distantRangeRef.current) {
          gsap.fromTo(
            distantRangeRef.current,
            { yPercent: 0, opacity: 0.96 },
            {
              yPercent: 40,
              opacity: 0.35,
              ease: "none",
              scrollTrigger: triggerConfig,
            }
          );
        }

        // Layer 3 — Midground Serra dos Órgãos granite monoliths (+28% counter-translate)
        if (midgroundPeaksRef.current) {
          gsap.fromTo(
            midgroundPeaksRef.current,
            { yPercent: 0 },
            {
              yPercent: 28,
              ease: "none",
              scrollTrigger: triggerConfig,
            }
          );
        }

        // Sun CTA — Tracks just behind Layer 2 so its bottom edge stays eclipsed by the sunlit crest
        if (sunCtaRef.current) {
          gsap.fromTo(
            sunCtaRef.current,
            { yPercent: 0 },
            {
              yPercent: 22,
              ease: "none",
              scrollTrigger: triggerConfig,
            }
          );
        }

        // Layer 2 — Sunlit foreground Brazilian highland ridge (+16% counter-translate)
        if (foregroundRidgeRef.current) {
          gsap.fromTo(
            foregroundRidgeRef.current,
            { yPercent: 0 },
            {
              yPercent: 14,
              ease: "none",
              scrollTrigger: triggerConfig,
            }
          );
        }

        // Bottom authority strip fading in on scroll (matching to-top.ch bottom logos reveal)
        if (authorityStripRef.current) {
          gsap.fromTo(
            authorityStripRef.current,
            { opacity: 0.18, y: 24 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: heroEl,
                start: "25% top",
                end: "62% top",
                scrub: 0.65,
              },
            }
          );
        }
      });

      // Tablet / Mobile smooth lighter parallax with dampened scrub
      mm.add("(max-width: 991px)", () => {
        const mobileTrigger: ScrollTrigger.Vars = {
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.55,
        };

        if (distantRangeRef.current) {
          gsap.to(distantRangeRef.current, {
            yPercent: 22,
            ease: "none",
            scrollTrigger: mobileTrigger,
          });
        }
        if (midgroundPeaksRef.current) {
          gsap.to(midgroundPeaksRef.current, {
            yPercent: 14,
            ease: "none",
            scrollTrigger: mobileTrigger,
          });
        }
        if (sunCtaRef.current) {
          gsap.to(sunCtaRef.current, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: mobileTrigger,
          });
        }
        if (foregroundRidgeRef.current) {
          gsap.to(foregroundRidgeRef.current, {
            yPercent: 7,
            ease: "none",
            scrollTrigger: mobileTrigger,
          });
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleExploreClick = () => {
    const nextSection = document.getElementById("panorama-averigua");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="Apresentação Averigua — Geologia e Soluções Ambientais"
      className="relative w-full overflow-hidden bg-[#321910] topo-grid-dark text-white select-none min-h-[780px] h-[104svh] sm:min-h-[920px] sm:h-[112vh] lg:min-h-[960px] lg:h-[112vh] max-h-[1160px]"
    >
      {/* Subtle Topographic Contour Field Texture in the Sky */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[72%] w-full opacity-[0.07]"
      >
        <path
          d="M-80 180 C 180 90, 420 260, 740 160 C 1020 75, 1260 210, 1520 130"
          stroke="#D6C6BC"
          strokeWidth="1"
        />
        <path
          d="M-60 260 C 210 170, 450 340, 770 235 C 1060 140, 1280 285, 1540 210"
          stroke="#D6C6BC"
          strokeWidth="1"
        />
        <path
          d="M-40 340 C 240 250, 490 420, 810 315 C 1100 220, 1310 365, 1560 285"
          stroke="#D6C6BC"
          strokeWidth="1"
        />
        <path
          d="M-90 95 C 200 10, 460 175, 760 80 C 1030 -10, 1270 130, 1510 50"
          stroke="#D6C6BC"
          strokeWidth="0.75"
        />
      </svg>

      {/* Atmospheric Terracotta Valley Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] rounded-full bg-[radial-gradient(circle,rgba(196,128,86,0.28)_0%,rgba(118,60,36,0.12)_44%,rgba(50,25,16,0)_74%)] blur-2xl"
      />

      {/* MONUMENTAL EDITORIAL HEADLINE (1:1 scroll — stays crisp in the sky) */}
      <div className="relative z-30 mx-auto max-w-[1220px] px-5 sm:px-6 pt-28 sm:pt-32 lg:pt-32 text-center">
        <div ref={headlineRef} className="flex flex-col items-center">
          {/* Geological Coordinates Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 sm:px-4 py-1.5 mb-4 sm:mb-6 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#60A172] shrink-0" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#DFCFC5] whitespace-nowrap">
              <span className="sm:hidden">
                {AVERIGUA.coordinates} · {AVERIGUA.headquarters}
              </span>
              <span className="hidden sm:inline">
                {AVERIGUA.coordinates} · {AVERIGUA.tagline}
              </span>
            </span>
          </div>

          {/* Line 1: Huge high-contrast white editorial serif (exact to-top.ch cadence) */}
          <h1 className="font-serif font-normal tracking-[-0.03em] leading-[0.86] text-white text-[clamp(3.15rem,10.2vw,7.8rem)]">
            <span className="block">geologia que</span>
            <span className="block text-[#DFCFC5] text-[clamp(2.35rem,7.8vw,5.8rem)] leading-[0.94] mt-1 sm:mt-0">
              sustenta decisões
            </span>
          </h1>

          {/* Line 3: Botanical Averigua organic script accent overlapping descenders */}
          <p className="font-script font-medium text-[#86CD9A] text-[clamp(1.6rem,4.4vw,2.9rem)] leading-tight -mt-1.5 sm:-mt-3 md:-mt-3.5 drop-shadow-[0_4px_24px_rgba(33,16,10,0.85)]">
            solo, rocha, território e futuro
          </p>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 6-PLANE MULTI-LAYER MOUNTAIN PARALLAX STAGE                         */}
      {/* =================================================================== */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] sm:h-[72%] lg:h-[76%]">
        {/* LAYER 5: Far Ethereal Serra Silhouette (SVG misty Averigua umber) */}
        <div
          ref={farMistRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[52%] sm:bottom-[28%] lg:bottom-[30%] w-full will-change-transform z-[1]"
        >
          <svg
            viewBox="0 0 1440 420"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-[170px] sm:h-[300px] lg:h-[380px]"
          >
            <path
              d="M0 240 L110 165 L235 205 L380 115 L520 175 L645 140 L765 190 L910 118 L1065 170 L1215 98 L1340 150 L1440 120 L1440 420 L0 420 Z"
              fill="#4A2517"
            />
          </svg>
        </div>

        {/* LAYER 4: Distant Mantiqueira Peaks (Warm Averigua Umber PNG) */}
        <div
          ref={distantRangeRef}
          aria-hidden="true"
          className="absolute inset-x-[-2%] bottom-[44%] sm:bottom-[20%] lg:bottom-[23%] w-[104%] will-change-transform z-[2]"
        >
          <Image
            src="/images/hero/hero-distant-range-averigua.png"
            alt=""
            width={1344}
            height={756}
            priority
            sizes="100vw"
            className="w-full h-auto min-h-[220px] sm:min-h-[340px] object-cover object-bottom"
          />
        </div>

        {/* LAYER 3: Midground Serra dos Órgãos Granite Monoliths (Alpha PNG) */}
        <div
          ref={midgroundPeaksRef}
          aria-hidden="true"
          className="absolute inset-x-[-2%] bottom-[35%] sm:bottom-[10%] lg:bottom-[12%] w-[104%] will-change-transform z-[3]"
        >
          <Image
            src="/images/hero/hero-midground-peaks.png"
            alt=""
            width={1344}
            height={756}
            priority
            sizes="100vw"
            className="w-full h-auto min-h-[250px] sm:min-h-[380px] object-cover object-bottom"
          />
        </div>

        {/* INTERACTIVE DAWN SANDSTONE SUN CTA — Physically behind Layer 2 sunlit ridge! */}
        <div
          ref={sunCtaRef}
          className="pointer-events-auto absolute left-1/2 bottom-[51%] sm:bottom-[34%] lg:bottom-[38%] -translate-x-1/2 z-[4] will-change-transform"
        >
          <Magnetic strength={0.14}>
            <button
              type="button"
              onClick={handleExploreClick}
              data-cursor="EXPLORAR"
              className="group relative flex items-center justify-center w-[144px] h-[144px] sm:w-[196px] sm:h-[196px] lg:w-[222px] lg:h-[222px] rounded-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#60A172]/60"
              aria-label="Explorar atuação da Averigua"
            >
              {/* Glowing Terracotta Dawn Corona */}
              <span
                aria-hidden="true"
                className="sun-corona absolute -inset-5 sm:-inset-7 rounded-full bg-[radial-gradient(circle,rgba(223,173,130,0.52)_0%,rgba(118,60,36,0.22)_52%,rgba(33,16,10,0)_74%)] blur-md transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              />
              {/* Core Sun Disc (Warm Mineral Sandstone derived from Averigua #763C24) */}
              <span className="relative flex flex-col items-center justify-center w-full h-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#F7E6D2_0%,#DFAD82_56%,#B86B43_100%)] shadow-[0_0_64px_rgba(184,107,67,0.48)] rotate-[11deg] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:rotate-[6deg] px-4 pb-6 sm:px-5 sm:pb-8 text-center">
                <span className="font-sans font-extrabold uppercase tracking-[0.06em] text-[#21100A] text-[10.5px] sm:text-[13px] lg:text-[14px] leading-[1.25]">
                  QUAL É O SEU
                  <br />
                  DESAFIO?
                </span>
                <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#21100A]/80 mt-1.5 sm:mt-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1.5" />
              </span>
            </button>
          </Magnetic>
        </div>

        {/* LAYER 2: Sunlit Foreground Granite & Highland Grass Ridge (occludes lower edge of sun!) */}
        <div
          ref={foregroundRidgeRef}
          aria-hidden="true"
          className="absolute inset-x-[-2%] bottom-[32%] sm:bottom-[5%] lg:bottom-[7%] w-[104%] will-change-transform z-[5]"
        >
          <Image
            src="/images/hero/hero-foreground-ridge.png"
            alt=""
            width={1344}
            height={756}
            priority
            sizes="100vw"
            className="w-full h-auto min-h-[195px] sm:min-h-[300px] object-cover object-bottom"
          />
        </div>

        {/* LAYER 1 & 0: Foreground Dark Earth Vignette + Scroll-Revealed Authority Strip + Organic Rock Cutout */}
        <div className="absolute inset-x-0 bottom-0 z-[6] flex flex-col justify-end">
          {/* Dark mountain foot gradient so authority strip reads cleanly */}
          <div className="w-full bg-gradient-to-t from-[#21100A] via-[#21100A]/95 to-transparent pt-14 sm:pt-32 pb-6 sm:pb-12 px-5 sm:px-6">
            <div
              ref={authorityStripRef}
              className="pointer-events-auto mx-auto max-w-[1220px]"
            >
              <p className="text-center font-mono text-[9.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#D6C6BC]/80 mb-4 sm:mb-5">
                Rigor técnico de campo para empresas em todo o Brasil
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 xl:gap-x-7 gap-y-2.5 border-t border-white/10 pt-4 sm:pt-5">
                {AUTHORITY_PILLARS.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-2 text-[11px] sm:text-xs font-medium text-white/90 tracking-wide whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#60A172] shrink-0" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Organic Jagged Rocky Escarpment Transition into #FAF7F2 */}
          <div className="relative w-full h-[40px] sm:h-[78px] lg:h-[96px] -mt-[1px] bg-[#21100A]">
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 120"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full block"
            >
              <path
                d="M0 58 L62 44 L118 52 L175 28 L244 46 L312 64 L390 38 L468 56 L535 76 L618 48 L698 62 L782 32 L856 54 L938 72 L1022 40 L1098 58 L1176 26 L1264 52 L1342 36 L1440 60 L1440 120 L0 120 Z"
                fill="#FAF7F2"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
