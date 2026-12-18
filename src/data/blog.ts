export interface BlogSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverCaption: string;
  tags: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "montanhas-no-brasil",
    category: "Geologia & Geomorfologia",
    title: "Montanhas no Brasil: o que a geologia explica sobre nossas serras e maciços",
    subtitle:
      "Por que muita gente acredita que o Brasil não tem montanhas — e como a história tectônica de bilhões de anos moldou escarpas decisivas para a engenharia e o meio ambiente.",
    excerpt:
      "Durante décadas, repetiu-se a ideia de que o Brasil não possui montanhas por estar no interior da Placa Sul-Americana. A geologia conta uma história muito mais rica — e estratégica para quem planeja obras, mineração e uso do solo.",
    publishedAt: "Dezembro de 2026",
    readingTime: "7 min de leitura",
    author: "Thamiris Basilio",
    authorRole: "Geóloga · Fundadora e Responsável Técnica da Averigua",
    coverImage: "/images/blog/montanhas-no-brasil.jpg",
    coverCaption:
      "Escarpa cristalina brasileira: maciços granítico-gnáissicos antigos moldados por centenas de milhões de anos de soerguimento e erosão diferencial.",
    tags: ["Geologia do Brasil", "Geomorfologia", "Serras Cristalinas", "Riscos Geológicos"],
    keyTakeaways: [
      "O Brasil possui, sim, sistemas montanhosos relevantes — como a Serra da Mantiqueira, Serra do Mar, Serra do Espinhaço e a Serra do Imeri (Pico da Neblina, 2.995 m).",
      "Diferente dos Andes (dobramentos modernos em borda de placa), nossas serras resultam de antigas colisões continentais do Pré-Cambriano combinadas com reativações tectônicas e erosão diferencial.",
      "Entender a estrutura das rochas, fraturas e manto de alteração dessas encostas é indispensável para rodovias, ferrovias, mineração e prevenção de deslizamentos.",
    ],
    sections: [
      {
        heading: "O mito de um país sem montanhas",
        paragraphs: [
          "É muito comum ouvir, ainda nos bancos escolares, que o Brasil não tem montanhas — apenas planaltos, planícies e depressões. Essa afirmação nasceu de uma interpretação restrita do conceito de montanha, associada exclusivamente a cadeias jovens formadas pelo choque recente de placas tectônicas, como os Andes ou o Himalaia.",
          "Quando observamos o território brasileiro com rigor geológico e geomorfológico, porém, o cenário é outro. Critérios internacionais adotados pela ONU e pelo Programa das Nações Unidas para o Meio Ambiente (PNUMA) classificam áreas montanhosas considerando altitude, amplitude altimétrica e declividade das vertentes. Sob essa régua científica, diversas províncias brasileiras são inquestionavelmente montanhosas.",
        ],
      },
      {
        heading: "Cadeias antigas, raízes profundas: como nasceram nossas serras",
        paragraphs: [
          "O Brasil repousa sobre a porção estável da Placa Sul-Americana, composta por escudos cristalinos pré-cambrianos com idades que ultrapassam 600 milhões — e em alguns núcleos cratônicos, mais de 2 bilhões de anos. No passado remoto, colisões entre antigos continentes ergueram verdadeiras cordilheiras gigantescas onde hoje estão Minas Gerais, Rio de Janeiro, São Paulo, Espírito Santo e o norte amazônico.",
          "Ao longo de centenas de milhões de anos, o intemperismo e a erosão desgastaram os picos originais, expondo as raízes graníticas, gnáissicas e quartzíticas dessas antigas cadeias. Mais recentemente — durante a abertura do Oceano Atlântico no Mesozoico e reativações cenozoicas — grandes falhas geológicas soergueram blocos crustais, esculpindo paredões impressionantes como a Serra do Mar, a Serra da Mantiqueira e a Serra dos Órgãos.",
        ],
        callout:
          "As montanhas brasileiras não são 'menores por acaso': elas são o retrato de cordilheiras antiquíssimas reafeiçoadas por falhamentos tectônicos e milhões de anos de clima tropical úmido.",
      },
      {
        heading: "Os grandes expoentes do relevo montanhoso brasileiro",
        paragraphs: [
          "No extremo norte, o Maciço das Guianas abriga o ponto culminante do país: o Pico da Neblina, com 2.995 metros de altitude, esculpido em rochas sedimentares e metamórficas muito antigas do Supergrupo Roraima. Já no Sudeste, a Serra da Mantiqueira reúne alguns dos maciços mais emblemáticos do país — como o Pico da Bandeira (2.891 m), a Pedra da Mina (2.798 m) e o Pico das Agulhas Negras (2.791 m).",
          "Mais para o interior, a Serra do Espinhaço estende-se por mais de mil quilômetros entre Minas Gerais e Bahia, sustentada por quartzitos extremamente resistentes à erosão e intimamente ligada à história mineral brasileira e à recarga de bacias hidrográficas vitais.",
        ],
      },
      {
        heading: "Por que isso importa para grandes empreendimentos e sustentabilidade",
        paragraphs: [
          "Compreender a origem geológica das montanhas brasileiras vai muito além da curiosidade acadêmica. Como nossas serras combinam rochas cristalinas fraturadas com espessos mantos de solo residual gerados pelo intemperismo tropical, elas apresentam dinâmica de encostas extremamente sensível a cortes, vibrações e chuvas concentradas.",
          "Em projetos de rodovias, ferrovias, linhas de transmissão, mineração ou expansão urbana em áreas serranas, o mapeamento geológico-geotécnico prévio é o que separa uma obra segura e resiliente de passivos severos — como escorregamentos, queda de blocos, erosão acelerada e assoreamento de nascentes. Na Averigua, ler a história da rocha antes de intervir no terreno é o primeiro passo de qualquer solução ambiental consistente.",
        ],
      },
    ],
  },
  {
    slug: "el-nino",
    category: "Clima, Água & Riscos Geológicos",
    title: "El Niño: como o aquecimento do Pacífico transforma o solo, as águas e os riscos no Brasil",
    subtitle:
      "Entenda os mecanismos do fenômeno, seus efeitos opostos entre o Sul/Sudeste e o Norte/Nordeste e o papel da geologia e da hidrogeologia na prevenção de desastres e proteção de ativos.",
    excerpt:
      "Quando as águas do Pacífico Equatorial aquecem acima da média, toda a circulação atmosférica sobre a América do Sul muda. Do excesso de chuvas que satura encostas e planícies às estiagens severas, o El Niño exige leitura técnica do meio físico.",
    publishedAt: "Dezembro de 2026",
    readingTime: "8 min de leitura",
    author: "Thamiris Basilio",
    authorRole: "Geóloga · Fundadora e Responsável Técnica da Averigua",
    coverImage: "/images/blog/el-nino.jpg",
    coverCaption:
      "Dinâmica atmosférica e resposta de bacias hidrográficas: o acoplamento entre oceano, atmosfera e relevo define onde ocorrem inundações severas ou secas prolongadas.",
    tags: ["El Niño", "Hidrogeologia", "Drenagem & Inundações", "Gestão de Riscos"],
    keyTakeaways: [
      "O El Niño é a fase quente do ciclo ENOS (El Niño–Oscilação Sul), caracterizada pelo aquecimento anômalo das águas superficiais do Oceano Pacífico Equatorial e enfraquecimento dos ventos alísios.",
      "No Brasil, seu impacto é marcadamente assimétrico: bloqueios atmosféricos intensificam chuvas extremas no Sul, enquanto reduzem a precipitação em vastas áreas da Amazônia e do Nordeste.",
      "A resposta do terreno à chuva extrema depende da geologia, pedologia e geomorfologia local — fatores determinantes em inundações prolongadas e deslizamentos.",
    ],
    sections: [
      {
        heading: "O que acontece no Pacífico — e por que chega até nossas bacias",
        paragraphs: [
          "O El Niño não é uma tempestade isolada, mas uma reorganização em escala planetária da interação entre oceano e atmosfera. Em condições neutras, os ventos alísios empurram as águas quentes da superfície do Oceano Pacífico Equatorial para oeste, em direção à Austrália e Indonésia, permitindo a ressurgência de águas frias junto à costa da América do Sul.",
          "Durante episódios de El Niño, esses ventos enfraquecem ou chegam a inverter-se. A piscina de águas quentes espalha-se pelo Pacífico central e oriental, elevando a evaporação e deslocando grandes centros de convecção atmosférica. Esse reposicionamento altera os jatos de altos níveis que atravessam a América do Sul, criando corredores persistentes de umidade sobre a Região Sul e inibindo a formação de chuvas sobre parte expressiva do Norte e do Nordeste.",
        ],
      },
      {
        heading: "Quando a atmosfera encontra a geologia: saturação, deslizamentos e drenagem lenta",
        paragraphs: [
          "A meteorologia prevê o volume de chuva; a geologia explica o que o terreno fará com essa água. Quando volumes pluviométricos equivalentes a vários meses caem em poucos dias sobre bacias de drenagem, o solo atinge rapidamente seu limite de infiltração e saturação.",
          "Em áreas de relevo íngreme, o aumento da poropressão da água nos poros do solo e nas fraturas das rochas reduz drasticamente a resistência ao cisalhamento das encostas, deflagrando escorregamentos planares, corridas de detritos e rupturas de taludes em rodovias e áreas urbanas. Já em planícies aluviais de baixa declividade — como observado de forma dramática nas enchentes históricas do Rio Grande do Sul em 2024 — a própria geometria geológica do relevo, somada a níveis elevados de lagos e rios receptores, faz com que o escoamento das águas demore semanas para ser concluído.",
        ],
        callout:
          "Chuvas extremas não atingem todos os terrenos da mesma forma: declividade, tipo de solo, profundidade da rocha e capacidade de drenagem da bacia determinam a magnitude real do impacto.",
      },
      {
        heading: "O outro extremo: estiagens, aquíferos e segurança hídrica",
        paragraphs: [
          "Enquanto o Sul lida com excesso hídrico, o El Niño frequentemente impõe secas severas na Bacia Amazônica e no semiárido nordestino, além de ondas de calor no Centro-Oeste e Sudeste. Nesses cenários, rios reduzem drasticamente sua vazão, reservatórios caem e a pressão sobre a captação de águas subterrâneas aumenta.",
          "Para indústrias, operações minerárias e empreendimentos de energia, o impacto operacional é direto: variação na disponibilidade hídrica, necessidade de revisão de outorgas, alteração da concentração de poluentes em corpos receptores e exigência de monitoramento rigoroso de poços e piezômetros.",
        ],
      },
      {
        heading: "Adaptação técnica: como empresas reduzem vulnerabilidades climáticas",
        paragraphs: [
          "A intensificação de eventos climáticos extremos torna obsoleto o planejamento baseado apenas em médias históricas antigas. Empreendimentos resilientes incorporam a leitura geológica e hidrológica desde a fase de viabilidade até a operação.",
          "Entre as medidas mais eficazes estão o mapeamento atualizado de suscetibilidade a deslizamentos e inundações, revisão de sistemas de drenagem e bacias de contenção, monitoramento contínuo de águas superficiais e subterrâneas, e a estruturação realista de Programas de Gerenciamento de Riscos (PGR) e Planos de Ação de Emergência (PAE) — conectando ciência do meio físico à continuidade operacional e à proteção das comunidades vizinhas.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
