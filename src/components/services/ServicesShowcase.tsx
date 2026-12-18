"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { AVERIGUA } from "@/data/averigua";

const SERVICE_IMAGES: Record<string, string> = {
  "01": "/images/field/infraestrutura-serra.jpg",
  "02": "/images/field/sondagem-testemunhos.jpg",
  "03": "/images/field/hidrologia-batimetria.jpg",
  "04": "/images/field/sondagem-trado-solo.jpg",
  "05": "/images/field/monitoramento-agua.jpg",
  "06": "/images/field/prad-recuperacao.jpg",
  "07": "/images/field/estratos-geologicos.jpg",
  "08": "/images/field/piezometro-campo.jpg",
};

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const areasTrackRef = useRef<HTMLDivElement>(null);
  const fullscreenRef = useRef<HTMLElement>(null);

  const services = AVERIGUA.serviceAreas;
  const activeService = services[activeIndex];

  // Sync deep hash links like /servicos#geologia-geotecnia-e-riscos-geologicos
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const found = services.findIndex((s) => s.slug === hash);
      if (found >= 0) {
        setActiveIndex(found);
        setTimeout(() => {
          fullscreenRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [services]);

  // Keyboard navigation for fullscreen service showcase
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % services.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [services.length]);

  const selectServiceAndFocus = (idx: number) => {
    setActiveIndex(idx);
    fullscreenRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const slideAreas = (dir: -1 | 1) => {
    areasTrackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const nextService = () =>
    setActiveIndex((prev) => (prev + 1) % services.length);
  const prevService = () =>
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);

  return (
    <>
      {/* 1. HERO + CARROSSEL DE "ÁREAS DE ATUAÇÃO" */}
      <section className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-16 sm:pb-20 overflow-hidden">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#60A172]" />
                Portfólio Técnico Oficial · 01 a 08
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] font-light leading-[0.98] tracking-[-0.02em]">
                Áreas de atuação e serviços especializados.
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => slideAreas(-1)}
                aria-label="Área anterior"
                className="w-11 h-11 rounded-full border border-white/20 hover:border-[#60A172] hover:bg-[#60A172] text-white hover:text-[#21100A] inline-flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => slideAreas(1)}
                aria-label="Próxima área"
                className="w-11 h-11 rounded-full border border-white/20 hover:border-[#60A172] hover:bg-[#60A172] text-white hover:text-[#21100A] inline-flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Horizontal Carousel of "Áreas de Atuação" */}
        <div
          ref={areasTrackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 sm:px-8 lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((area, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={area.code}
                type="button"
                onClick={() => selectServiceAndFocus(idx)}
                className={`snap-start shrink-0 w-[265px] sm:w-[295px] text-left rounded-2xl border p-5 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#60A172] border-[#60A172] text-[#21100A] shadow-[0_16px_38px_rgba(96,161,114,0.3)]"
                    : "bg-white/[0.05] border-white/12 text-white hover:bg-white/[0.1] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isSelected ? "text-[#21100A]" : "text-[#7CC290]"
                    }`}
                  >
                    {area.code}
                  </span>
                  {area.isDifferential && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full font-mono text-[9px] uppercase tracking-[0.14em] px-2.5 py-0.5 ${
                        isSelected
                          ? "bg-[#21100A] text-[#7CC290]"
                          : "bg-[#60A172]/20 text-[#7CC290]"
                      }`}
                    >
                      <Sparkles className="w-2.5 h-2.5" />
                      IFC
                    </span>
                  )}
                </div>
                <h2
                  className={`font-serif text-2xl leading-tight ${
                    isSelected ? "text-[#21100A]" : "text-white"
                  }`}
                >
                  {area.shortTitle}
                </h2>
                <p
                  className={`text-xs mt-2 line-clamp-2 leading-relaxed ${
                    isSelected ? "text-[#21100A]/85" : "text-[#D6C6BC]"
                  }`}
                >
                  {area.tagline}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. CARROSSEL FULLSCREEN COM SERVIÇOS */}
      <section
        ref={fullscreenRef}
        id={activeService.slug}
        aria-label="Carrossel fullscreen de serviços"
        className="relative -mt-[1px] min-h-[88vh] w-full bg-[#21100A] text-white overflow-hidden flex items-center"
      >
        {/* Animated Fullscreen Background Photography */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.code}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={
                SERVICE_IMAGES[activeService.code] ??
                "/images/field/estratos-geologicos.jpg"
              }
              alt={activeService.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#21100A]/95 via-[#21100A]/82 to-[#21100A]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#21100A] via-transparent to-[#21100A]/40" />
          </motion.div>
        </AnimatePresence>

        {/* Fullscreen Slide Content */}
        <div className="relative z-10 mx-auto max-w-[1240px] w-full px-6 sm:px-8 py-20 sm:py-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
            >
              {/* LEFT: Title, Summary & Deliverables */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#60A172] text-[#21100A] font-mono text-xs font-bold px-3.5 py-1">
                    SERVIÇO {activeService.code} / 08
                  </span>
                  {activeService.isDifferential && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#60A172]/50 bg-[#60A172]/15 text-[#7CC290] font-mono text-[11px] uppercase tracking-[0.16em] px-3.5 py-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Assessoria Estratégica · Diferencial IFC
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.7rem] font-light leading-[1.03] tracking-[-0.02em]">
                  {activeService.title}
                </h2>

                <p className="text-base sm:text-lg text-white/88 leading-relaxed">
                  {activeService.summary}
                </p>

                {/* Ideal Sectors */}
                <div className="space-y-2 pt-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#7CC290]">
                    Setores Principais
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeService.idealFor.map((sector) => (
                      <span
                        key={sector}
                        className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs text-white/90 backdrop-blur-sm"
                      >
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary CTA */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contato?servico=${activeService.slug}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] font-semibold text-[11px] sm:text-xs uppercase tracking-[0.12em] px-6 sm:px-7 py-4 transition-all"
                  >
                    <span>Solicitar escopo técnico</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* RIGHT: Detailed Scope Checklist Card */}
              <div className="lg:col-span-6 rounded-3xl bg-[#21100A]/85 border border-white/15 p-6 sm:p-9 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.45)] space-y-6">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#7CC290] whitespace-nowrap">
                    Escopo Técnico
                  </span>
                  <span className="font-mono text-xs text-white/55 whitespace-nowrap shrink-0">
                    {activeService.items.length} frentes
                  </span>
                </div>

                <ul className="space-y-3.5">
                  {activeService.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-white/90 leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#60A172]/25 text-[#7CC290] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/10">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#D6C6BC] mb-2.5">
                    Principais Entregáveis
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeService.deliverables.map((del) => (
                      <span
                        key={del}
                        className="rounded-lg bg-white/[0.06] border border-white/10 px-3 py-1.5 font-mono text-[11px] text-[#7CC290]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Fullscreen Controls Bar */}
          <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {services.map((s, idx) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ir para serviço ${s.code}: ${s.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-10 bg-[#60A172]"
                      : "w-2.5 bg-white/25 hover:bg-white/55"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevService}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#60A172] hover:bg-[#60A172] text-white hover:text-[#21100A] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-2.5 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={nextService}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#60A172] hover:bg-[#60A172] text-white hover:text-[#21100A] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-2.5 transition-all cursor-pointer"
              >
                <span>Próximo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DÚVIDAS FREQUENTES OFICIAIS (PORTFÓLIO DEZ/2026) */}
      <section className="bg-[#FAF7F2] text-[#2E221D] py-24 sm:py-32 px-6 sm:px-8">
        <div className="mx-auto max-w-[1000px]">
          <div className="text-center space-y-4 mb-14">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
              Perguntas Frequentes
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#3D1F14] leading-tight">
              Dúvidas comuns antes de contratar um estudo.
            </h2>
          </div>

          <div className="space-y-3">
            {AVERIGUA.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-[#E2D7CC] overflow-hidden transition-colors hover:border-[#763C24]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#3D1F14] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#763C24] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-sm sm:text-[15px] text-[#615149] leading-relaxed border-t border-[#F2ECE4]">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
