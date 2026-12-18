"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BrazilMap from "@svg-maps/brazil";
import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/cases";

interface MapLocation {
  id: string;
  name: string;
  path: string;
}

const BRAZIL_LOCATIONS: MapLocation[] =
  (BrazilMap as { locations: MapLocation[]; viewBox: string }).locations;

const BRAZIL_VIEWBOX: string =
  (BrazilMap as { viewBox: string }).viewBox || "0 0 613 639";

const ACTIVE_UFS = new Set(CASE_STUDIES.map((c) => c.stateUf.toLowerCase()));

export function CasesBrazilMap() {
  const router = useRouter();
  const [hoveredCase, setHoveredCase] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [sectorFilter, setSectorFilter] = useState<string>("Todos");

  const sectors = [
    "Todos",
    ...Array.from(new Set(CASE_STUDIES.map((c) => c.sector))),
  ];

  const filteredCases =
    sectorFilter === "Todos"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.sector === sectorFilter);

  return (
    <>
      {/* INTERACTIVE MAP STAGE */}
      <section className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-20 sm:pb-28 px-6 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative mx-auto max-w-[1240px]">
          <div className="max-w-3xl space-y-4 mb-12">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#7CC290]">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              Mapa de Cases · Brasil
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.4rem] font-light leading-[0.98] tracking-[-0.025em]">
              Projetos realizados em todo o território brasileiro.
            </h1>
            <p className="text-sm sm:text-base text-[#D6C6BC] leading-relaxed max-w-2xl">
              Passe o mouse sobre os pins no mapa para pré-visualizar cada
              estudo e <strong className="text-white">clique no pin</strong>{" "}
              para abrir a página individual detalhando o desafio geológico, a
              metodologia aplicada e os entregáveis.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* LEFT: Cartographic Brazil SVG with Clickable Pins */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full max-w-[590px] aspect-[613/639]">
                <svg
                  viewBox={BRAZIL_VIEWBOX}
                  role="img"
                  aria-label="Mapa do Brasil com pins de projetos da Averigua"
                  className="w-full h-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.42)]"
                >
                  {/* States */}
                  {BRAZIL_LOCATIONS.map((loc) => {
                    const hasCase = ACTIVE_UFS.has(loc.id);
                    const isFocusedState =
                      hoveredCase.stateUf.toLowerCase() === loc.id;
                    return (
                      <path
                        key={loc.id}
                        d={loc.path}
                        fill={
                          isFocusedState
                            ? "#763C24"
                            : hasCase
                              ? "#5A2E1C"
                              : "#432114"
                        }
                        stroke={isFocusedState ? "#7CC290" : "#21100A"}
                        strokeWidth={isFocusedState ? 1.8 : 1.1}
                        className="transition-colors duration-300"
                      />
                    );
                  })}

                  {/* Interactive Project Pins */}
                  {CASE_STUDIES.map((cs) => {
                    const isActive = hoveredCase.slug === cs.slug;
                    const isDimmed =
                      sectorFilter !== "Todos" && cs.sector !== sectorFilter;

                    return (
                      <g
                        key={cs.slug}
                        transform={`translate(${cs.pinX}, ${cs.pinY})`}
                        onMouseEnter={() => setHoveredCase(cs)}
                        onFocus={() => setHoveredCase(cs)}
                        onClick={() => router.push(`/cases/${cs.slug}`)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            router.push(`/cases/${cs.slug}`);
                          }
                        }}
                        role="link"
                        tabIndex={0}
                        data-cursor="VER CASE ↗"
                        aria-label={`Abrir case: ${cs.title} em ${cs.locationLabel}`}
                        className="cursor-pointer outline-none"
                        style={{ opacity: isDimmed ? 0.25 : 1 }}
                      >
                        {/* Pulsing radar ring on active pin */}
                        {isActive && (
                          <circle
                            r="18"
                            fill="#7CC290"
                            opacity="0.34"
                            className="animate-ping"
                          />
                        )}

                        {/* Outer halo */}
                        <circle
                          r={isActive ? 13 : 9.5}
                          fill={isActive ? "#8ED4A2" : "#60A172"}
                          stroke="#21100A"
                          strokeWidth="2.5"
                          className="transition-all duration-200"
                        />

                        {/* Inner dot */}
                        <circle
                          r={isActive ? 4.5 : 3.2}
                          fill="#21100A"
                        />

                        {/* Floating UF badge on active pin */}
                        {isActive && (
                          <g transform="translate(15, -18)">
                            <rect
                              x="0"
                              y="-12"
                              width="42"
                              height="22"
                              rx="6"
                              fill="#21100A"
                              stroke="#60A172"
                              strokeWidth="1.2"
                            />
                            <text
                              x="21"
                              y="3"
                              textAnchor="middle"
                              fill="#7CC290"
                              fontSize="11"
                              className="font-mono font-bold"
                            >
                              {cs.stateUf}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* RIGHT: Active Pin Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden bg-[#21100A]/92 border border-white/15 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    key={hoveredCase.slug}
                    src={hoveredCase.coverImage}
                    alt={hoveredCase.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#21100A] via-[#21100A]/30 to-transparent" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#60A172] text-[#21100A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1">
                      {hoveredCase.code} · {hoveredCase.sector}
                    </span>
                    <span className="rounded-full bg-[#21100A]/85 border border-white/15 text-white font-mono text-[10px] px-3 py-1">
                      {hoveredCase.stateUf}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#7CC290]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{hoveredCase.locationLabel}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl text-white leading-snug">
                    {hoveredCase.title}
                  </h2>

                  <p className="text-sm text-[#D6C6BC] leading-relaxed">
                    {hoveredCase.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {hoveredCase.impactMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2"
                      >
                        <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                          {m.label}
                        </span>
                        <span className="text-xs font-semibold text-[#7CC290]">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <Link
                      href={`/cases/${hoveredCase.slug}`}
                      className="inline-flex items-center justify-center gap-2 w-full whitespace-nowrap rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] font-semibold text-[11px] sm:text-xs uppercase tracking-[0.12em] px-5 sm:px-6 py-4 transition-colors"
                    >
                      <span>Abrir página do Case</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERABLE CASES INDEX GRID BELOW MAP */}
      <section className="bg-[#FAF7F2] text-[#2E221D] py-20 sm:py-28 px-6 sm:px-8">
        <div className="mx-auto max-w-[1240px] space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
                Catálogo de Cases
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#3D1F14] mt-1">
                Explore por setor de atuação
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {sectors.map((sec) => {
                const active = sectorFilter === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSectorFilter(sec)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-[#763C24] text-white"
                        : "bg-white text-[#2E221D] border border-[#E2D7CC] hover:border-[#763C24]"
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((cs) => (
              <Link
                key={cs.slug}
                href={`/cases/${cs.slug}`}
                onMouseEnter={() => setHoveredCase(cs)}
                data-cursor="VER CASE ↗"
                className="group rounded-3xl overflow-hidden bg-white border border-[#E2D7CC] hover:border-[#763C24]/75 averigua-card hover:shadow-[0_22px_48px_rgba(118,60,36,0.12)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src={cs.coverImage}
                      alt={cs.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="rounded-full bg-[#21100A]/88 text-[#7CC290] font-mono text-[10px] px-3 py-1 backdrop-blur-sm">
                        {cs.sector}
                      </span>
                      <span className="rounded-full bg-white/95 text-[#21100A] font-mono text-[10px] font-bold px-2.5 py-1">
                        {cs.stateUf}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#763C24]">
                      <MapPin className="w-3 h-3 text-[#60A172]" />
                      <span>{cs.locationLabel}</span>
                    </div>
                    <h3 className="font-serif text-2xl leading-snug text-[#3D1F14] group-hover:text-[#447E55] transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-sm text-[#615149] leading-relaxed line-clamp-3">
                      {cs.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#F2ECE4]">
                  <span className="font-mono text-[10px] text-[#615149]">
                    Área {cs.serviceAreaCode} · {cs.year}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#763C24] group-hover:text-[#447E55] transition-colors">
                    <span>Ver Case</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
