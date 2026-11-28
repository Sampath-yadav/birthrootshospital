import { Baby, Clock, Microscope, Scan } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "~/app/_components/ui/reveal";
import { type Post, POSTS } from "~/config/posts";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Fertility: Microscope,
  "Fetal Medicine": Scan,
  "Newborn Care": Baby,
};

function ArticleImage({ post, sizes, className }: { post: Post; sizes: string; className?: string }) {
  return post.cover ? (
    <Image
      src={post.cover}
      alt=""
      fill
      sizes={sizes}
      className={className ?? "object-cover"}
    />
  ) : (
    <Image
      src={post.illustration}
      alt=""
      width={224}
      height={224}
      sizes="120px"
      className="absolute top-1/2 left-1/2 size-28 -translate-x-1/2 -translate-y-1/2 object-contain"
    />
  );
}

function CategoryBadge({ category }: { category: string }) {
  const Icon = CATEGORY_ICONS[category];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE8F0] px-3.5 py-1.5 text-[0.75rem] font-bold text-[#F43F83]">
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {category}
    </span>
  );
}

function FeaturedArticle({ post }: { post: Post }) {
  return (
    <Reveal delay={90} className="lg:col-span-3">
      <article className="group relative">
        <Link href={`/blogs/${post.slug}`} className="flex flex-col gap-0">
          {/* Blob image */}
          <div className="relative mx-auto w-full max-w-[580px] lg:mx-0">
            <div
              className="relative aspect-[4/3] overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
              style={{
                borderRadius: "60% 40% 50% 50% / 50% 60% 40% 50%",
              }}
            >
              <div className="from-[#FCE8F0] to-[#F9D5E3] absolute inset-0 bg-gradient-to-br" />
              <ArticleImage
                post={post}
                sizes="(max-width: 768px) 92vw, 580px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-5 left-5 z-10">
                <CategoryBadge category={post.category} />
              </div>
            </div>

            {/* Thin pink ring outline around the blob */}
            <svg
              aria-hidden
              viewBox="0 0 500 400"
              className="pointer-events-none absolute -inset-3 size-[calc(100%+24px)]"
            >
              <ellipse
                cx="250"
                cy="200"
                rx="240"
                ry="190"
                fill="none"
                stroke="#F9D5E3"
                strokeWidth="1.5"
                className="opacity-60"
              />
            </svg>
          </div>

          {/* Content area */}
          <div className="relative mt-[-32px] ml-4 rounded-b-[28px] bg-gradient-to-t from-[#FCE8F0]/80 to-transparent px-5 pt-10 pb-6 sm:ml-8 sm:px-8 lg:ml-0 lg:max-w-[520px]">
            {/* Decorative quote marks */}
            <span
              aria-hidden
              className="absolute -top-2 right-6 text-[3rem] leading-none font-bold text-[#F43F83]/20 select-none sm:right-10 sm:text-[4rem]"
            >
              &ldquo;&rdquo;
            </span>

            <h3 className="font-display text-[#35172B] group-hover:text-[#F43F83] text-[clamp(1.4rem,2.8vw,2rem)] leading-tight font-extrabold transition-colors duration-300">
              {post.title}
            </h3>
            <p className="mt-2.5 text-[#77717A] text-[0.95rem] leading-relaxed">
              {post.summary}
            </p>
            <div className="mt-5 flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[#77717A] text-[0.85rem]">
                <Clock className="size-4" aria-hidden />
                {post.readMinutes} min read
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F43F83] px-5 py-2.5 text-[0.85rem] font-bold text-white shadow-[0_8px_24px_-8px_rgba(244,63,131,0.5)] transition-shadow duration-300 group-hover:shadow-[0_12px_32px_-6px_rgba(244,63,131,0.6)]">
                Read more
                <span aria-hidden>&rarr;</span>
              </span>
            </div>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}

function SideArticle({ post, delay }: { post: Post; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="group">
        <Link
          href={`/blogs/${post.slug}`}
          className="flex flex-col gap-4 rounded-[24px] bg-white/60 p-3.5 transition-all duration-300 hover:bg-white hover:shadow-[0_8px_32px_-12px_rgba(244,63,131,0.15)] sm:flex-row sm:items-center sm:gap-5"
        >
          {/* Organic blob image */}
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-square sm:w-[180px]" style={{ borderRadius: "50% 40% 55% 45% / 45% 55% 40% 50%" }}>
            <div className="from-[#FCE8F0] to-[#F9D5E3] absolute inset-0 bg-gradient-to-br" />
            <ArticleImage
              post={post}
              sizes="(max-width: 640px) 92vw, 180px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Text content */}
          <div className="min-w-0 flex-1 py-1">
            <CategoryBadge category={post.category} />
            <h3 className="font-display text-[#35172B] group-hover:text-[#F43F83] mt-2.5 text-[1.15rem] leading-snug font-extrabold transition-colors duration-300 sm:text-[1.25rem]">
              {post.title}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-[0.88rem] leading-relaxed text-[#77717A]">
              {post.summary}
            </p>
            <div className="mt-3.5 flex items-center justify-between text-[0.82rem]">
              <span className="flex items-center gap-1.5 text-[#77717A]">
                <Clock className="size-3.5" aria-hidden />
                {post.readMinutes} min read
              </span>
              <span className="font-bold text-[#F43F83] transition-colors group-hover:text-[#C8195C]">
                Read more <span aria-hidden>&rarr;</span>
              </span>
            </div>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}

export function HealthTips() {
  const featured = POSTS[0];
  const side = POSTS.slice(1, 3);

  if (!featured) return null;

  return (
    <section
      id="blog"
      aria-labelledby="blog-title"
      className="relative isolate overflow-hidden bg-[#FFF4FA] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/Theams/birthroots-blog-section-theme.png')] bg-cover bg-center bg-no-repeat [filter:saturate(1.6)_contrast(1.12)]"
      />

      {/* ---- Content ---- */}
      <div className="site-container relative z-10">
        <div className="section-inner">
          {/* Header */}
          <Reveal className="text-center">
            <p className="flex items-center justify-center gap-3 text-[0.8rem] font-bold tracking-[0.18em] uppercase text-[#F43F83]">
              <span aria-hidden className="h-px w-8 bg-[#F43F83]/40" />
              The Birthroots Edit
              <span aria-hidden className="h-px w-8 bg-[#F43F83]/40" />
            </p>
            <h2
              id="blog-title"
              className="font-display mt-3 text-[clamp(1.6rem,3.6vw,2.6rem)] leading-tight font-extrabold text-[#35172B]"
            >
              Health tips from our doctors
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[1rem] text-[#77717A]">
              Plain answers to questions families ask us most.
            </p>
          </Reveal>

          {/* Articles grid */}
          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-5 lg:items-start lg:gap-10">
            {/* Featured (left) */}
            <FeaturedArticle post={featured} />

            {/* Side articles (right) */}
            <div className="flex flex-col gap-6 lg:col-span-2">
              {side.map((post, i) => (
                <SideArticle key={post.slug} post={post} delay={180 + i * 100} />
              ))}
            </div>
          </div>

          {/* See all */}
          <Reveal delay={280} className="mt-10 text-center sm:mt-12">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-[0.95rem] font-bold text-[#F43F83] underline decoration-[#F43F83]/30 underline-offset-4 transition-colors hover:text-[#C8195C] hover:decoration-current"
            >
              See all articles
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
