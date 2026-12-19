import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { AlabardaFooter } from "@/components/layout/AlabardaFooter";

export function Footer() {
  return (
    <footer className="relative bg-[#21100A] text-white overflow-hidden">
      {/* Top Official Averigua Earth-to-Canopy Bar (#763C24 -> #60A172) */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#763C24] via-[#A15B3E] to-[#60A172]"
      />

      {/* Subtle Topographic Watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 500"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.05]"
      >
        <path
          d="M-60 410 C 260 280, 560 460, 880 310 C 1140 190, 1320 340, 1520 220"
          stroke="#D6C6BC"
          strokeWidth="1.2"
        />
        <path
          d="M-40 310 C 280 180, 590 360, 910 210 C 1170 90, 1340 240, 1540 120"
          stroke="#D6C6BC"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-[1240px] px-6 sm:px-8 pt-20 pb-12">
        {/* Top Row: Brand Manifesto & Direct CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logos/logo-horizontal-white.png"
                alt="Averigua — Geologia e Soluções Ambientais"
                width={220}
                height={70}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#D6C6BC] max-w-md">
              Consultoria técnica em geologia, solo, licenciamento e gestão de
              riscos ambientais. Desde {AVERIGUA.foundedYear}, apoiamos empresas
              de mineração, infraestrutura, indústria e energia em decisões
              seguras do diagnóstico de campo à conformidade regulatória.
            </p>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7CC290]">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {AVERIGUA.headquarters} · {AVERIGUA.coverage}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {AVERIGUA.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#7CC290] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contato"
                  className="hover:text-[#7CC290] transition-colors"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Service Areas */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
              Especialidades
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {AVERIGUA.serviceAreas.slice(0, 5).map((area) => (
                <li key={area.code}>
                  <Link
                    href={`/servicos#${area.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {area.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/servicos#due-diligence-financiamento-e-sustentabilidade"
                  className="text-[#7CC290] hover:text-white transition-colors"
                >
                  ESIA (Padrões IFC)
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
              Atendimento Direto
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={AVERIGUA.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/85 hover:text-[#7CC290] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#60A172] shrink-0" />
                <span>{AVERIGUA.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${AVERIGUA.contact.email}`}
                className="flex items-center gap-3 text-white/85 hover:text-[#7CC290] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#60A172] shrink-0" />
                <span>{AVERIGUA.contact.email}</span>
              </a>
              <a
                href={AVERIGUA.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/85 hover:text-[#7CC290] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#60A172] shrink-0" />
                <span>{AVERIGUA.contact.instagramHandle}</span>
              </a>
            </div>

            <div className="pt-3">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#60A172]/50 bg-[#60A172]/14 hover:bg-[#60A172] text-[#7CC290] hover:text-[#21100A] text-[11px] font-semibold uppercase tracking-[0.12em] px-5 py-2.5 transition-all duration-300"
              >
                <span>Iniciar conversa técnica</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Coordinates */}
        <div className="pt-8 pr-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {AVERIGUA.fullName}. Todos os direitos
            reservados.
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] text-white/45">
            {AVERIGUA.coordinates} · {AVERIGUA.tagline.toUpperCase()}
          </p>
        </div>

        {/* Assinatura padrão Alabarda */}
        <div className="mt-6 pt-5 pb-32 sm:pb-0 border-t border-white/10 flex items-center justify-center">
          <AlabardaFooter className="text-white/65" />
        </div>
      </div>
    </footer>
  );
}
