import { HeroParallax } from "@/components/hero/HeroParallax";
import { ClientCarouselSection } from "@/components/home/ClientCarouselSection";
import { BrazilHeatmapSection } from "@/components/home/BrazilHeatmapSection";
import { QuoteDividerSection } from "@/components/home/QuoteDividerSection";
import { GeologySustainabilitySection } from "@/components/home/GeologySustainabilitySection";
import { MethodSection } from "@/components/home/MethodSection";
import { ServicesCarouselSection } from "@/components/home/ServicesCarouselSection";
import { ThamirisSummarySection } from "@/components/home/ThamirisSummarySection";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Parallax (to-top.ch inspired, 6-plane Brazilian Serra) */}
      <HeroParallax />

      {/* 2. Carrossel Clientes & Setores Diretos */}
      <ClientCarouselSection />

      {/* 3. Regiões em que mais atuamos — Mapa do Brasil com Mapa de Calor */}
      <BrazilHeatmapSection />

      {/* 4. Divisor com frases/citações escolhidas */}
      <QuoteDividerSection />

      {/* 5. Geologia e sua ligação com meio ambiente e sustentabilidade */}
      <GeologySustainabilitySection />

      {/* 6. Método de atuação Averigua (princípios, missão, valores e etapas) */}
      <MethodSection />

      {/* 7. Carrossel com cards dos 8 serviços oficiais */}
      <ServicesCarouselSection />

      {/* 8. Resumo da biografia Thamiris Basilio como responsável técnica */}
      <ThamirisSummarySection />

      {/* 9. Convite para contato direto */}
      <ContactInviteSection />
    </>
  );
}
