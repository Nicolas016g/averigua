export interface ClientPartnerItem {
  id: string;
  name: string;
  category: string;
  detail: string;
  logoPath?: string;
}

/**
 * Carrossel de clientes e setores atendidos diretamente.
 * Conforme Ata de Dezembro/2026: foco em contratação corporativa direta
 * (mineração, infraestrutura, indústria, metalurgia, energia), evitando construtoras.
 * Para exibir logotipos de clientes específicos após liberação de NDA, basta preencher `logoPath`.
 */
export const CLIENT_CAROUSEL_ITEMS: ClientPartnerItem[] = [
  {
    id: "metro-trem",
    name: "Infraestrutura Metroferroviária",
    category: "Metrô & Trem",
    detail: "Estudos de Impacto Ambiental (EIA/RIMA) e PBA",
  },
  {
    id: "mineracao",
    name: "Operações de Mineração",
    category: "Pesquisa & Lavra",
    detail: "Sondagem diamantada, geotecnia e espeleologia",
  },
  {
    id: "rodovias",
    name: "Concessionárias Rodoviárias",
    category: "Transportes",
    detail: "Estabilidade de encostas, taludes e licenciamento",
  },
  {
    id: "industria",
    name: "Complexos Industriais",
    category: "Indústria",
    detail: "Licenças LP/LI/LO, GAC e atendimento CETESB",
  },
  {
    id: "metalurgia",
    name: "Setor Metalúrgico",
    category: "Metalurgia",
    detail: "Áreas contaminadas, piezômetros e PGR/PAE",
  },
  {
    id: "energia",
    name: "Geração & Transmissão de Energia",
    category: "Energia",
    detail: "ESIA aderente aos Padrões IFC e outorgas",
  },
  {
    id: "parques-turismo",
    name: "Áreas Naturais & Turísticas",
    category: "Gestão Territorial",
    detail: "Mapeamento de riscos geológicos e nascentes",
  },
  {
    id: "financiadores",
    name: "Due Diligence & Investidores",
    category: "Governança ESG / IFC",
    detail: "ESAP, passivos e CAPEX/OPEX ambiental",
  },
];
