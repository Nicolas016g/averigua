import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  MapPin,
  Mic2,
  Play,
  Radio,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { Reveal } from "@/components/ui/Reveal";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export const metadata = {
  title: "Quem Somos",
  description:
    "Conheça a Averigua Consultoria Ambiental, nossa equipe multidisciplinar e a trajetória de Thamiris Basilio, Geóloga, Fundadora e Responsável Técnica.",
};

const DISCIPLINE_DETAILS: {
  area: string;
  role: string;
  focus: string;
}[] = [
  {
    area: "Geologia",
    role: "Núcleo Principal",
    focus:
      "Mapeamento geológico, caracterização de maciços rochosos, sondagens a trado e SPT, hidrogeologia, áreas contaminadas e espeleologia.",
  },
  {
    area: "Engenharia Ambiental",
    role: "Licenciamento & Gestão",
    focus:
      "Coordenação de EIA/RIMA, PBA, planos de controle, monitoramento de água, ar, ruído e gestão de resíduos e efluentes.",
  },
  {
    area: "Engenharia Civil",
    role: "Geotecnia & Drenagem",
    focus:
      "Estabilidade de taludes e encostas, interfaces com obras lineares (rodovias, ferrovias, metrô) e dispositivos de drenagem.",
  },
  {
    area: "Geografia & Geoprocessamento",
    role: "Inteligência Territorial",
    focus:
      "Zoneamento ambiental, cartografia temática, cartas de suscetibilidade a riscos, georreferenciamento e análise espacial.",
  },
  {
    area: "Arquitetura e Urbanismo",
    role: "Planejamento & Restrições",
    focus:
      "Compatibilização entre uso e ocupação do solo, interfaces urbanas, áreas turísticas e diretrizes de implantação.",
  },
  {
    area: "Gestão Ambiental",
    role: "Conformidade & Governança",
    focus:
      "Gestão ambiental de obras, atendimento a condicionantes, CTF/APP, RAPP/IBAMA, due diligence e aderência a padrões IFC.",
  },
  {
    area: "Direito Ambiental",
    role: "Segurança Regulatória",
    focus:
      "Enquadramento legal de empreendimentos, análise de exigências junto a CETESB/IBAMA e mitigação de passivos regulatórios.",
  },
  {
    area: "Biologia",
    role: "Apoio Integrado",
    focus:
      "Integração complementar em programas de recuperação de áreas degradadas (PRAD), diagnósticos e condicionantes de fauna/flora.",
  },
];

