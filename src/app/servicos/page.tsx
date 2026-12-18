import { ServicesShowcase } from "@/components/services/ServicesShowcase";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export const metadata = {
  title: "Serviços",
  description:
    "Conheça as 8 áreas de atuação oficial da Averigua: Licenciamento (EIA/RIMA, PBA), Geologia e Geotecnia, Hidrogeologia, Áreas Contaminadas (GAC), Gestão Ambiental, Planejamento Territorial, Riscos (PGR/PAE) e ESIA (Padrões IFC).",
};

export default function ServicosPage() {
  return (
    <>
      <ServicesShowcase />
      <ContactInviteSection />
    </>
  );
}
