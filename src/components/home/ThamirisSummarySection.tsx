import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, GraduationCap, Mic2 } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { Reveal } from "@/components/ui/Reveal";

export function ThamirisSummarySection() {
  const { thamiris } = AVERIGUA;

  return (
    <section
      aria-label="Responsável Técnica Thamiris Basilio"
      className="relative bg-[#321910] text-white py-16 sm:py-24 px-6 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: Authentic Real Photograph of Thamiris at FEBRAGEO / UNESP */}
          <Reveal className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#21100A] shadow-[0_28px_70px_rgba(0,0,0,0.4)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/team/thamiris-palestra-1.jpg"
                  alt="Thamiris Basilio em palestra técnica na XIX GeoPolíticas FEBRAGEO / UNESP Rio Claro"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#21100A] via-transparent to-transparent opacity-75" />
              </div>

              <div className="p-4 sm:p-0 sm:absolute sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-end justify-between gap-3">
                <div className="w-full sm:w-auto rounded-2xl bg-[#27130C] sm:bg-[#21100A]/88 border border-white/12 px-4 py-3 sm:backdrop-blur-md">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CC290]">
                    Liderança Técnica · Desde 2017
                  </span>
                  <span className="block text-xs text-white/90 mt-0.5">
                    Palestra na XIX GeoPolíticas · FEBRAGEO / IGCE-UNESP
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Authority Bio Summary & Credentials */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#60A172]/45 bg-[#60A172]/14 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CC290]">
              <Award className="w-3.5 h-3.5" />
              <span>{thamiris.role}</span>
            </div>

            <div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.03] tracking-[-0.02em] text-white">
                {thamiris.name}
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#7CC290] mt-2">
                {thamiris.titleTag}
              </p>
            </div>

            <p className="text-base text-white/88 leading-relaxed">
              {thamiris.shortBio}
            </p>

            {/* Credentials List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {thamiris.credentials.map((cred) => (
                <div
                  key={cred}
                  className="flex items-start gap-2.5 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3 text-xs sm:text-[13px] text-[#D6C6BC]"
                >
                  <GraduationCap className="w-4 h-4 text-[#60A172] shrink-0 mt-0.5" />
                  <span>{cred}</span>
                </div>
              ))}
            </div>

            {/* Media Authority Mention */}
            <div className="rounded-2xl bg-[#21100A]/85 border border-white/10 p-4 flex items-start gap-3">
              <Mic2 className="w-4 h-4 text-[#7CC290] shrink-0 mt-1" />
              <p className="text-xs sm:text-sm text-[#D6C6BC] leading-relaxed">
                Voz técnica convidada em veículos nacionais como{" "}
                <strong className="text-white font-medium">
                  Record News / R7
                </strong>
                , palestras da{" "}
                <strong className="text-white font-medium">
                  FEBRAGEO / UNESP
                </strong>{" "}
                e podcasts especializados sobre geologia, drenagem e riscos
                ambientais.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/quem-somos"
                data-cursor="TRAJETÓRIA"
                className="group inline-flex items-center gap-2 rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 transition-all duration-400 hover:shadow-[0_0_28px_rgba(96,161,114,0.42)]"
              >
                <span>Conhecer trajetória e equipe</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={thamiris.media[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/85 hover:text-[#7CC290] px-2 py-2 transition-colors"
              >
                <span>Ver entrevista Record News</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
