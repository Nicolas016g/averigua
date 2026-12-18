import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface ComingSoonPageProps {
  eyebrow: string;
  title: string;
  description: string;
  stageLabel: string;
}

export function PageHeaderShell({
  eyebrow,
  title,
  description,
  stageLabel,
}: ComingSoonPageProps) {
  return (
    <section className="relative bg-[#321910] text-white pt-40 pb-28 px-6 sm:px-8 min-h-[76vh] flex items-center">
      <div className="mx-auto max-w-[960px] space-y-6">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#60A172]" />
          {eyebrow}
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[0.98] tracking-[-0.02em]">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[#D6C6BC] max-w-2xl leading-relaxed">
          {description}
        </p>
        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#60A172] hover:bg-[#7CC290] text-[#21100A] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para a Home</span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-mono text-[11px] text-white/75">
            {stageLabel}
            <ArrowUpRight className="w-3.5 h-3.5 text-[#60A172]" />
          </span>
        </div>
      </div>
    </section>
  );
}
