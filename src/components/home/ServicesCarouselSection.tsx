"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { Reveal } from "@/components/ui/Reveal";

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

export function ServicesCarouselSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 370;
    const nextIdx = Math.min(
      AVERIGUA.serviceAreas.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    setActiveIndex(nextIdx);
  };

  const slideBy = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 390, behavior: "smooth" });
  };

  return (
    <section
      aria-label="Carrossel de serviços Averigua"
      className="relative bg-[#FAF7F2] text-[#2E221D] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60A172]" />
              Portfólio Oficial · 01 a 08
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.03] tracking-[-0.02em] text-[#3D1F14]">
              Nossas áreas de atuação técnica.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => slideBy(-1)}
              aria-label="Serviço anterior"
              className="w-12 h-12 rounded-full border border-[#763C24]/25 hover:border-[#763C24] hover:bg-[#763C24] text-[#763C24] hover:text-white inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => slideBy(1)}
              aria-label="Próximo serviço"
              className="w-12 h-12 rounded-full border border-[#763C24]/25 hover:border-[#763C24] hover:bg-[#763C24] text-[#763C24] hover:text-white inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link
              href="/servicos"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#763C24] hover:bg-[#5C2E1B] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors ml-2"
            >
              <span>Ver página de serviços</span>
              <ArrowUpRight className="w-4 h-4 text-[#B9DFC4]" />
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Horizontal Snap Card Track */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-6 sm:px-8 lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))] pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {AVERIGUA.serviceAreas.map((service) => {
          const imgSrc =
            SERVICE_IMAGES[service.code] ?? "/images/field/estratos-geologicos.jpg";

          return (
            <article
              key={service.code}
              data-cursor="SERVIÇO ↗"
              className={`group snap-start shrink-0 w-[300px] sm:w-[370px] rounded-3xl overflow-hidden border flex flex-col justify-between averigua-card ${
                service.isDifferential
                  ? "bg-[#321910] text-white border-[#5A301F] shadow-[0_20px_50px_rgba(50,25,16,0.22)] hover:shadow-[0_28px_60px_rgba(50,25,16,0.3)]"
                  : "bg-white text-[#2E221D] border-[#E2D7CC] hover:border-[#763C24]/75 shadow-[0_12px_36px_rgba(50,25,16,0.06)] hover:shadow-[0_24px_50px_rgba(118,60,36,0.12)]"
              }`}
            >
              <div>
                {/* Image Header */}
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={imgSrc}
                    alt={service.title}
                    fill
                    sizes="370px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-[#21100A]/85 text-[#7CC290] font-mono text-xs font-medium px-3 py-1 backdrop-blur-md border border-white/15">
                      {service.code}
                    </span>
                    {service.isDifferential && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#60A172] text-[#21100A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1">
                        <Sparkles className="w-3 h-3" />
                        Diferencial IFC
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 space-y-3.5">
                  <h3
                    className={`font-serif text-[26px] leading-[1.14] ${
                      service.isDifferential ? "text-white" : "text-[#3D1F14]"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      service.isDifferential
                        ? "text-[#D6C6BC]"
                        : "text-[#615149]"
                    }`}
                  >
                    {service.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.deliverables.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] ${
                          service.isDifferential
                            ? "bg-white/10 text-white/90"
                            : "bg-[#F2ECE4] text-[#763C24]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-2">
                <Link
                  href={`/servicos#${service.slug}`}
                  className={`inline-flex items-center gap-2 whitespace-nowrap text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] transition-colors ${
                    service.isDifferential
                      ? "text-[#7CC290] hover:text-white"
                      : "text-[#763C24] hover:text-[#447E55]"
                  }`}
                >
                  <span>Explorar escopo completo</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Carousel Progress Bar */}
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 mt-4 flex items-center justify-between gap-4">
        <div className="h-1 flex-1 max-w-xs rounded-full bg-[#E2D7CC] overflow-hidden">
          <div
            className="h-full bg-[#763C24] transition-all duration-300 rounded-full"
            style={{
              width: `${((activeIndex + 1) / AVERIGUA.serviceAreas.length) * 100}%`,
            }}
          />
        </div>
        <span className="font-mono text-xs text-[#615149]">
          0{activeIndex + 1} / 0{AVERIGUA.serviceAreas.length}
        </span>
      </div>
    </section>
  );
}
