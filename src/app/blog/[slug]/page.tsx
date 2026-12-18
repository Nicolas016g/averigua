import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
} from "lucide-react";
import { BLOG_ARTICLES, getBlogBySlug } from "@/data/blog";
import { ContactInviteSection } from "@/components/home/ContactInviteSection";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return { title: "Artigo não encontrado" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (!article) {
    notFound();
  }

  const otherArticle = BLOG_ARTICLES.find((a) => a.slug !== article.slug);

  return (
    <>
      {/* EDITORIAL HEADER */}
      <article>
        <header className="relative bg-[#321910] text-white pt-36 sm:pt-44 pb-16 sm:pb-24 px-6 sm:px-8">
          <div className="mx-auto max-w-[960px] space-y-7">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D6C6BC] hover:text-[#7CC290] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para o Blog</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#60A172] text-[#21100A] font-mono text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1">
                {article.category}
              </span>
              <span className="font-mono text-xs text-[#D6C6BC]">
                {article.publishedAt}
              </span>
              <span className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#7CC290]">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime}
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.85rem] font-light leading-[1.03] tracking-[-0.02em]">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-[#D6C6BC] leading-relaxed">
              {article.subtitle}
            </p>

            {/* Author Strip */}
            <div className="flex items-center gap-4 pt-2 border-t border-white/12">
              <div className="w-11 h-11 rounded-full bg-[#60A172]/18 border border-[#60A172]/45 text-[#7CC290] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Por {article.author}
                </p>
                <p className="text-xs text-[#D6C6BC]">{article.authorRole}</p>
              </div>
            </div>

            {/* Cover Figure */}
            <figure className="pt-3 space-y-3">
              <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 960px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-[#D6C6BC]/80 italic text-center px-4">
                {article.coverCaption}
              </figcaption>
            </figure>
          </div>
        </header>

        {/* LONG-FORM READING BODY */}
        <div className="bg-[#FAF7F2] text-[#2E221D] py-16 sm:py-24 px-6 sm:px-8">
          <div className="mx-auto max-w-[820px] space-y-12">
            {/* Executive Key Takeaways */}
            <div className="rounded-3xl bg-[#F2ECE4] border border-[#E2D7CC] p-7 sm:p-8 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#763C24]">
                Pontos-Chave do Artigo
              </span>
              <ul className="space-y-3">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#3D1F14] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#447E55] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-12">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-5">
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#3D1F14] leading-tight">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base sm:text-[17px] leading-[1.8] text-[#3C2F2A]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {sec.callout && (
                    <blockquote className="my-8 rounded-2xl border-l-4 border-[#60A172] bg-[#321910] text-white px-7 py-6 font-serif italic text-2xl sm:text-[26px] leading-snug">
                      “{sec.callout}”
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Tags */}
            <div className="pt-8 border-t border-[#E2D7CC] flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white border border-[#E2D7CC] px-3.5 py-1.5 font-mono text-[11px] text-[#763C24]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Read Other Article Card */}
            {otherArticle && (
              <Link
                href={`/blog/${otherArticle.slug}`}
                className="group block rounded-3xl bg-white border border-[#E2D7CC] hover:border-[#763C24] p-7 sm:p-8 transition-all hover:shadow-[0_18px_40px_rgba(118,60,36,0.1)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#763C24]">
                  Continue Lendo · {otherArticle.category}
                </span>
                <div className="flex items-center justify-between gap-5 mt-2">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#3D1F14] group-hover:text-[#447E55] transition-colors leading-snug">
                    {otherArticle.title}
                  </h3>
                  <ArrowRight className="w-6 h-6 text-[#763C24] shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )}
          </div>
        </div>
      </article>

      <ContactInviteSection />
    </>
  );
}
