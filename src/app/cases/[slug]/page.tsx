import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  MapPin,
} from "lucide-react";
import { CASE_STUDIES, getCaseBySlug } from "@/data/cases";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseBySlug(slug);
  if (!cs) return { title: "Case não encontrado" };

  return {
    title: `${cs.title} (${cs.stateUf})`,
    description: cs.summary,
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseBySlug(slug);

  if (!cs) {
    notFound();
  }

  const currentIdx = CASE_STUDIES.findIndex((item) => item.slug === cs.slug);
  const nextCase = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  return (
    <>
      {/* FULL-BLEED EDITORIAL CASE HERO */}
      <section className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-16 sm:pb-24 px-6 sm:px-8 overflow-hidden">
        <div className="mx-auto max-w-[1140px] space-y-8">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D6C6BC] hover:text-[#7CC290] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o Mapa de Cases</span>
          </Link>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#60A172] text-[#21100A] font-mono text-[11px] font-bold uppercase tracking-[0.14em] px-3.5 py-1">
                {cs.code} · {cs.sector}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7CC290]">
                <MapPin className="w-3.5 h-3.5" />
                {cs.locationLabel}
              </span>
              <span className="font-mono text-[11px] text-white/55">
                {cs.year}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-light leading-[1.02] tracking-[-0.02em] max-w-4xl">
              {cs.title}
            </h1>

            <p className="text-base sm:text-lg text-[#D6C6BC] max-w-3xl leading-relaxed">
              {cs.summary}
            </p>
          </div>

          {/* Framed Cover Image */}
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
            <Image
              src={cs.coverImage}
              alt={cs.title}
              fill
              priority
              sizes="(max-width: 1140px) 100vw, 1140px"
              className="object-cover"
            />
          </div>

          {/* Impact Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {cs.impactMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-5"
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#D6C6BC]">
                  {metric.label}
                </span>
                <span className="block font-serif text-2xl sm:text-3xl text-[#7CC290] mt-1">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL BREAKDOWN */}
      <section className="bg-[#FAF7F2] text-[#2E221D] py-20 sm:py-28 px-6 sm:px-8">
        <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: Challenge & Methodology */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
                01 · Contexto & Desafio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#3D1F14]">
                O desafio técnico em campo
              </h2>
              <p className="text-base text-[#615149] leading-relaxed">
                {cs.challenge}
              </p>
            </div>

            <div className="space-y-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
                02 · Metodologia Aplicada
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#3D1F14]">
                Atuação geológica e ambiental
              </h2>
              <ul className="space-y-4">
                {cs.methodology.map((step, idx) => (
                  <li
                    key={step}
                    className="rounded-2xl bg-white border border-[#E2D7CC] p-5 flex items-start gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-white bg-[#763C24] rounded-lg px-2.5 py-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-[15px] text-[#2E221D] leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT: Deliverables & Related Service */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl bg-[#321910] text-white p-7 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CC290]">
                  Entregáveis Técnicos
                </span>
                <FileCheck2 className="w-5 h-5 text-[#60A172]" />
              </div>

              <ul className="space-y-3.5">
                {cs.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#7CC290] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C6BC]">
                  Área do Portfólio Relacionada
                </span>
                <p className="font-serif text-xl text-white">
                  {cs.serviceAreaCode} | {cs.serviceAreaName}
                </p>
                <Link
                  href="/contato"
                  className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] font-semibold text-xs uppercase tracking-[0.14em] px-6 py-3.5 transition-colors mt-2"
                >
                  <span>Tenho uma demanda semelhante</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Next Case Navigation Card */}
            <Link
              href={`/cases/${nextCase.slug}`}
              className="group block rounded-3xl bg-white border border-[#E2D7CC] hover:border-[#763C24] p-6 transition-all"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#763C24]">
                Próximo Case · {nextCase.stateUf}
              </span>
              <div className="flex items-center justify-between gap-4 mt-2">
                <span className="font-serif text-2xl text-[#3D1F14] group-hover:text-[#447E55] transition-colors leading-snug">
                  {nextCase.title}
                </span>
                <ArrowRight className="w-5 h-5 text-[#763C24] shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </aside>
        </div>
      </section>

      <ContactInviteSection />
    </>
  );
}
