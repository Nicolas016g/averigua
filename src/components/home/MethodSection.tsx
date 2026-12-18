"use client";

import {
  CheckCircle2,
  Compass,
  Eye,
  FileCheck2,
  HeartHandshake,
  Microscope,
  Shield,
  Target,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const PRINCIPLES = [
  {
    icon: Target,
    label: "Missão",
    title: "Decisões seguras a partir do meio físico",
    text: "Traduzir a complexidade da geologia, do solo e da legislação ambiental em diagnósticos claros, executáveis e seguros para empreendimentos em todo o Brasil.",
  },
  {
    icon: Eye,
    label: "Visão",
    title: "Referência em contratação corporativa direta",
    text: "Ser a consultoria geológico-ambiental de confiança direta para empresas de infraestrutura, mineração, indústria e energia, reconhecida pelo rigor científico e aderência a padrões internacionais.",
  },
  {
    icon: Shield,
    label: "Valores",
    title: "Rigor técnico, ética e presença de campo",
    text: "Responsabilidade técnica sem atalhos, transparência frente a órgãos ambientais e financiadores, visão multidisciplinar e compromisso genuíno com a segurança das pessoas e do território.",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    icon: Compass,
    title: "Leitura de Escopo & Enquadramento",
    desc: "Avaliamos as características do empreendimento, a etapa do projeto, restrições territoriais e exigências regulatórias (CETESB, IBAMA, órgãos estaduais ou padrões IFC).",
  },
  {
    num: "02",
    icon: Microscope,
    title: "Investigação de Campo & Sondagens",
    desc: "Atuação direta no terreno: mapeamento geológico-geotécnico, sondagens a trado/SPT, coleta de solo e água, instalação de piezômetros e caracterização de riscos.",
  },
  {
    num: "03",
    icon: FileCheck2,
    title: "Estudos Técnicos & Aprovação",
    desc: "Elaboração e coordenação de EIA/RIMA, PBA, GAC, outorgas, PGR/PAE e ESIA com rastreabilidade científica, acompanhamento protocolar e atendimento ágil a exigências.",
  },
  {
    num: "04",
    icon: CheckCircle2,
    title: "Gestão, Monitoramento & Evolução",
    desc: "Controle contínuo de obras, condicionantes, águas, erosão e PRAD — integrando especialistas complementares habilitados sempre que a complexidade exigir.",
  },
];

export function MethodSection() {
  return (
    <section
      aria-label="Método de atuação Averigua"
      className="relative bg-[#F2ECE4] text-[#2E221D] py-16 sm:py-28 px-6 sm:px-8 border-y border-[#E2D7CC]"
    >
      <div className="mx-auto max-w-[1240px] space-y-16">
        {/* Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
              <Compass className="w-3.5 h-3.5 text-[#60A172]" />
              Método de Atuação Averigua
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.03] tracking-[-0.02em] text-[#3D1F14]">
              Princípios sólidos, escopo sob medida e rigor de campo.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#615149] leading-relaxed">
              Cada projeto nasce das condições reais do terreno e da fase do seu
              empreendimento — do planejamento de viabilidade à operação
              contínua, com interlocução direta e técnica.
            </p>
          </div>
        </Reveal>

        {/* Missão, Visão e Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={idx * 0.08}>
                <div className="group relative overflow-hidden h-full rounded-3xl bg-[#FAF7F2] border border-[#E2D7CC] hover:border-[#763C24]/70 p-7 sm:p-8 flex flex-col justify-between gap-6 averigua-card hover:shadow-[0_20px_44px_rgba(118,60,36,0.1)]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] strata-ribbon opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                  />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24] font-semibold">
                        {item.label}
                      </span>
                      <span className="w-10 h-10 rounded-2xl bg-[#763C24] group-hover:bg-[#60A172] text-white group-hover:text-[#21100A] flex items-center justify-center transition-colors duration-400">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-[26px] leading-snug text-[#3D1F14]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#615149] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-[2px] w-10 bg-[#763C24]/45 group-hover:w-16 group-hover:bg-[#60A172] transition-all duration-500" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 4-Step Field Methodology */}
        <div className="rounded-3xl bg-[#321910] text-white p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(50,25,16,0.18)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                Como Trabalhamos
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-light mt-1">
                Do diagnóstico inicial à conformidade sustentável
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#D6C6BC]">
              4 ETAPAS INTEGRADAS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {WORKFLOW_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 space-y-4 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#7CC290]">
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#60A172]" />
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl text-white leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#D6C6BC] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Supporting Social Arm — subtle, faithful to Dec 2026 Ata weighting */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-9 h-9 rounded-full bg-[#60A172]/20 text-[#7CC290] flex items-center justify-center shrink-0">
                <HeartHandshake className="w-4 h-4" />
              </span>
              <p className="text-xs sm:text-sm text-[#D6C6BC] leading-relaxed max-w-3xl">
                <strong className="text-white font-medium">
                  Impacto Social Aplicado:
                </strong>{" "}
                além da atuação corporativa, a Averigua contribui com pareceres
                e projetos sociais ligados a riscos urbanos críticos, como áreas
                de deslizamento e contaminação de rios.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
