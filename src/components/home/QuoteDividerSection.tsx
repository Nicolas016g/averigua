"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

const QUOTES = [
  {
    text: "Não existe sustentabilidade consistente sem compreender profundamente a rocha, o solo e as águas que sustentam cada território.",
    author: "Princípio Técnico Averigua",
    context: "Geologia Aplicada & Meio Ambiente",
  },
  {
    text: "O presente é a chave do passado — e o estudo rigoroso da Terra é a chave para decisões seguras no futuro.",
    author: "Inspirado em James Hutton (1726–1797)",
    context: "Fundador da Geologia Moderna",
  },
  {
    text: "Prevenir riscos geológicos e passivos ambientais em campo custa uma fração do impacto de corrigi-los tarde demais.",
    author: "Engenharia & Governança Ambiental",
    context: "Licenciamento, Geotecnia e Padrões IFC",
  },
];

export function QuoteDividerSection() {
  const [index, setIndex] = useState(0);
  const current = QUOTES[index];

  return (
    <section
      aria-label="Citações e reflexões"
      className="relative bg-[#21100A] text-white py-24 sm:py-32 px-6 sm:px-8 overflow-hidden border-y border-white/10"
    >
      {/* Top Averigua Earth-to-Canopy Strata Accent */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] strata-ribbon opacity-85" />

      {/* Subtle Official Averigua Monogram Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[460px] opacity-[0.05] brightness-0 invert"
      >
        <Image
          src="/images/logos/logo-mark-color.png"
          alt=""
          width={460}
          height={268}
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Subtle Averigua Earth & Canopy Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(118,60,36,0.32)_0%,rgba(96,161,114,0.12)_42%,transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-[1000px] text-center space-y-10">
        <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#7CC290]">
          <span className="h-[1px] w-8 bg-[#763C24]" />
          <span>Perspectiva Geológica</span>
          <span className="h-[1px] w-8 bg-[#60A172]" />
        </div>

        <div className="min-h-[210px] sm:min-h-[175px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <p className="font-serif italic font-light text-3xl sm:text-4xl lg:text-[2.95rem] leading-[1.2] tracking-[-0.01em] text-white/95">
                “{current.text}”
              </p>
              <footer className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
                <span className="font-semibold text-[#7CC290] tracking-wide">
                  {current.author}
                </span>
                <span className="hidden sm:inline text-white/25">•</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D6C6BC]">
                  {current.context}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Interactive Quote Selector Dots */}
        <div className="flex items-center justify-center gap-3">
          {QUOTES.map((q, idx) => {
            const active = idx === index;
            return (
              <button
                key={q.author}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Ver citação ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? "w-10 bg-[#60A172]"
                    : "w-2.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
