import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/MagneticButton";

export function ContactInviteSection() {
  return (
    <section
      aria-label="Convite para contato"
      className="relative bg-[#FAF7F2] text-[#2E221D] py-20 sm:py-28 px-6 sm:px-8"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="relative rounded-[2rem] bg-[#321910] text-white overflow-hidden px-7 sm:px-12 lg:px-16 py-14 sm:py-20 shadow-[0_30px_80px_rgba(50,25,16,0.22)]">
            {/* Top Official Averigua Earth-to-Canopy Strata Ribbon */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 strata-ribbon" />

            {/* Subtle Official Monogram Watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute right-8 bottom-5 w-[210px] opacity-[0.055] brightness-0 invert"
            >
              <Image
                src="/images/logos/logo-mark-color.png"
                alt=""
                width={210}
                height={122}
                className="w-full h-auto"
              />
            </div>

            {/* Warm Canopy & Earth Corner Auras */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(96,161,114,0.28)_0%,transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(118,60,36,0.45)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#60A172]" />
                  Contratação Direta · Sem Intermediários
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-light leading-[1.03] tracking-[-0.02em]">
                  Precisa de um diagnóstico geológico ou estudo ambiental?
                </h2>
                <p className="text-sm sm:text-base text-[#D6C6BC] max-w-xl leading-relaxed">
                  Converse diretamente com nossa liderança técnica para
                  enquadrar licenças, planejar sondagens, responder a exigências
                  da CETESB/IBAMA ou estruturar estudos conforme os Padrões IFC.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3.5">
                <Magnetic strength={0.1} className="w-full">
                  <Link
                    href="/contato"
                    data-cursor="CONVERSAR"
                    className="group w-full inline-flex items-center justify-between gap-3 whitespace-nowrap rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] font-semibold text-[11px] sm:text-[13px] uppercase tracking-[0.11em] sm:tracking-[0.14em] px-6 sm:px-7 py-4 transition-all duration-400 hover:shadow-[0_0_32px_rgba(96,161,114,0.45)]"
                  >
                    <span>Solicitar Proposta Técnica</span>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Magnetic>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={AVERIGUA.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="WHATSAPP"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#60A172] text-white text-xs font-medium px-5 py-3.5 transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4 text-[#7CC290]" />
                    <span>{AVERIGUA.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${AVERIGUA.contact.email}`}
                    data-cursor="E-MAIL"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/12 hover:border-[#7CC290] text-white text-xs font-medium px-5 py-3.5 transition-all duration-300"
                  >
                    <Mail className="w-4 h-4 text-[#7CC290]" />
                    <span>E-mail Direto</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
