import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contato",
  description:
    "Entre em contato diretamente com a equipe técnica da Averigua Consultoria Ambiental. Sede em São Carlos – SP com atuação em todo o Brasil.",
};

export default function ContatoPage() {
  return (
    <>
      <section className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-20 px-6 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(96,161,114,0.22)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-[1240px] space-y-5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#60A172]" />
            Atendimento Corporativo Direto
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-light leading-[0.98] tracking-[-0.025em] max-w-3xl">
            Vamos estruturar o próximo estudo da sua empresa.
          </h1>
          <p className="text-base text-[#D6C6BC] max-w-2xl leading-relaxed">
            Atendimento direto com nossa coordenação técnica para empresas de
            mineração, infraestrutura, indústria, metalurgia e energia em todo o
            território nacional.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF7F2] text-[#2E221D] py-16 sm:py-24 px-6 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Direct Official Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#321910] text-white p-7 sm:p-8 space-y-6">
              <div className="space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CC290]">
                  Canais Oficiais
                </span>
                <h2 className="font-serif text-3xl">Fale direto conosco</h2>
              </div>

              <div className="space-y-4">
                <a
                  href={AVERIGUA.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 p-4 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#60A172] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C6BC]">
                      Telefone & WhatsApp
                    </span>
                    <span className="text-base font-medium text-white">
                      {AVERIGUA.contact.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${AVERIGUA.contact.email}`}
                  className="flex items-start gap-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 p-4 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#60A172] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C6BC]">
                      E-mail Técnico & Comercial
                    </span>
                    <span className="text-base font-medium text-white">
                      {AVERIGUA.contact.email}
                    </span>
                  </div>
                </a>

                <a
                  href={AVERIGUA.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 p-4 transition-colors"
                >
                  <Instagram className="w-5 h-5 text-[#60A172] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C6BC]">
                      Instagram Oficial
                    </span>
                    <span className="text-base font-medium text-white">
                      {AVERIGUA.contact.instagramHandle}
                    </span>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3 text-xs sm:text-sm text-[#D6C6BC]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7CC290] shrink-0" />
                  <span>
                    Sede em <strong className="text-white">{AVERIGUA.headquarters}</strong> ·{" "}
                    {AVERIGUA.coverage}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#7CC290] shrink-0" />
                  <span>Segunda a sexta, 08h às 18h (horário de Brasília)</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Briefing Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
