import type { Metadata } from "next";
import {
  Caveat,
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { BackToTopButton, Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor, ScrollProgressBar } from "@/components/ui/CustomCursor";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Averigua | Geologia e Soluções Ambientais",
    template: "%s | Averigua Geologia e Soluções Ambientais",
  },
  description:
    "Consultoria técnica em geologia, solo, sondagens, licenciamento ambiental (EIA/RIMA, PBA), hidrogeologia, áreas contaminadas e ESIA (Padrões IFC) para empresas em todo o Brasil.",
  keywords: [
    "consultoria ambiental",
    "geologia aplicada",
    "EIA RIMA",
    "PBA",
    "estabilidade de encostas",
    "sondagem SPT",
    "gerenciamento de áreas contaminadas",
    "ESIA IFC",
    "Averigua",
    "São Carlos SP",
  ],
  openGraph: {
    title: "Averigua | Geologia e Soluções Ambientais",
    description:
      "Rigor geológico e soluções ambientais para grandes empreendimentos em mineração, infraestrutura, indústria e energia em todo o Brasil.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable} ${caveat.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2E221D] font-sans antialiased">
        <SmoothScrollProvider>
          <ScrollProgressBar />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTopButton />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
