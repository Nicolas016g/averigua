import { CasesBrazilMap } from "@/components/cases/CasesBrazilMap";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export const metadata = {
  title: "Cases",
  description:
    "Explore no mapa interativo do Brasil os estudos geológicos, licenciamentos, sondagens, hidrogeologia e projetos ESIA/IFC realizados pela Averigua.",
};

export default function CasesPage() {
  return (
    <>
      <CasesBrazilMap />
      <ContactInviteSection />
    </>
  );
}
