"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Droplets, Layers, Mountain, Sprout } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const STRATA_LAYERS = [
  {
    depth: "0 m · Superfície",
    code: "ESTRATO 01",
    title: "Relevo, Bioma & Uso Sustentável do Território",
    icon: Sprout,
    accent: "#60A172",
    summary:
      "Tudo o que existe na superfície — florestas, rios, cidades, rodovias e áreas produtivas — responde diretamente à forma do relevo e à capacidade de suporte do terreno abaixo dela.",
    connection:
      "O planejamento territorial baseado em geomorfologia evita ocupações em áreas instáveis, reduz desmatamento desnecessário e protege nascentes desde o traçado inicial.",
  },
  {
    depth: "-2 a -15 m · Solo",
    code: "ESTRATO 02",
    title: "Solo, Erosão & Passivos Ambientais (GAC)",
    icon: Layers,
    accent: "#763C24",
    summary:
      "O solo atua como filtro natural, suporte de fundações e reservatório de nutrientes — mas também acumula contaminantes industriais e sofre erosão acelerada quando mal manejado.",
    connection:
      "Investigações pedológicas, sondagens a trado e SPT e gerenciamento de áreas contaminadas preservam a saúde humana, evitam voçorocas e garantem recuperação ambiental efetiva.",
  },
  {
    depth: "-15 m a -60 m · Zona Saturada",
    code: "ESTRATO 03",
    title: "Aquíferos, Drenagem & Segurança Hídrica",
    icon: Droplets,
    accent: "#447E55",
    summary:
      "Águas superficiais e subterrâneas formam um único sistema conectado. Alterações na infiltração, captação ou drenagem repercutem por quilômetros na bacia hidrográfica.",
    connection:
      "Estudos hidrogeológicos, poços de monitoramento e outorgas asseguram uso sustentável da água e mitigam riscos de inundações e contaminação de mananciais.",
  },
  {
    depth: "-60 m+ · Embasamento Rochoso",
    code: "ESTRATO 04",
    title: "Maciços Rochosos, Mineração & Estabilidade",
    icon: Mountain,
    accent: "#A15B3E",
    summary:
      "Fraturas, falhas, resistência mecânica e cavidades naturais (espeleologia) na rocha determinam a segurança de encostas, túneis, metrôs, ferrovias e frentes minerárias.",
    connection:
      "Conhecer a estrutura geológica profunda permite obras de grande porte mais seguras, menor geração de rejeitos e conformidade ambiental de padrão internacional (IFC).",
  },
];

export function GeologySustainabilitySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STRATA_LAYERS[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <section
      aria-label="Geologia, Meio Ambiente e Sustentabilidade"
      className="relative bg-[#FAF7F2] text-[#2E221D] py-16 sm:py-28 px-6 sm:px-8"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
              <Layers className="w-3.5 h-3.5 text-[#60A172]" />
              Geologia & Sustentabilidade
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.03] tracking-[-0.02em] text-[#3D1F14]">
              A sustentabilidade real começa abaixo da superfície.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#615149] leading-relaxed">
              Meio ambiente não é apenas o que se vê na paisagem: é a integração
              viva entre{" "}
              <strong className="text-[#763C24] font-semibold">
                rocha, solo, água e ecossistemas
              </strong>
              . Explore as camadas geológicas abaixo para entender como cada
              profundidade orienta decisões ambientais mais seguras.
            </p>
          </div>
        </Reveal>

        {/* Interactive Strata Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Interactive Depth Strata Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {STRATA_LAYERS.map((layer, idx) => {
              const Icon = layer.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={layer.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  data-cursor="ESTRATO"
                  className={`group text-left rounded-2xl border p-5 averigua-card cursor-pointer ${
                    isSelected
                      ? "bg-[#321910] border-[#763C24] text-white shadow-[0_18px_40px_rgba(50,25,16,0.2)]"
                      : "bg-white/90 border-[#E2D7CC] hover:border-[#763C24] text-[#2E221D]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                        isSelected ? "text-[#7CC290]" : "text-[#763C24]"
                      }`}
                    >
                      {layer.code} · {layer.depth}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#60A172] text-[#21100A]"
                          : "bg-[#F2ECE4] text-[#763C24]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <h3
                    className={`font-serif text-xl sm:text-2xl leading-snug ${
                      isSelected ? "text-white" : "text-[#3D1F14]"
                    }`}
                  >
                    {layer.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Dramatic Geological Cross-Section Visual + Active Layer Deep Readout */}
          <div className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden bg-[#321910] text-white border border-[#5A301F] shadow-[0_24px_60px_rgba(50,25,16,0.18)]">
            <div className="relative h-[270px] sm:h-[330px] w-full overflow-hidden">
              <Image
                src="/images/field/estratos-geologicos.jpg"
                alt="Afloramento rochoso estratificado e Mata Atlântica sobre maciço brasileiro"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700"
                style={{
                  transform: `scale(${1 + activeIdx * 0.035}) translateY(${-activeIdx * 2}%)`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#321910] via-[#321910]/35 to-transparent" />

              {/* Depth Horizon Indicator Line */}
              <div
                aria-hidden="true"
                className="absolute left-6 right-6 flex items-center gap-3 transition-all duration-500"
                style={{ top: `${18 + activeIdx * 21}%` }}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#7CC290] shadow-[0_0_16px_#60A172]" />
                <span className="h-[1px] flex-1 bg-gradient-to-r from-[#7CC290] to-transparent" />
                <span className="rounded-full bg-[#21100A]/88 border border-[#60A172]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7CC290] backdrop-blur-md">
                  {active.depth}
                </span>
              </div>
            </div>

            <div className="flex-1 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.code}
                  initial={{ opacity: 0, y: 10, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(3px)" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-white"
                      style={{ backgroundColor: active.accent }}
                    >
                      <ActiveIcon className="w-4 h-4 text-white" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CC290]">
                      {active.code}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl text-white leading-tight">
                    {active.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed">
                    {active.summary}
                  </p>

                  <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 sm:p-5">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CC290] mb-1.5">
                      Ligação com Sustentabilidade & Empreendimentos
                    </span>
                    <p className="text-xs sm:text-sm text-[#D6C6BC] leading-relaxed">
                      {active.connection}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10">
                <span className="font-mono text-[11px] text-white/55 whitespace-nowrap">
                  0{activeIdx + 1} / 04 CAMADAS DO MEIO FÍSICO
                </span>
                <Link
                  href="/blog/montanhas-no-brasil"
                  className="editorial-link inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#7CC290] hover:text-white transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <span>Ler artigo técnico</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
