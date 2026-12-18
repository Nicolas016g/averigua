"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { AVERIGUA } from "@/data/averigua";
import { Magnetic } from "@/components/ui/MagneticButton";

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY > 70 && currentY > lastY + 4) {
        setHidden(true);
      } else if (currentY < lastY - 6 || currentY <= 60) {
        setHidden(false);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden && !mobileOpen
            ? "-translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div
          className={`mx-auto max-w-[1240px] rounded-full border transition-all duration-500 ${
            scrolled
              ? "bg-[#FAF7F2]/95 border-[#763C24]/18 shadow-[0_18px_48px_rgba(33,16,10,0.22)] backdrop-blur-xl"
              : "bg-[#FAF7F2]/92 border-[#763C24]/15 shadow-[0_12px_36px_rgba(33,16,10,0.24)] backdrop-blur-md"
          }`}
        >
          <div className="flex items-center justify-between gap-3 pl-4 pr-2 py-2 sm:pl-7 sm:pr-2.5 sm:py-2.5">
            {/* Official Averigua Full-Color Horizontal Logo (#763C24 + #60A172) */}
            <Link
              href="/"
              className="relative flex items-center shrink-0 group focus:outline-none"
              aria-label="Averigua — Geologia e Soluções Ambientais"
              onClick={() => setMobileOpen(false)}
            >
              <Image
                src="/images/logos/logo-horizontal-color.png"
                alt="Averigua — Geologia e Soluções Ambientais"
                width={176}
                height={56}
                priority
                className="h-8 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              aria-label="Navegação principal"
              className="hidden lg:flex items-center gap-1 xl:gap-2"
            >
              {AVERIGUA.navLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group relative px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 rounded-full whitespace-nowrap ${
                      isActive
                        ? "text-[#763C24]"
                        : "text-[#2E221D]/80 hover:text-[#763C24]"
                    }`}
                  >
                    <span className="relative">
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#60A172] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Averigua Brand Pill CTA + Mobile Hamburger */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden md:block">
                <Magnetic strength={0.14}>
                  <Link
                    href="/contato"
                    data-cursor="CONVERSAR"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#763C24] hover:bg-[#447E55] text-white font-semibold text-[12px] uppercase tracking-[0.12em] px-6 py-3 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_8px_28px_rgba(96,161,114,0.35)] group"
                  >
                    <span>Fale Conosco</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#B9DFC4] group-hover:text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-[#763C24]/10 hover:bg-[#763C24]/18 text-[#763C24] transition-colors"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#21100A]/96 backdrop-blur-2xl"
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative h-full flex flex-col justify-between px-7 pt-28 pb-10 text-white">
          <nav className="flex flex-col gap-3">
            {AVERIGUA.navLinks.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-baseline gap-4 py-2 border-b border-white/10 transition-colors ${
                    isActive ? "text-[#7CC290]" : "text-white/90 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-xs text-white/40">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-4xl font-light tracking-tight">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-5">
            <Link
              href="/contato"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] font-semibold text-xs uppercase tracking-[0.14em] py-4 transition-colors"
            >
              <span>Solicitar Proposta Técnica</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <div className="flex flex-col gap-1 text-xs text-[#D6C6BC]/70 font-mono">
              <span>{AVERIGUA.contact.phoneDisplay}</span>
              <span>{AVERIGUA.contact.email}</span>
              <span>
                {AVERIGUA.headquarters} · {AVERIGUA.coverage}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Voltar ao topo"
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#321910]/92 hover:bg-[#60A172] text-[#7CC290] hover:text-[#21100A] border border-[#60A172]/45 shadow-[0_10px_30px_rgba(33,16,10,0.32)] backdrop-blur-md transition-all duration-500 cursor-pointer ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-6 opacity-0 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
