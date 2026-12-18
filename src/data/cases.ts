export interface CaseStudy {
  slug: string;
  code: string;
  title: string;
  sector: string;
  stateUf: string;
  stateName: string;
  locationLabel: string;
  year: string;
  serviceAreaCode: string;
  serviceAreaName: string;
  summary: string;
  challenge: string;
  methodology: string[];
  deliverables: string[];
  impactMetrics: { label: string; value: string }[];
  coverImage: string;
  /** Coordenadas exatas no viewBox 0 0 613 639 do @svg-maps/brazil */
  pinX: number;
  pinY: number;
}

/**
 * Cases técnicos representativos do portfólio real da Averigua.
 * Clientes mantidos sob sigilo contratual (editáveis conforme liberação de NDA).
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "eia-rima-meio-fisico-expansao-metroferroviaria-sp",
    code: "CASE 01",
    title: "Estudo de Impacto Ambiental e Meio Físico em Obra Metroferroviária",
    sector: "Metrô & Trem",
    stateUf: "SP",
    stateName: "São Paulo",
    locationLabel: "Região Metropolitana de São Paulo – SP",
    year: "2025",
    serviceAreaCode: "01",
    serviceAreaName: "Licenciamento e Estudos Ambientais",
    summary:
      "Caracterização geológica, hidrogeológica e coordenação de programas básicos ambientais (PBA) para implantação de corredor de transporte sobre trilhos de alta capacidade em área densamente urbanizada.",
    challenge:
      "Conciliar escavações profundas em terrenos heterogêneos (sedimentos terciários e embasamento cristalino fraturado) com exigências rigorosas de licenciamento ambiental, rebaixamento de lençol freático e controle de áreas com potencial passivo no entorno do traçado.",
    methodology: [
      "Mapeamento geológico-geotécnico de detalhe ao longo do corredor e estações previstas",
      "Integração de perfis de sondagem SPT/rotativa com modelo hidrogeológico conceitual",
      "Triagem de áreas com potencial de contaminação (GAC) interceptadas pelo traçado",
      "Estruturação de programas de monitoramento de vibração, nível d'água e erosão no PBA",
    ],
    deliverables: [
      "Diagnóstico completo do Meio Físico (EIA/RIMA)",
      "Matriz integrada de impactos e medidas mitigadoras",
      "Programas Básicos Ambientais (PBA) de monitoramento geotécnico e hídrico",
      "Notas técnicas de atendimento às exigências do órgão ambiental estadual",
    ],
    impactMetrics: [
      { label: "Disciplina Líder", value: "Meio Físico & EIA" },
      { label: "Modal", value: "Metroferroviário" },
      { label: "Conformidade", value: "100% Exigências" },
    ],
    coverImage: "/images/field/infraestrutura-serra.jpg",
    pinX: 406,
    pinY: 454,
  },
  {
    slug: "sondagem-diamantada-licenciamento-mineracao-mg",
    code: "CASE 02",
    title: "Licenciamento de Praças de Sondagem Diamantada e Estabilidade em Mineração",
    sector: "Mineração",
    stateUf: "MG",
    stateName: "Minas Gerais",
    locationLabel: "Quadrilátero Ferrífero – MG",
    year: "2025",
    serviceAreaCode: "02",
    serviceAreaName: "Geologia, Geotecnia e Riscos Geológicos",
    summary:
      "Planejamento ambiental de acessos e praças de sondagem rotativa diamantada, avaliação de maciços rochosos, análise espeleológica prévia e controle de erosão e drenagem em frente de pesquisa mineral.",
    challenge:
      "Viabilizar campanha intensiva de pesquisa mineral em relevo escarpado e geologicamente sensível, prevenindo processos erosivos, assoreamento de nascentes e interferências em cavidades naturais.",
    methodology: [
      "Vistorias de campo para locação de praças com menor intervenção em solo e drenagem",
      "Descrição litológica, caracterização estrutural e análise prévia de potencial espeleológico",
      "Dimensionamento de bacias de contenção de sedimentos e controle morfodinâmico",
      "Plano de Recuperação de Áreas Degradadas (PRAD) imediato após desmobilização das sondas",
    ],
    deliverables: [
      "Estudo ambiental para licenciamento de pesquisa mineral",
      "Relatório de análise prévia e prospecção espeleológica",
      "Relatórios fotográficos e técnicos de monitoramento de bacias de contenção",
      "PRAD de fechamento e reconformação das praças de sondagem",
    ],
    impactMetrics: [
      { label: "Foco Técnico", value: "Pesquisa Mineral" },
      { label: "Proteção Hídrica", value: "Zero Assoreamento" },
      { label: "Escopo", value: "Licença + PRAD" },
    ],
    coverImage: "/images/field/sondagem-testemunhos.jpg",
    pinX: 458,
    pinY: 386,
  },
  {
    slug: "estabilidade-taludes-risco-geologico-rodovia-rj",
    code: "CASE 03",
    title: "Mapeamento de Riscos Geológicos e Estabilidade de Encostas em Rodovia de Serra",
    sector: "Rodovias",
    stateUf: "RJ",
    stateName: "Rio de Janeiro",
    locationLabel: "Região Serrana – RJ",
    year: "2024",
    serviceAreaCode: "02",
    serviceAreaName: "Geologia, Geotecnia e Riscos Geológicos",
    summary:
      "Diagnóstico de suscetibilidade a escorregamentos, queda de blocos e erosão em taludes de corte e aterro ao longo de trecho serrano sujeito a eventos pluviométricos extremos.",
    challenge:
      "Priorizar intervenções preventivas em dezenas de pontos críticos de encostas granítico-gnáissicas antes do período chuvoso, garantindo segurança operacional da via e conformidade ambiental.",
    methodology: [
      "Mapeamento geológico-geomorfológico e cadastramento georreferenciado de feições de instabilidade",
      "Classificação de graus de perigo e risco geológico por setor de talude",
      "Avaliação do sistema de drenagem superficial e pontos de saturação do maciço",
      "Definição de matriz de priorização para obras de contenção e monitoramento contínuo",
    ],
    deliverables: [
      "Carta de suscetibilidade e mapa georreferenciado de riscos geológicos",
      "Laudos técnicos por setor crítico com recomendações de estabilização",
      "Diretrizes de plano de contingência e resposta a chuvas intensas (PAE)",
    ],
    impactMetrics: [
      { label: "Tipologia", value: "Serra & Taludes" },
      { label: "Precisão", value: "Georreferenciado" },
      { label: "Resultado", value: "Prevenção Ativa" },
    ],
    coverImage: "/images/field/estratos-geologicos.jpg",
    pinX: 488,
    pinY: 434,
  },
  {
    slug: "gerenciamento-areas-contaminadas-planta-metalurgica-sp",
    code: "CASE 04",
    title: "Gerenciamento de Áreas Contaminadas (GAC) e Piezômetros em Planta Metalúrgica",
    sector: "Indústria & Metalurgia",
    stateUf: "SP",
    stateName: "São Paulo",
    locationLabel: "Interior Paulista – SP",
    year: "2024",
    serviceAreaCode: "04",
    serviceAreaName: "Gerenciamento de Áreas Contaminadas (GAC)",
    summary:
      "Condução das etapas de avaliação preliminar, investigação confirmatória e detalhada, instalação de poços de monitoramento e modelo conceitual de passivo industrial para atendimento integral à CETESB.",
    challenge:
      "Planta industrial em operação há mais de três décadas com múltiplas áreas de armazenamento e exigência técnica formal do órgão ambiental para comprovação de segurança do solo e aquífero freático.",
    methodology: [
      "Levantamento histórico aerofotogramétrico e inspeção de fontes potenciais de contaminação",
      "Sondagens ambientais a trado manual/mecanizado e coleta de solo em cadeia de custódia",
      "Instalação e nivelamento de poços de monitoramento hidrogeológico e amostragem de baixa vazão",
      "Elaboração de modelo conceitual tridimensional e plano de monitoramento e intervenção",
    ],
    deliverables: [
      "Relatório de Avaliação Preliminar e Investigação Confirmatória",
      "Perfis construtivos de poços de monitoramento e mapa potenciométrico",
      "Modelo Conceitual de Contaminação e protocolo técnico junto à CETESB",
    ],
    impactMetrics: [
      { label: "Setor", value: "Metalurgia" },
      { label: "Órgão", value: "CETESB / DD-038" },
      { label: "Status", value: "Conformidade Total" },
    ],
    coverImage: "/images/field/sondagem-trado-solo.jpg",
    pinX: 378,
    pinY: 432,
  },
  {
    slug: "drenagem-inundacoes-riscos-hidrogeologicos-rs",
    code: "CASE 05",
    title: "Estudo de Drenagem, Suscetibilidade a Inundações e Resiliência Territorial",
    sector: "Infraestrutura & Território",
    stateUf: "RS",
    stateName: "Rio Grande do Sul",
    locationLabel: "Região Metropolitana & Vales – RS",
    year: "2024",
    serviceAreaCode: "03",
    serviceAreaName: "Recursos Hídricos e Hidrogeologia",
    summary:
      "Avaliação integrada da dinâmica de bacia hidrográfica, comportamento geológico da planície aluvial, drenagem lenta pós-cheias e recomendações técnicas para proteção de ativos industriais e áreas urbanas.",
    challenge:
      "Compreender os condicionantes geomorfológicos e pedológicos que retardam a drenagem em eventos extremos e orientar decisões seguras de reconstrução, zoneamento e planos de emergência.",
    methodology: [
      "Análise geomorfológica da planície de inundação, declividades e saturação dos solos",
      "Levantamento de suscetibilidade a alagamentos e processos erosivos marginais",
      "Mapeamento de áreas críticas e modelagem de cenários extremos de precipitação",
      "Estruturação de recomendações técnicas para PGR, PAE e drenagem sustentável",
    ],
    deliverables: [
      "Diagnóstico hidrogeológico e geomorfológico de vulnerabilidade",
      "Mapas temáticos de suscetibilidade a inundações e restrições territoriais",
      "Diretrizes de mitigação e planos de ação de emergência (PAE)",
    ],
    impactMetrics: [
      { label: "Especialidade", value: "Hidrogeologia" },
      { label: "Clima", value: "Eventos Extremos" },
      { label: "Autoridade", value: "Mídia Nacional" },
    ],
    coverImage: "/images/field/monitoramento-agua.jpg",
    pinX: 326,
    pinY: 576,
  },
  {
    slug: "esia-padroes-ifc-complexo-energetico-ba",
    code: "CASE 06",
    title: "ESIA Aderente aos Padrões IFC e Estimativa CAPEX/OPEX Ambiental em Energia",
    sector: "Energia",
    stateUf: "BA",
    stateName: "Bahia",
    locationLabel: "Interior da Bahia – BA",
    year: "2025",
    serviceAreaCode: "08",
    serviceAreaName: "Due Diligence, Financiamento e Sustentabilidade",
    summary:
      "Coordenação de análise de lacunas socioambientais frente aos Padrões de Desempenho da International Finance Corporation (IFC), estruturação de ESAP e orçamento ambiental do ciclo de vida do ativo.",
    challenge:
      "Atender simultaneamente à legislação brasileira e às exigências rigorosas de financiadores internacionais, garantindo previsibilidade de CAPEX e OPEX ambiental antes do fechamento financeiro.",
    methodology: [
      "Gap analysis detalhada frente aos 8 Padrões de Desempenho da IFC",
      "Avaliação de riscos do meio físico, recursos hídricos e restrições territoriais",
      "Elaboração do Plano de Ação Ambiental e Social (ESAP) com metas e prazos auditáveis",
      "Orçamentação detalhada de investimentos (CAPEX) e custos operacionais (OPEX) ambientais",
    ],
    deliverables: [
      "Relatório ESIA e Matriz de Aderência aos Padrões IFC",
      "Plano de Ação Ambiental e Social (ESAP)",
      "Estudo de previsibilidade financeira CAPEX/OPEX ambiental",
    ],
    impactMetrics: [
      { label: "Padrão", value: "IFC Performance" },
      { label: "Entregável", value: "ESIA + ESAP" },
      { label: "Gestão", value: "CAPEX / OPEX" },
    ],
    coverImage: "/images/field/piezometro-campo.jpg",
    pinX: 498,
    pinY: 296,
  },
  {
    slug: "hidrogeologia-batimetria-outorga-industria-pr",
    code: "CASE 07",
    title: "Hidrogeologia, Batimetria e Regularização de Outorga Hídrica Industrial",
    sector: "Indústria",
    stateUf: "PR",
    stateName: "Paraná",
    locationLabel: "Região Centro-Sul – PR",
    year: "2024",
    serviceAreaCode: "03",
    serviceAreaName: "Recursos Hídricos e Hidrogeologia",
    summary:
      "Levantamento batimétrico de reservatório industrial, caracterização hidrogeológica de aquífero local, instalação de piezômetros e condução integral do processo de outorga de uso da água.",
    challenge:
      "Garantir segurança hídrica para ampliação industrial comprovando disponibilidade quantitativa e qualitativa sem impacto negativo sobre corpos hídricos vizinhos.",
    methodology: [
      "Campanha de batimetria e levantamento topobatimétrico de reservatório superficial",
      "Ensaios hidrogeológicos e campanha de amostragem de qualidade de água",
      "Instalação de rede piezométrica para acompanhamento sazonal do nível d'água",
      "Protocolo técnico de outorga e atendimento completo ao órgão gestor estadual",
    ],
    deliverables: [
      "Estudo hidrológico, hidrogeológico e mapa batimétrico",
      "Relatório de monitoramento de qualidade de água superficial e subterrânea",
      "Dossiê técnico para obtenção de outorga de recursos hídricos",
    ],
    impactMetrics: [
      { label: "Técnica", value: "Batimetria + Poços" },
      { label: "Regularização", value: "Outorga Aprovada" },
      { label: "Setor", value: "Industrial" },
    ],
    coverImage: "/images/field/hidrologia-batimetria.jpg",
    pinX: 356,
    pinY: 478,
  },
  {
    slug: "gestao-ambiental-controle-erosao-corredor-logistico-pa",
    code: "CASE 08",
    title: "Controle de Erosão, Monitoramento Hídrico e PRAD em Corredor de Mineração",
    sector: "Mineração & Logística",
    stateUf: "PA",
    stateName: "Pará",
    locationLabel: "Sudeste do Pará – PA",
    year: "2025",
    serviceAreaCode: "05",
    serviceAreaName: "Gestão, Conformidade e Monitoramento Ambiental",
    summary:
      "Acompanhamento de campo para estabilização de processos erosivos severos (voçorocas), monitoramento de qualidade de água e implantação de recuperação de áreas degradadas ao longo de faixa de servidão.",
    challenge:
      "Conter avanço erosivo acelerado em período de alta pluviosidade amazônica próximo a cursos d'água, mantendo conformidade contínua das condicionantes da Licença de Operação.",
    methodology: [
      "Diagnóstico pedológico e morfodinâmico das frentes erosivas e pontos de aporte de sedimentos",
      "Implantação e inspeção de dispositivos de drenagem e bacias de retenção",
      "Campanhas periódicas de monitoramento de turbidez e qualidade de águas superficiais",
      "Acompanhamento técnico de revegetação e consolidação de PRAD em áreas de apoio",
    ],
    deliverables: [
      "Diagnóstico e projeto técnico de controle de erosão e assoreamento",
      "Relatórios periódicos de monitoramento hídrico e atendimento a condicionantes",
      "Relatório executivo de implantação e acompanhamento do PRAD",
    ],
    impactMetrics: [
      { label: "Bioma", value: "Amazônia / PA" },
      { label: "Frente", value: "Erosão & PRAD" },
      { label: "Conformidade", value: "LO Contínua" },
    ],
    coverImage: "/images/field/prad-recuperacao.jpg",
    pinX: 368,
    pinY: 164,
  },
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
