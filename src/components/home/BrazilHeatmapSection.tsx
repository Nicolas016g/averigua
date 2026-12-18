"use client";

import { useState } from "react";
import Link from "next/link";
import BrazilMap from "@svg-maps/brazil";
import { ArrowUpRight, MapPin, Radar } from "lucide-react";
import {
  BRAZIL_HEAT_DATA,
  HEAT_LEGEND,
  type HeatIntensity,
} from "@/data/regions";
import { Reveal } from "@/components/ui/Reveal";

interface MapLocation {
  id: string;
  name: string;
  path: string;
}

const BRAZIL_LOCATIONS: MapLocation[] =
  (BrazilMap as { locations: MapLocation[]; viewBox: string }).locations;

const BRAZIL_VIEWBOX: string =
  (BrazilMap as { viewBox: string }).viewBox || "0 0 613 639";

function getFillByIntensity(intensity: HeatIntensity, isActive: boolean) {
  if (isActive) {
    return intensity === 4 ? "#94D9A7" : "#7CC290";
  }
  switch (intensity) {
    case 4:
      return "#7CC290";
    case 3:
      return "#60A172";
    case 2:
      return "#A15B3E";
    case 1:
      return "#763C24";
    default:
      return "#472417";
  }
}

export function BrazilHeatmapSection() {
  const [selectedId, setSelectedId] = useState<string>("sp");

  const activeData = BRAZIL_HEAT_DATA[selectedId];
  const activeLoc = BRAZIL_LOCATIONS.find((l) => l.id === selectedId);
  const displayName = activeData?.name ?? activeLoc?.name ?? "Brasil";
  const displayUf = selectedId.toUpperCase();
  const displayIntensity: HeatIntensity = activeData?.intensity ?? 0;

  return (
    <section
      aria-label="Regiões de atuação no Brasil"
      className="relative bg-[#321910] text-white py-24 sm:py-32 px-6 sm:px-8 overflow-hidden"
    >
      {/* Subtle Topographic Back-Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 45%, rgba(96,161,114,0.38), transparent 55%), linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 72px 72px, 72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1240px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Editorial Context + Interactive State Inspector Card */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
                <Radar className="w-3.5 h-3.5" />
                <span>Mapa de Calor · Abrangência Nacional</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-light leading-[1.03] tracking-[-0.02em]">
                Regiões onde mais atuamos no Brasil.
              </h2>
              <p className="text-sm sm:text-base text-[#D6C6BC] leading-relaxed">
                Com sede técnica em{" "}
                <strong className="text-white font-medium">
                  São Carlos – SP
                </strong>
                , mobilizamos equipes de campo para projetos de geologia,
                geotecnia, hidrogeologia e licenciamento em todas as regiões do
                país. Passe o mouse ou clique em um estado para explorar nossa
                presença.
              </p>
            </Reveal>

            {/* Active State Live Inspector Card */}
            <div className="rounded-3xl bg-[#21100A]/90 border border-white/12 p-6 sm:p-7 backdrop-blur-md shadow-[0_24px_60px_rgba(0,0,0,0.35)] space-y-5 transition-all duration-300">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center rounded-lg bg-[#60A172] text-[#21100A] font-mono text-xs font-bold px-2.5 py-1">
                      {displayUf}
                    </span>
                    <h3 className="font-serif text-3xl text-white leading-none">
                      {displayName}
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7CC290] mt-2">
                    {activeData?.intensityLabel ?? "Atuação Nacional sob Demanda"}
                  </p>
                </div>

                {/* Intensity Dots Meter */}
                <div
                  className="flex items-center gap-1 pt-1"
                  aria-label={`Intensidade ${displayIntensity} de 4`}
                >
                  {[1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`h-2 w-2 rounded-full transition-colors ${
                        level <= displayIntensity
                          ? "bg-[#60A172]"
                          : "bg-white/15"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-sm text-white/85 leading-relaxed min-h-[68px]">
                {activeData?.highlight ??
                  "Atendimento técnico sob demanda com mobilização de equipe multidisciplinar para diagnósticos de meio físico, licenciamento ambiental e estudos geotécnicos."}
              </p>

              {/* Focus Tags */}
              <div className="flex flex-wrap gap-2">
                {(
                  activeData?.focusAreas ?? [
                    "Licenciamento Ambiental",
                    "Geologia & Geotecnia",
                    "Estudos Ambientais",
                  ]
                ).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] text-[#D6C6BC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#7CC290] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Ver mapa detalhado de Cases</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>

                {selectedId === "sp" && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D6C6BC]/80 whitespace-nowrap">
                    <MapPin className="w-3.5 h-3.5 text-[#60A172] shrink-0" />
                    Sede São Carlos
                  </span>
                )}
              </div>
            </div>

            {/* Heat Scale Legend */}
            <div className="space-y-2.5 pt-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#D6C6BC]/80">
                Escala de Concentração de Projetos
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {HEAT_LEGEND.map((item) => (
                  <div
                    key={item.level}
                    className="flex items-center gap-2.5 text-xs text-white/85"
                  >
                    <span
                      className="h-3 w-3 rounded-[4px] shrink-0 border border-white/25"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive 27-State Cartographic Brazil Heatmap */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[600px] aspect-[613/639]">
              {/* Ambient Botanical Glow behind Southeast/Brazil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[15%] bottom-[22%] w-64 h-64 rounded-full bg-[#60A172]/20 blur-3xl"
              />

              <svg
                viewBox={BRAZIL_VIEWBOX}
                role="img"
                aria-label="Mapa de calor da atuação da Averigua nos estados do Brasil"
                className="w-full h-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.42)]"
              >
                {BRAZIL_LOCATIONS.map((loc) => {
                  const stateData = BRAZIL_HEAT_DATA[loc.id];
                  const intensity: HeatIntensity = stateData?.intensity ?? 0;
                  const isActive = selectedId === loc.id;

                  return (
                    <path
                      key={loc.id}
                      d={loc.path}
                      fill={getFillByIntensity(intensity, isActive)}
                      stroke={isActive ? "#FFFFFF" : "#21100A"}
                      strokeWidth={isActive ? 2.2 : 1.1}
                      onMouseEnter={() => setSelectedId(loc.id)}
                      onClick={() => setSelectedId(loc.id)}
                      onFocus={() => setSelectedId(loc.id)}
                      tabIndex={0}
                      data-cursor={loc.id.toUpperCase()}
                      aria-label={`${loc.name} — ${stateData?.intensityLabel ?? "Cobertura nacional"}`}
                      className="cursor-pointer transition-all duration-300 outline-none"
                    />
                  );
                })}

                {/* Pulsing Beacon at HQ São Carlos – SP */}
                <g pointerEvents="none">
                  <circle
                    cx="396"
                    cy="442"
                    r="13"
                    fill="#FFFFFF"
                    opacity="0.34"
                    className="animate-ping"
                    style={{ transformOrigin: "396px 442px" }}
                  />
                  <circle
                    cx="396"
                    cy="442"
                    r="5.5"
                    fill="#763C24"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>

                {/* Crisp UF Labels on Active Key States */}
                {Object.entries(BRAZIL_HEAT_DATA)
                  .filter(([, s]) => s.intensity >= 2)
                  .map(([id, state]) => {
                    const isActive = selectedId === id;
                    const isCompactState = id === "es" || id === "sc" || id === "rj";
                    return (
                      <text
                        key={id}
                        x={state.cx}
                        y={state.cy + (id === "sp" ? -12 : 4)}
                        textAnchor="middle"
                        pointerEvents="none"
                        className="font-mono font-bold select-none"
                        fontSize={
                          isActive
                            ? isCompactState
                              ? "10.5"
                              : "13"
                            : isCompactState
                              ? "8.5"
                              : "10.5"
                        }
                        fill={
                          state.intensity >= 3 || isActive
                            ? "#21100A"
                            : "#FFFFFF"
                        }
                      >
                        {state.uf}
                      </text>
                    );
                  })}
              </svg>
            </div>

            {/* Quick State Selector Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {["sp", "mg", "rj", "pr", "rs", "go", "ba", "pa"].map((uf) => {
                const active = selectedId === uf;
                return (
                  <button
                    key={uf}
                    type="button"
                    onClick={() => setSelectedId(uf)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      active
                        ? "bg-[#60A172] text-[#21100A] font-bold"
                        : "bg-white/[0.06] text-white/80 hover:bg-white/12 border border-white/12"
                    }`}
                  >
                    {uf.toUpperCase()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
