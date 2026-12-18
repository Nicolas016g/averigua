"use client";

import { Building2, Compass, Factory, Mountain, ShieldCheck, TrainFront, Trees, Zap } from "lucide-react";
import { CLIENT_CAROUSEL_ITEMS } from "@/data/clients";
import { Reveal } from "@/components/ui/Reveal";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "metro-trem": TrainFront,
  mineracao: Mountain,
  rodovias: Compass,
  industria: Factory,
  metalurgia: Building2,
  energia: Zap,
  "parques-turismo": Trees,
  financiadores: ShieldCheck,
};

export function ClientCarouselSection() {
  const doubled = [...CLIENT_CAROUSEL_ITEMS, ...CLIENT_CAROUSEL_ITEMS];

  return (
    <section
      id="panorama-averigua"
      aria-label="Clientes e Setores Atendidos"
      className="relative bg-[#FAF7F2] text-[#2E221D] pt-12 sm:pt-16 pb-20 sm:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 mb-10 sm:mb-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#60A172]" />
              Clientes & Setores de Contratação Direta
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.06] tracking-[-0.02em] text-[#3D1F14]">
              Empresas que confiam no nosso rigor técnico em campo.
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#615149] max-w-md leading-relaxed">
            Atuamos diretamente junto a contratantes de infraestrutura,
            mineração, indústria, metalurgia e energia — entregando diagnósticos
            geológicos e licenciamento sem intermediários.
          </p>
        </Reveal>
      </div>

      {/* Seamless Infinite Marquee with edge fades */}
      <div className="relative w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#FAF7F2] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#FAF7F2] to-transparent z-10"
        />

        <div className="flex w-max animate-marquee gap-4 sm:gap-5 px-4">
          {doubled.map((item, idx) => {
            const Icon = ICON_MAP[item.id] ?? Compass;
            return (
              <div
                key={`${item.id}-${idx}`}
                data-cursor="SETOR"
                className="group relative overflow-hidden w-[280px] sm:w-[320px] shrink-0 rounded-2xl bg-white/95 border border-[#E2D7CC] hover:border-[#763C24]/65 px-6 py-5 averigua-card hover:shadow-[0_18px_36px_rgba(118,60,36,0.1)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] strata-ribbon opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#763C24]/10 group-hover:bg-[#763C24] text-[#763C24] group-hover:text-white transition-colors duration-400">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#447E55]">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-serif text-[22px] leading-snug text-[#3D1F14] group-hover:text-[#763C24] transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-xs text-[#615149] mt-1.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Institutional Standards Strip */}
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2D7CC] pt-6 text-xs text-[#615149]">
          <span className="font-mono uppercase tracking-[0.18em] text-[10px] text-[#763C24] shrink-0">
            Conformidade & Padrões Técnicos
          </span>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.1em] text-[#3D1F14]/85">
            {[
              "CETESB",
              "IBAMA · CTF/APP",
              "PADRÕES IFC",
              "ABNT / NBR GEOTECNIA",
              "CREA / ART",
            ].map((std) => (
              <span
                key={std}
                className="rounded-full bg-[#F2ECE4] border border-[#E2D7CC] px-3 py-1 whitespace-nowrap"
              >
                {std}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
