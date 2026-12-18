"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";

const SECTORS = [
  "Mineração",
  "Metrô, Trem ou Rodovias",
  "Indústria / Metalurgia",
  "Energia",
  "Área Natural / Turística / Urbana",
  "Outro Setor Corporativo",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sector, setSector] = useState(SECTORS[0]);
  const [service, setService] = useState(AVERIGUA.serviceAreas[0].title);
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsappHref = () => {
    const text = [
      "Olá, equipe Averigua! Vim pelo site e gostaria de uma conversa técnica:",
      name ? `• Nome: ${name}` : "",
      company ? `• Empresa: ${company}` : "",
      `• Setor: ${sector}`,
      `• Área de interesse: ${service}`,
      location ? `• Localidade/UF: ${location}` : "",
      message ? `• Detalhes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${AVERIGUA.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-[#321910] text-white p-8 sm:p-10 space-y-6 border border-[#5A301F]">
        <div className="w-12 h-12 rounded-2xl bg-[#60A172] text-[#21100A] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-3xl sm:text-4xl">
            Briefing técnico registrado com sucesso.
          </h3>
          <p className="text-sm sm:text-base text-[#D6C6BC] leading-relaxed">
            Obrigado, <strong className="text-white">{name || "cliente"}</strong>.
            Para agilizar o atendimento direto com nossa liderança técnica, você
            também pode encaminhar este resumo imediatamente pelo WhatsApp ou
            e-mail oficial.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={buildWhatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] font-semibold text-xs uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enviar resumo no WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors cursor-pointer"
          >
            <span>Enviar nova solicitação</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-[#E2D7CC] p-7 sm:p-10 shadow-[0_20px_60px_rgba(118,60,36,0.08)] space-y-6"
    >
      <div className="space-y-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#763C24]">
          Briefing Técnico Direto
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#3D1F14]">
          Conte sobre o seu empreendimento
        </h2>
      </div>

      {/* Sector Chips */}
      <div className="space-y-2.5">
        <label className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#615149]">
          Setor de atuação da empresa
        </label>
        <div className="flex flex-wrap gap-2">
          {SECTORS.map((item) => {
            const active = sector === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setSector(item)}
                className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#763C24] text-white"
                    : "bg-[#FAF7F2] text-[#2E221D] border border-[#E2D7CC] hover:border-[#763C24]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#3D1F14]"
          >
            Nome completo *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-[#3D1F14]"
          >
            Empresa / Organização *
          </label>
          <input
            id="contact-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Nome da empresa"
            className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-[#3D1F14]"
          >
            E-mail corporativo *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome@empresa.com.br"
            className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-[#3D1F14]"
          >
            Telefone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(00) 00000-0000"
            className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold text-[#3D1F14]"
          >
            Área de atuação principal
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors"
          >
            {AVERIGUA.serviceAreas.map((s) => (
              <option key={s.code} value={s.title}>
                {s.code} | {s.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-location"
            className="block text-xs font-semibold text-[#3D1F14]"
          >
            Município / Estado do projeto
          </label>
          <input
            id="contact-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Ex.: Belo Horizonte – MG"
            className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#3D1F14]"
        >
          Detalhes técnicos, prazo ou exigência ambiental
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Descreva o empreendimento, etapa atual (viabilidade, LP/LI/LO, sondagens, IFC) e prazo..."
          className="w-full rounded-xl border border-[#E2D7CC] bg-[#FAF7F2]/70 px-4 py-3 text-sm text-[#2E221D] focus:border-[#763C24] focus:bg-white focus:outline-none transition-colors resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#763C24] hover:bg-[#5C2E1B] text-white font-semibold text-xs uppercase tracking-[0.13em] px-7 py-4 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#B9DFC4] shrink-0" />
          <span>Enviar solicitação</span>
        </button>

        <a
          href={buildWhatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#60A172]/45 hover:border-[#447E55] hover:bg-[#EAF4EC] text-[#3D1F14] font-semibold text-xs uppercase tracking-[0.13em] px-6 py-4 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#447E55] shrink-0" />
          <span>Direto pelo WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
