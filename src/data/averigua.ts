export interface ServiceArea {
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  isDifferential?: boolean;
  summary: string;
  items: string[];
  deliverables: string[];
  idealFor: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SectorItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
}

export const AVERIGUA = {
  brand: "Averigua",
  fullName: "Averigua Consultoria Ambiental",
  tagline: "Geologia e Soluções Ambientais",
  foundedYear: 2017,
  headquarters: "São Carlos – SP",
  coverage: "Atuação em todo o Brasil",
  coordinates: "22°01'S 47°53'W",
  contact: {
    phoneDisplay: "(16) 99723-2636",
    whatsappNumber: "5516997232636",
    whatsappUrl:
      "https://wa.me/5516997232636?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Averigua%20e%20gostaria%20de%20conversar%20sobre%20um%20estudo%20geol%C3%B3gico%20ou%20ambiental.",
    email: "contato@averigua.com.br",
    instagramHandle: "@averigua.consultoria",
    instagramUrl: "https://www.instagram.com/averigua.consultoria/",
    website: "www.averigua.com.br",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Quem Somos", href: "/quem-somos" },
    { label: "Serviços", href: "/servicos" },
    { label: "Cases", href: "/cases" },
    { label: "Blog", href: "/blog" },
  ],
  sectors: [
    {
      id: "mineracao",
      name: "Mineração",
      subtitle: "Pesquisa mineral, licenciamento e estabilidade geotécnica",
      description:
        "Caracterização de maciços rochosos, acompanhamento de praças de sondagem diamantada, licenciamento, espeleologia e gestão de riscos.",
    },
    {
      id: "transportes",
      name: "Infraestrutura de Transportes",
      subtitle: "Metrô, trens, ferrovias e rodovias",
      description:
        "Estudos de impacto ambiental (EIA/RIMA), planos básicos ambientais (PBA), mapeamento de taludes, drenagem e monitoramento em obras lineares de grande porte.",
    },
    {
      id: "industria",
      name: "Indústria & Metalurgia",
      subtitle: "Conformidade, áreas contaminadas e licenciamento",
      description:
        "Avaliação preliminar e investigatória de áreas contaminadas (GAC), licenças LP/LI/LO, atendimento a exigências da CETESB e órgãos estaduais, PGR/PAE e RAPP.",
    },
    {
      id: "energia",
      name: "Energia",
      subtitle: "Viabilidade territorial, hidrogeologia e padrões IFC",
      description:
        "Estudos de viabilidade ambiental (EVA), outorgas de recursos hídricos, ESIA aderente aos Padrões de Desempenho IFC e estimativas CAPEX/OPEX ambiental.",
    },
    {
      id: "territorio",
      name: "Áreas Naturais, Urbanas e Turísticas",
      subtitle: "Riscos geológicos, nascentes e planejamento territorial",
      description:
        "Mapeamento de suscetibilidade a deslizamentos e erosão, estudos de drenagem e inundações, zoneamento ambiental e recuperação de áreas degradadas.",
    },
  ] as SectorItem[],
  multidisciplinaryAreas: [
    "Geologia",
    "Engenharia Ambiental",
    "Engenharia Civil",
    "Arquitetura e Urbanismo",
    "Biologia",
    "Gestão Ambiental",
    "Geografia",
    "Direito Ambiental",
  ],
  thamiris: {
    name: "Thamiris Basilio",
    role: "Fundadora & Responsável Técnica",
    titleTag: "Geóloga · Mestra · Doutoranda em Geociência e Meio Ambiente",
    shortBio:
      "Geóloga formada pela UNESP, Mestra em Engenharia Urbana pela UFSCar e Doutoranda em Geociência e Meio Ambiente pela UNESP. Especialista em Perícia Ambiental, lidera desde 2017 estudos de alta complexidade em geologia, solo, licenciamento e gestão de riscos ambientais em projetos de infraestrutura, mineração e indústria em todo o país.",
    credentials: [
      "Graduação em Geologia — UNESP (Rio Claro)",
      "Mestrado em Engenharia Urbana — UFSCar",
      "Doutorado em andamento em Geociência e Meio Ambiente — UNESP",
      "Especialista em Perícia Ambiental e Geoprocessamento",
    ],
    media: [
      {
        outlet: "Record News / R7",
        title:
          "Entrevista técnica: por que inundações no Rio Grande do Sul demandam análise geológica e drenagem de longo prazo",
        date: "Maio de 2024",
        url: "https://noticias.r7.com/record-news/video/entenda-por-que-inundacoes-no-rs-ainda-vao-demorar-para-serem-drenadas-08052024/",
      },
      {
        outlet: "XIX GeoPolíticas · FEBRAGEO / UNESP",
        title:
          "Palestra técnica no Instituto de Geociências e Ciências Exatas (IGCE) — Rio Claro",
        date: "Outubro de 2025",
        url: "",
      },
      {
        outlet: "Podcast no Spotify",
        title:
          "Geologia aplicada, consultoria ambiental e tomada de decisão em grandes empreendimentos",
        date: "Episódio em destaque",
        url: "https://open.spotify.com/episode/6Lh2iWWQHtkFz4W8inprFD",
      },
      {
        outlet: "Participação em Vídeo · YouTube",
        title:
          "Debate técnico sobre riscos geológicos, meio físico e licenciamento",
        date: "Acervo de entrevistas",
        url: "https://www.youtube.com/watch?v=B8OXzybyweM&t=4286s",
      },
    ],
  },
  serviceAreas: [
    {
      code: "01",
      slug: "licenciamento-e-estudos-ambientais",
      title: "Licenciamento e Estudos Ambientais",
      shortTitle: "Licenciamento & EIA/RIMA",
      tagline: "Viabilidade, licenças LP/LI/LO e estudos de grande porte",
      summary:
        "Condução técnica completa desde o Estudo de Viabilidade Ambiental até a obtenção e renovação de licenças, coordenação de EIA/RIMA e programas básicos ambientais.",
      items: [
        "Estudos de Viabilidade Ambiental (EVA) e análise de restrições à implantação",
        "Obtenção, renovação e acompanhamento de licenças ambientais (LP, LI e LO) e atendimento a exigências",
        "Elaboração e coordenação de EIA/RIMA, RAP, EAS, RCA/PCA e demais estudos aplicáveis",
        "Avaliação integrada de impactos e medidas de prevenção, mitigação, controle e compensação",
        "Planos e programas ambientais (PBA, PGA, PCAO), pareceres, laudos e notas técnicas",
        "Diagnóstico Socioambiental Participativo (DSAP)",
      ],
      deliverables: ["EVA", "EIA/RIMA", "PBA / PGA", "LP · LI · LO", "RAP / EAS / RCA"],
      idealFor: ["Metrô e Trem", "Rodovias", "Mineração", "Indústria", "Energia"],
    },
    {
      code: "02",
      slug: "geologia-geotecnia-e-riscos-geologicos",
      title: "Geologia, Geotecnia e Riscos Geológicos",
      shortTitle: "Geologia & Geotecnia",
      tagline: "Solo, maciços rochosos, encostas, sondagens e espeleologia",
      summary:
        "Nosso núcleo de especialidade: leitura profunda do meio físico, estabilidade de taludes e encostas, prevenção de deslizamentos, sondagens e prospecção espeleológica.",
      items: [
        "Diagnósticos de geologia, geomorfologia, pedologia e dinâmica superficial",
        "Avaliação de estabilidade de encostas e taludes, caracterização de maciços rochosos e processos erosivos",
        "Mapeamento de suscetibilidade, perigos e riscos geológicos (movimentos de massa e erosão)",
        "Avaliação de riscos em infraestrutura, áreas urbanas e áreas naturais de uso turístico",
        "Planejamento e acompanhamento de investigações geológico-geotécnicas e sondagens a trado e SPT",
        "Mapeamento espeleológico (análise prévia e prospecção)",
      ],
      deliverables: [
        "Mapeamento Geológico",
        "Estabilidade de Taludes",
        "Sondagem Trado & SPT",
        "Carta de Riscos",
        "Espeleologia",
      ],
      idealFor: ["Mineração", "Rodovias", "Ferrovias", "Áreas Naturais", "Indústria"],
    },
    {
      code: "03",
      slug: "recursos-hidricos-e-hidrogeologia",
      title: "Recursos Hídricos e Hidrogeologia",
      shortTitle: "Hidrogeologia & Águas",
      tagline: "Aquíferos, drenagem, inundações, outorgas e poços",
      summary:
        "Compreensão integrada das águas superficiais e subterrâneas para segurança hídrica, regularização de captações e prevenção de alagamentos e interferências.",
      items: [
        "Estudos hidrológicos e hidrogeológicos, caracterização de aquíferos e dinâmica hídrica",
        "Avaliação de drenagem, suscetibilidade a inundações e interferências em corpos d'água",
        "Outorga e regularização dos usos de recursos hídricos",
        "Planejamento e acompanhamento da instalação de poços de monitoramento e piezômetros",
      ],
      deliverables: [
        "Estudo Hidrogeológico",
        "Outorga de Água",
        "Poços e Piezômetros",
        "Estudo de Drenagem",
      ],
      idealFor: ["Mineração", "Indústria", "Energia", "Infraestrutura"],
    },
    {
      code: "04",
      slug: "gerenciamento-de-areas-contaminadas",
      title: "Gerenciamento de Áreas Contaminadas (GAC)",
      shortTitle: "Áreas Contaminadas (GAC)",
      tagline: "Da avaliação preliminar à remediação e encerramento",
      summary:
        "Investigação rigorosa de passivos de solo e água subterrânea para operações industriais, aquisições estratégicas, financiamentos e atendimento a órgãos ambientais.",
      items: [
        "Avaliação preliminar de áreas e terrenos com potencial de contaminação",
        "Investigações confirmatória e detalhada e elaboração de modelos conceituais de contaminação",
        "Avaliação de risco à saúde humana e planejamento de intervenções",
        "Acompanhamento de remediação ambiental e monitoramento contínuo",
      ],
      deliverables: [
        "Avaliação Preliminar",
        "Investigação Confirmatória",
        "Modelo Conceitual",
        "Plano de Intervenção",
      ],
      idealFor: ["Indústria", "Metalurgia", "Logística", "Operações M&A"],
    },
    {
      code: "05",
      slug: "gestao-conformidade-e-monitoramento",
      title: "Gestão, Conformidade e Monitoramento Ambiental",
      shortTitle: "Gestão & Monitoramento",
      tagline: "Obras, condicionantes, PRAD, água, ar, ruído e IBAMA",
      summary:
        "Acompanhamento técnico de campo em obras e operações para assegurar cumprimento integral de condicionantes, controle de erosão e obrigações regulatórias.",
      items: [
        "Gestão ambiental de obras e operações, inspeções e relatórios de condicionantes",
        "Coordenação de campanhas de monitoramento de águas, ar, ruído e vibração",
        "Controle de erosão, assoreamento e morfodinâmica; gestão de resíduos sólidos e efluentes",
        "Elaboração e acompanhamento de Planos de Recuperação de Áreas Degradadas (PRAD)",
        "Apoio ao Cadastro Técnico Federal (CTF/APP) e entrega do RAPP/IBAMA",
        "Programas de educação ambiental e comunicação socioambiental",
      ],
      deliverables: ["Gestão de Obras", "Monitoramento", "PRAD", "CTF/APP & RAPP"],
      idealFor: ["Infraestrutura", "Mineração", "Indústria", "Metalurgia"],
    },
    {
      code: "06",
      slug: "regularizacao-e-planejamento-territorial",
      title: "Regularização e Planejamento Territorial",
      shortTitle: "Planejamento Territorial",
      tagline: "Zoneamento ambiental, restrições, CAR e geoprocessamento",
      summary:
        "Inteligência espacial e análise de restrições ambientais e fundiárias para embasar a implantação segura de ativos industriais, lineares e rurais.",
      items: [
        "Zoneamento ambiental e análise multicritério de restrições territoriais",
        "Geoprocessamento e mapeamento temático de alta precisão",
        "Cadastro Ambiental Rural (CAR) e apoio à regularização de imóveis rurais",
      ],
      deliverables: ["Zoneamento Ambiental", "Georreferenciamento", "CAR"],
      idealFor: ["Energia", "Infraestrutura", "Propriedades Rurais", "Indústria"],
    },
    {
      code: "07",
      slug: "gestao-de-riscos-e-emergencias",
      title: "Gestão de Riscos e Emergências",
      shortTitle: "Riscos & Emergências",
      tagline: "PGR, PAE e resposta a cenários ambientais e tecnológicos",
      summary:
        "Identificação preventiva de cenários críticos e estruturação de protocolos claros de prevenção, contingência e resposta a emergências.",
      items: [
        "Identificação e avaliação de perigos e riscos ambientais e tecnológicos",
        "Elaboração e revisão de Programas de Gerenciamento de Riscos (PGR)",
        "Planos de Ação de Emergência (PAE) com matriz de resposta e responsabilidades",
      ],
      deliverables: ["Análise de Perigos", "PGR", "PAE"],
      idealFor: ["Indústria", "Metalurgia", "Mineração", "Rodovias e Ferrovias"],
    },
    {
      code: "08",
      slug: "due-diligence-financiamento-e-sustentabilidade",
      title: "Due Diligence, Financiamento e Sustentabilidade",
      shortTitle: "ESIA (IFC) & Due Diligence",
      tagline: "Assessoria estratégica · Padrões IFC · CAPEX/OPEX ambiental",
      isDifferential: true,
      summary:
        "Diferencial estratégico para empresas e investidores: avaliações socioambientais alinhadas a bancos multilaterais (Padrões de Desempenho IFC), due diligence e previsibilidade financeira.",
      items: [
        "Due diligence ambiental para aquisição de ativos, imóveis e empreendimentos",
        "Elaboração e coordenação de ESIA aderente aos Padrões de Desempenho da IFC",
        "Análise de lacunas (gap analysis) e planos de ação ambiental e social (ESAP)",
        "Estimativa de investimentos ambientais (CAPEX) e custos operacionais (OPEX)",
        "Apoio a orçamentos, riscos de custos e planejamento ambiental no ciclo de vida",
      ],
      deliverables: ["ESIA / IFC", "ESAP", "Due Diligence", "CAPEX / OPEX Ambiental"],
      idealFor: ["Grandes Projetos", "Mineração", "Energia", "Infraestrutura", "Investidores"],
    },
  ] as ServiceArea[],
  faqs: [
    {
      question: "Preciso de licença ambiental para abrir ou ampliar minha empresa?",
      answer:
        "A necessidade depende da atividade, do porte, da localização e das regras aplicáveis. A Averigua avalia o enquadramento legal e técnico e orienta quanto ao licenciamento ou à dispensa.",
    },
    {
      question: "Recebi uma exigência da CETESB ou de outro órgão ambiental. O que faço?",
      answer:
        "Analisamos tecnicamente a exigência, identificamos os levantamentos, documentos e estudos necessários e conduzimos a elaboração da resposta técnica dentro dos prazos.",
    },
    {
      question: "Vou comprar um terreno ou ativo industrial. Como saber se existe contaminação?",
      answer:
        "A avaliação preliminar (e due diligence ambiental) investiga históricos de uso, fontes potenciais e indícios de passivo, definindo com precisão se há necessidade de investigações confirmatórias.",
    },
    {
      question: "Meu financiador exige estudos conforme os padrões IFC. Vocês atendem?",
      answer:
        "Sim. Coordenamos estudos socioambientais (ESIA), avaliamos lacunas frente aos Padrões de Desempenho da International Finance Corporation (IFC) e estruturamos planos de ação (ESAP).",
    },
    {
      question: "Posso utilizar água de poço ou captar água de um rio?",
      answer:
        "Avaliamos as condições hidrogeológicas e de uso e orientamos todo o processo de regularização junto ao órgão gestor, incluindo outorga ou eventual dispensa.",
    },
    {
      question: "Quanto custa regularizar ambientalmente um empreendimento?",
      answer:
        "O investimento depende do porte, da atividade, da situação documental e dos estudos requeridos. Estruturamos estimativas de CAPEX e OPEX ambiental para dar previsibilidade ao seu projeto.",
    },
    {
      question: "Minha empresa precisa entregar o RAPP ao IBAMA?",
      answer:
        "Verificamos o enquadramento das atividades no Cadastro Técnico Federal (CTF/APP) e as obrigações do RAPP (entrega anual entre 1º de fevereiro e 30 de março), apoiando o preenchimento técnico.",
    },
    {
      question: "Minha operação precisa de PGR ou PAE?",
      answer:
        "Avaliamos os requisitos regulatórios e os perigos ambientais e tecnológicos da atividade para estruturar Programas de Gerenciamento de Riscos (PGR) e Planos de Ação de Emergência (PAE).",
    },
  ] as FaqItem[],
} as const;