export default function QuemSomosPage() {
  const { thamiris } = AVERIGUA;

  return (
    <>
      {/* HERO HEADER */}
      <section className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-20 sm:pb-28 px-6 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(96,161,114,0.2)_0%,transparent_68%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                <Compass className="w-3.5 h-3.5" />
                Quem Somos · Desde {AVERIGUA.foundedYear}
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.6rem] font-light leading-[0.98] tracking-[-0.025em]">
                Ciência da Terra aplicada a grandes decisões corporativas.
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm sm:text-base text-[#D6C6BC] leading-relaxed">
                Fundada em {AVERIGUA.foundedYear} em{" "}
                <strong className="text-white font-medium">
                  São Carlos – SP
                </strong>
                , a Averigua nasceu para unir profundidade geológica, atuação
                técnica de campo e clareza regulatória para empresas em todo o
                Brasil.
              </p>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7CC290]">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {AVERIGUA.headquarters} · {AVERIGUA.coverage}
                </span>
              </div>
            </div>
          </div>

          {/* 3 Key Institutional Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14 pt-10 border-t border-white/12">
            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-6">
              <span className="font-serif text-4xl sm:text-5xl text-[#7CC290]">
                Desde 2017
              </span>
              <p className="text-xs sm:text-sm text-[#D6C6BC] mt-2">
                Experiência contínua em consultoria geológica, estudos
                ambientais e gestão de riscos no Brasil.
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-6">
              <span className="font-serif text-4xl sm:text-5xl text-white">
                8 Áreas
              </span>
              <p className="text-xs sm:text-sm text-[#D6C6BC] mt-2">
                Portfólio completo do licenciamento e geotecnia ao ESIA aderente
                aos Padrões IFC.
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-6">
              <span className="font-serif text-4xl sm:text-5xl text-[#7CC290]">
                100% Direto
              </span>
              <p className="text-xs sm:text-sm text-[#D6C6BC] mt-2">
                Interlocução técnica direta entre nossa liderança e as empresas
                contratantes, sem ruído.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: A AVERIGUA & EQUIPE MULTIDISCIPLINAR (SEM NOMES/BIOGRAFIAS INDIVIDUAIS) */}
      <section className="relative bg-[#FAF7F2] text-[#2E221D] py-24 sm:py-32 px-6 sm:px-8">
        <div className="mx-auto max-w-[1240px] space-y-16">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
                <Users className="w-3.5 h-3.5 text-[#60A172]" />
                Núcleo Multidisciplinar Averigua
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.05] text-[#3D1F14]">
                Especialidades integradas em torno do meio físico.
              </h2>
              <p className="text-base text-[#615149] leading-relaxed">
                Grandes projetos de{" "}
                <strong className="text-[#763C24] font-semibold">
                  mineração, metrô, ferrovias, rodovias, indústria, metalurgia e
                  energia
                </strong>{" "}
                exigem muito mais do que pareceres isolados. Nossa estrutura
                reúne profissionais habilitados de múltiplas formações — sempre
                mobilizados conforme a complexidade de cada escopo, ensaio ou
                levantamento de campo.
              </p>
              <p className="text-sm text-[#615149] leading-relaxed">
                Atuamos de forma modular e colaborativa, integrando especialistas
                e laboratórios acreditados sob coordenação técnica centralizada
                da Averigua, garantindo unidade metodológica do primeiro dia de
                campo até a emissão da licença.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#E2D7CC] shadow-[0_20px_50px_rgba(50,25,16,0.12)]">
                <Image
                  src="/images/field/sondagem-testemunhos.jpg"
                  alt="Testemunhos de sondagem rotativa diamantada, martelo geológico e bússola em campo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21100A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7CC290]">
                    Campo · Laboratório · Licenciamento
                  </span>
                  <span className="font-mono text-[11px] text-white/80">
                    Equipe Multidisciplinar
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 8 Disciplines Matrix — NO individual names/bios per client briefing */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#447E55]">
                  Formações que Compõem a Averigua
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#3D1F14] mt-1">
                  Visão técnica integrada em 8 áreas do conhecimento
                </h3>
              </div>
              <span className="font-mono text-xs text-[#615149]">
                Atuação coordenada · ART & responsabilidade técnica
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DISCIPLINE_DETAILS.map((item, idx) => (
                <Reveal key={item.area} delay={idx * 0.04}>
                  <div
                    className={`h-full rounded-2xl border p-6 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 ${
                      idx === 0
                        ? "bg-[#321910] text-white border-[#763C24] shadow-[0_18px_40px_rgba(50,25,16,0.2)]"
                        : "bg-white border-[#E2D7CC] hover:border-[#763C24]"
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                            idx === 0 ? "text-[#7CC290]" : "text-[#763C24]"
                          }`}
                        >
                          0{idx + 1} · {item.role}
                        </span>
                        <Layers
                          className={`w-4 h-4 ${
                            idx === 0 ? "text-[#7CC290]" : "text-[#60A172]"
                          }`}
                        />
                      </div>
                      <h4
                        className={`font-serif text-2xl leading-snug ${
                          idx === 0 ? "text-white" : "text-[#3D1F14]"
                        }`}
                      >
                        {item.area}
                      </h4>
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed ${
                          idx === 0 ? "text-[#D6C6BC]" : "text-[#615149]"
                        }`}
                      >
                        {item.focus}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THAMIRIS BASILIO — APRESENTAÇÃO & BIOGRAFIA COMPLETA */}
      <section
        id="thamiris-basilio"
        className="relative bg-[#321910] text-white py-24 sm:py-32 px-6 sm:px-8 overflow-hidden"
      >
        <div className="mx-auto max-w-[1240px] space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sticky Portrait & Role Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#21100A] shadow-[0_28px_70px_rgba(0,0,0,0.4)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/team/thamiris-palestra-1.jpg"
                    alt="Thamiris Basilio — Fundadora e Responsável Técnica da Averigua"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#21100A] via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#60A172] text-[#21100A] font-mono text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1">
                    <Award className="w-3 h-3" />
                    <span>{thamiris.role}</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-white">
                    {thamiris.name}
                  </h2>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7CC290]">
                    {thamiris.titleTag}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#7CC290]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Função & Liderança Direta</span>
                </div>
                <p className="text-xs sm:text-sm text-[#D6C6BC] leading-relaxed">
                  Coordenação geral dos estudos geológicos e ambientais,
                  responsabilidade técnica de campo, interface com órgãos
                  ambientais e liderança estratégica de contratos corporativos.
                </p>
              </div>
            </div>

            {/* Full Biography & Academic / Media Track */}
            <div className="lg:col-span-7 space-y-10">
              <Reveal className="space-y-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                  Liderança Técnica · Biografia
                </span>
                <h3 className="font-serif text-4xl sm:text-5xl font-light leading-[1.05]">
                  Sólida base acadêmica unida à vivência prática em campo.
                </h3>
                <div className="space-y-4 text-base text-white/88 leading-relaxed">
                  <p>
                    <strong className="text-white font-semibold">
                      Thamiris Basilio
                    </strong>{" "}
                    é Geóloga graduada pela{" "}
                    <strong className="text-white font-medium">
                      Universidade Estadual Paulista (UNESP – Rio Claro)
                    </strong>
                    , Mestra em Engenharia Urbana pela{" "}
                    <strong className="text-white font-medium">
                      Universidade Federal de São Carlos (UFSCar)
                    </strong>{" "}
                    e Doutoranda em Geociência e Meio Ambiente pela{" "}
                    <strong className="text-white font-medium">UNESP</strong>.
                  </p>
                  <p>
                    Especialista em Perícia Ambiental e Geoprocessamento, atua
                    na linha de frente da consultoria ambiental desde a fundação
                    da Averigua em 2017. Ao longo de sua trajetória, conduziu e
                    participou de estudos ambientais complexos e diagnósticos de
                    meio físico para projetos estruturantes — incluindo obras de
                    metrô e trem, rodovias, frentes de mineração, complexos
                    industriais e avaliações de riscos geológicos e drenagem.
                  </p>
                  <p>
                    Sua abordagem combina o rigor científico das geociências com
                    visão prática voltada para a realidade das empresas:
                    antecipar riscos geotécnicos e regulatórios, estruturar
                    estudos defensáveis frente a órgãos ambientais e
                    financiadores, e contribuir com análises técnicas em temas
                    críticos para a sociedade brasileira.
                  </p>
                </div>
              </Reveal>

              {/* Academic & Technical Credentials */}
              <Reveal className="space-y-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                  Formação & Credenciais
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {thamiris.credentials.map((cred) => (
                    <div
                      key={cred}
                      className="rounded-2xl bg-[#21100A]/85 border border-white/12 p-5 flex items-start gap-3"
                    >
                      <GraduationCap className="w-5 h-5 text-[#60A172] shrink-0 mt-0.5" />
                      <span className="text-sm text-white/90 leading-snug">
                        {cred}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Media, Interviews & Lectures */}
              <Reveal className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                    Entrevistas, Palestras & Participações na Mídia
                  </h4>
                  <Mic2 className="w-4 h-4 text-[#60A172]" />
                </div>

                <div className="space-y-3">
                  {thamiris.media.map((item) => {
                    const isExternal = Boolean(item.url);
                    const content = (
                      <div className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#60A172]/50 p-5 flex items-start justify-between gap-4 transition-all">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7CC290]">
                            {item.outlet.includes("Spotify") ? (
                              <Radio className="w-3.5 h-3.5 text-[#60A172]" />
                            ) : (
                              <Play className="w-3.5 h-3.5 text-[#60A172]" />
                            )}
                            <span>{item.outlet}</span>
                            <span className="text-white/30">•</span>
                            <span className="text-white/55">{item.date}</span>
                          </div>
                          <p className="text-sm sm:text-[15px] text-white/90 group-hover:text-white leading-snug">
                            {item.title}
                          </p>
                        </div>
                        {isExternal && (
                          <ExternalLink className="w-4 h-4 text-[#7CC290] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                      </div>
                    );

                    return isExternal ? (
                      <a
                        key={item.title}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={item.title}>{content}</div>
                    );
                  })}
                </div>
              </Reveal>

              <div className="pt-2">
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-2 rounded-full border border-[#60A172]/50 bg-[#60A172]/14 hover:bg-[#60A172] text-[#7CC290] hover:text-[#21100A] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-all"
                >
                  <span>Explorar Cases no Mapa do Brasil</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactInviteSection />
    </>
  );
}
