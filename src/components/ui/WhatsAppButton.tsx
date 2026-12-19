"use client";

import { AVERIGUA } from "@/data/averigua";

export function WhatsAppButton() {
  return (
    <a
      href={AVERIGUA.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp com a Averigua"
      data-cursor="WHATSAPP"
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center"
    >
      {/* Desktop slide-out label on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:inline-flex items-center mr-3 rounded-full bg-[#21100A]/92 border border-white/15 px-4 py-2 text-xs font-medium tracking-wide text-white shadow-[0_12px_30px_rgba(33,16,10,0.35)] backdrop-blur-md opacity-0 translate-x-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap"
      >
        Fale pelo WhatsApp
      </span>

      {/* Circular tactile WhatsApp button with subtle ambient ring */}
      <span className="relative inline-flex items-center justify-center w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white shadow-[0_12px_32px_rgba(37,211,102,0.38)] ring-4 ring-[#25D366]/20 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:shadow-[0_16px_38px_rgba(37,211,102,0.5)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6 sm:w-7 sm:h-7"
        >
          <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.29.6 4.524 1.737 6.494L3 29l6.678-1.752A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3Zm0 23.62c-2.01 0-3.982-.54-5.704-1.563l-.409-.243-3.963 1.04 1.058-3.864-.266-.424a10.56 10.56 0 0 1-1.622-5.566c0-5.854 4.763-10.618 10.618-10.618 2.836 0 5.502 1.105 7.507 3.11a10.553 10.553 0 0 1 3.11 7.508c0 5.855-4.764 10.62-10.62 10.62h.291Zm5.825-7.953c-.319-.16-1.889-.932-2.182-1.038-.293-.107-.506-.16-.719.16-.213.319-.825 1.038-1.011 1.251-.186.213-.373.24-.692.08-.319-.16-1.348-.497-2.567-1.584-.949-.846-1.59-1.891-1.776-2.21-.186-.32-.02-.493.14-.652.144-.143.319-.373.479-.559.16-.186.213-.319.319-.532.107-.213.054-.399-.026-.559-.08-.16-.719-1.73-.985-2.37-.26-.622-.523-.538-.719-.548-.186-.009-.399-.011-.612-.011-.213 0-.559.08-.852.399-.293.319-1.118 1.091-1.118 2.662 0 1.57 1.145 3.088 1.304 3.301.16.213 2.253 3.44 5.458 4.824.762.329 1.357.526 1.821.673.765.243 1.462.209 2.012.127.614-.092 1.889-.772 2.155-1.518.266-.745.266-1.384.186-1.517-.08-.133-.293-.213-.612-.373Z" />
        </svg>
      </span>
    </a>
  );
}
