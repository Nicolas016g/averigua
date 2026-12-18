import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, User } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/blog";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export const metadata = {
  title: "Blog",
  description:
    "Conteúdo técnico da Averigua sobre geologia do Brasil, clima, drenagem, riscos geológicos e sustentabilidade: leia Montanhas no Brasil e El Niño.",
};

export default function BlogPage() {
  return (
    <>
      {/* BLOG HEADER */}
      <section className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-20 px-6 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(96,161,114,0.2)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-[1240px] space-y-5">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#7CC290]">
            <BookOpen className="w-3.5 h-3.5" />
            Blog Técnico Averigua · Geociências & Meio Ambiente
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-light leading-[0.98] tracking-[-0.025em] max-w-4xl">
            Conhecimento geológico para ler o território com profundidade.
          </h1>
          <p className="text-base text-[#D6C6BC] max-w-2xl leading-relaxed">
            Artigos técnicos escritos para gestores, engenheiros e interessados
            em entender como rochas, relevo, clima e água moldam o meio ambiente
            e a segurança dos empreendimentos no Brasil.
          </p>
        </div>
      </section>

      {/* ARTICLES EDITORIAL LAYOUT (2 INAUGURAL ARTICLES: MONTANHAS NO BRASIL & EL NIÑO) */}
      <section className="bg-[#FAF7F2] text-[#2E221D] py-20 sm:py-28 px-6 sm:px-8">
        <div className="mx-auto max-w-[1240px] space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {BLOG_ARTICLES.map((article, idx) => (
              <article
                key={article.slug}
                data-cursor="LER ARTIGO"
                className="group rounded-3xl overflow-hidden bg-white border border-[#E2D7CC] hover:border-[#763C24]/75 shadow-[0_14px_40px_rgba(50,25,16,0.06)] hover:shadow-[0_26px_60px_rgba(118,60,36,0.12)] averigua-card flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="block relative aspect-[16/10] w-full overflow-hidden"
                  >
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#21100A]/75 via-transparent to-transparent" />
                    <div className="absolute top-5 left-5 flex items-center gap-2">
                      <span className="rounded-full bg-[#60A172] text-[#21100A] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-3.5 py-1">
                        {article.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-7 sm:p-9 space-y-4">
                    <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[#763C24]">
                      <span>{article.publishedAt}</span>
                      <span className="text-[#E2D7CC]">•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#60A172]" />
                        {article.readingTime}
                      </span>
                    </div>

                    <Link href={`/blog/${article.slug}`} className="block">
                      <h2 className="font-serif text-3xl sm:text-[2.1rem] leading-[1.12] text-[#3D1F14] group-hover:text-[#447E55] transition-colors">
                        {article.title}
                      </h2>
                    </Link>

                    <p className="text-sm sm:text-[15px] text-[#615149] leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F2ECE4] px-3 py-1 font-mono text-[10px] text-[#763C24]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-9 pb-7 pt-4 border-t border-[#F2ECE4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs text-[#615149]">
                    <span className="w-8 h-8 rounded-full bg-[#763C24] text-white flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="block font-semibold text-[#3D1F14]">
                        {article.author}
                      </span>
                      <span className="block text-[11px]">
                        Geóloga · Averigua
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#763C24] group-hover:bg-[#60A172] text-white group-hover:text-[#21100A] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-2.5 transition-colors self-start sm:self-auto"
                  >
                    <span>Ler artigo</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactInviteSection />
    </>
  );
}
