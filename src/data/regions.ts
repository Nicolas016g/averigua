export type HeatIntensity = 0 | 1 | 2 | 3 | 4;

export interface BrazilStateData {
  uf: string;
  name: string;
  region: "Sudeste" | "Sul" | "Centro-Oeste" | "Nordeste" | "Norte";
  intensity: HeatIntensity;
  intensityLabel: string;
  highlight: string;
  focusAreas: string[];
  cx: number;
  cy: number;
}

/**
 * Mapa de intensidade de atuação da Averigua por estado (editável).
 * Intensidade: 4 = Sede & Máxima Concentração, 3 = Alta Atuação, 2 = Atuação Recorrente, 1 = Projetos Pontuais, 0 = Expansão Nacional.
 */
export const BRAZIL_HEAT_DATA: Record<string, BrazilStateData> = {
  sp: {
    uf: "SP",
    name: "São Paulo",
    region: "Sudeste",
    intensity: 4,
    intensityLabel: "Sede & Máxima Atuação",
    highlight:
      "Base técnica em São Carlos e atuação intensiva na Região Metropolitana, Interior e Serra do Mar em metrô/trem, rodovias, indústria e GAC junto à CETESB.",
    focusAreas: [
      "EIA/RIMA & PBA (Metrô/Trem)",
      "GAC & CETESB",
      "Sondagens & Geotecnia",
      "Hidrogeologia & Outorgas",
    ],
    cx: 396,
    cy: 442,
  },
  mg: {
    uf: "MG",
    name: "Minas Gerais",
    region: "Sudeste",
    intensity: 4,
    intensityLabel: "Máxima Atuação",
    highlight:
      "Forte presença no Quadrilátero Ferrífero, Sul de Minas e Triângulo Mineiro com mineração, pesquisa mineral, estabilidade de taludes e espeleologia.",
    focusAreas: [
      "Mineração & Sondagem",
      "Estabilidade de Encostas",
      "Espeleologia",
      "Licenciamento & PRAD",
    ],
    cx: 446,
    cy: 376,
  },
  rj: {
    uf: "RJ",
    name: "Rio de Janeiro",
    region: "Sudeste",
    intensity: 3,
    intensityLabel: "Alta Atuação",
    highlight:
      "Diagnósticos geológico-geotécnicos em escarpas da Serra do Mar, infraestrutura linear, suscetibilidade a deslizamentos e conformidade industrial.",
    focusAreas: [
      "Riscos Geológicos & Encostas",
      "Infraestrutura Rodoviária",
      "Áreas Contaminadas (GAC)",
    ],
    cx: 486,
    cy: 433,
  },
  pr: {
    uf: "PR",
    name: "Paraná",
    region: "Sul",
    intensity: 3,
    intensityLabel: "Alta Atuação",
    highlight:
      "Estudos ambientais para corredores logísticos, rodovias, plantas industriais e monitoramento de recursos hídricos e aquíferos.",
    focusAreas: [
      "Rodovias & Ferrovias",
      "Hidrogeologia",
      "Gestão Ambiental de Obras",
    ],
    cx: 354,
    cy: 477,
  },
  rs: {
    uf: "RS",
    name: "Rio Grande do Sul",
    region: "Sul",
    intensity: 3,
    intensityLabel: "Alta Atuação",
    highlight:
      "Avaliações de drenagem, suscetibilidade a inundações, movimentos de massa em serras e planos de emergência (PGR/PAE).",
    focusAreas: [
      "Drenagem & Inundações",
      "Riscos Geológicos",
      "PGR & PAE",
    ],
    cx: 318,
    cy: 579,
  },
  go: {
    uf: "GO",
    name: "Goiás",
    region: "Centro-Oeste",
    intensity: 3,
    intensityLabel: "Alta Atuação",
    highlight:
      "Projetos de mineração, energia, planejamento territorial, CAR e investigações geológico-geotécnicas em áreas industriais.",
    focusAreas: [
      "Mineração & Energia",
      "Planejamento Territorial",
      "Licenciamento Ambiental",
    ],
    cx: 382,
    cy: 334,
  },
  ba: {
    uf: "BA",
    name: "Bahia",
    region: "Nordeste",
    intensity: 3,
    intensityLabel: "Alta Atuação",
    highlight:
      "Coordenação de estudos socioambientais (ESIA/IFC), energia renovável, pesquisa mineral e análise de restrições territoriais.",
    focusAreas: ["ESIA (Padrões IFC)", "Energia", "Pesquisa Mineral"],
    cx: 500,
    cy: 293,
  },
  pa: {
    uf: "PA",
    name: "Pará",
    region: "Norte",
    intensity: 2,
    intensityLabel: "Atuação Recorrente",
    highlight:
      "Apoio técnico especializado em mineração, logística ferroviária, caracterização de meio físico e monitoramento hídrico.",
    focusAreas: ["Mineração", "Meio Físico & Geologia", "Monitoramento Hídrico"],
    cx: 335,
    cy: 139,
  },
  es: {
    uf: "ES",
    name: "Espírito Santo",
    region: "Sudeste",
    intensity: 2,
    intensityLabel: "Atuação Recorrente",
    highlight:
      "Estudos para infraestrutura portuária/ferroviária, rochas ornamentais e gestão de condicionantes ambientais.",
    focusAreas: ["Infraestrutura & Logística", "Mineração", "Conformidade"],
    cx: 519,
    cy: 392,
  },
  sc: {
    uf: "SC",
    name: "Santa Catarina",
    region: "Sul",
    intensity: 2,
    intensityLabel: "Atuação Recorrente",
    highlight:
      "Mapeamento de suscetibilidade a deslizamentos, estabilidade de encostas e licenciamento industrial.",
    focusAreas: ["Estabilidade de Encostas", "Indústria", "Recursos Hídricos"],
    cx: 358,
    cy: 529,
  },
  ms: {
    uf: "MS",
    name: "Mato Grosso do Sul",
    region: "Centro-Oeste",
    intensity: 2,
    intensityLabel: "Atuação Recorrente",
    highlight:
      "Licenciamento industrial, hidrogeologia, outorgas e controle de processos erosivos em solos arenosos.",
    focusAreas: ["Indústria", "Controle de Erosão", "Hidrogeologia"],
    cx: 304,
    cy: 410,
  },
  mt: {
    uf: "MT",
    name: "Mato Grosso",
    region: "Centro-Oeste",
    intensity: 2,
    intensityLabel: "Atuação Recorrente",
    highlight:
      "Due diligence ambiental, estudos de viabilidade (EVA), regularização territorial e monitoramento de obras.",
    focusAreas: ["Due Diligence", "EVA", "Planejamento Territorial"],
    cx: 282,
    cy: 281,
  },
  pe: {
    uf: "PE",
    name: "Pernambuco",
    region: "Nordeste",
    intensity: 1,
    intensityLabel: "Projetos Estratégicos",
    highlight:
      "Estudos de viabilidade ambiental, avaliação preliminar de áreas industriais e assessoria regulatória.",
    focusAreas: ["EVA", "GAC", "Licenciamento"],
    cx: 561,
    cy: 213,
  },
  ce: {
    uf: "CE",
    name: "Ceará",
    region: "Nordeste",
    intensity: 1,
    intensityLabel: "Projetos Estratégicos",
    highlight:
      "Apoio a empreendimentos de energia e infraestrutura costeira com análise de meio físico e drenagem.",
    focusAreas: ["Energia", "Meio Físico", "ESIA / IFC"],
    cx: 541,
    cy: 165,
  },
  df: {
    uf: "DF",
    name: "Distrito Federal",
    region: "Centro-Oeste",
    intensity: 1,
    intensityLabel: "Projetos Estratégicos",
    highlight:
      "Articulação técnica junto a órgãos federais (IBAMA/ANA), notas técnicas e pareceres especializados.",
    focusAreas: ["IBAMA / RAPP", "Pareceres Técnicos", "Outorgas"],
    cx: 409,
    cy: 330,
  },
  to: {
    uf: "TO",
    name: "Tocantins",
    region: "Norte",
    intensity: 1,
    intensityLabel: "Projetos Estratégicos",
    highlight:
      "Estudos de meio físico e viabilidade ambiental para corredores logísticos e energia.",
    focusAreas: ["Infraestrutura", "EVA"],
    cx: 402,
    cy: 226,
  },
  ma: {
    uf: "MA",
    name: "Maranhão",
    region: "Nordeste",
    intensity: 1,
    intensityLabel: "Projetos Estratégicos",
    highlight:
      "Diagnóstico geológico e ambiental para empreendimentos lineares e logísticos.",
    focusAreas: ["Logística", "Meio Físico"],
    cx: 448,
    cy: 171,
  },
  am: {
    uf: "AM",
    name: "Amazonas",
    region: "Norte",
    intensity: 1,
    intensityLabel: "Projetos Estratégicos",
    highlight:
      "Análises hidrogeológicas, avaliação de passivos e conformidade para polos industriais.",
    focusAreas: ["Indústria", "Recursos Hídricos"],
    cx: 139,
    cy: 141,
  },
};

export const HEAT_LEGEND: {
  level: HeatIntensity;
  label: string;
  color: string;
}[] = [
  { level: 4, label: "Sede & Máxima Concentração", color: "#7CC290" },
  { level: 3, label: "Alta Frequência de Projetos", color: "#60A172" },
  { level: 2, label: "Atuação Recorrente", color: "#A15B3E" },
  { level: 1, label: "Projetos Estratégicos", color: "#763C24" },
  { level: 0, label: "Cobertura Nacional sob Demanda", color: "#472417" },
];
