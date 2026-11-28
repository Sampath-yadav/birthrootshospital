import Image from "next/image";
import { type ReactNode } from "react";

import { Breadcrumbs, type Crumb } from "~/app/_components/page/breadcrumbs";
import { ILLUSTRATIONS, type IllustrationName } from "~/config/illustrations";
import { cn } from "~/lib/utils";

/**
 * Photo mask: opaque across the full right portion, fades to transparent only
 * on the left edge where it meets the text, so the building fills the entire
 * header height with no gaps top or bottom.
 */
const FADE_GRADIENT =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 22%, #000 36%, #000 100%)";
const FADE = {
  maskImage: FADE_GRADIENT,
  WebkitMaskImage: FADE_GRADIENT,
} as const;

/**
 * The band at the top of every inner page: trail, the page's only H1, one intro
 * line, optional buttons and chips, and — on wide screens — either a small
 * illustration or a photo that fills the full header height on the right.
 */
export function PageHeader({
  breadcrumbs,
  title,
  intro,
  art,
  customArt,
  photo,
  actions,
  chips,
  bgClassName,
  hideGlow,
}: {
  breadcrumbs: Crumb[];
  title: string;
  intro: string;
  art?: IllustrationName;
  /** A custom right-side visual (e.g. an animated SVG). Replaces the emblem. */
  customArt?: ReactNode;
  /** A real hospital photo. Takes the place of `art` when given. */
  photo?: { src: string; alt: string };
  actions?: ReactNode;
  chips?: string[];
  /** Overrides the default pink header background (e.g. a bespoke gradient). */
  bgClassName?: string;
  /** Hide the default pink top-left glow (for a cooler, bespoke palette). */
  hideGlow?: boolean;
}) {
  const showArt = (Boolean(art) || Boolean(customArt)) && !photo;
  return (
    <header
      className={cn(
        "relative overflow-hidden border-b border-brand-soft pt-[calc(var(--header-h)+clamp(24px,4vw,56px))] pb-[clamp(32px,5vw,64px)]",
        bgClassName ?? "bg-brand-tint-2",
      )}
    >
      {/* Soft glow, top-left */}
      {!hideGlow && (
        <span
          aria-hidden
          className="bg-brand-tint-1 pointer-events-none absolute -top-28 -left-24 size-[520px] rounded-full blur-3xl opacity-60"
        />
      )}

      {/* ── Full-height photo: absolutely fills the right half of the header ── */}
      {photo && (
        <div
          style={FADE}
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(52vw,620px)] md:block"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(max-width: 768px) 0vw, 620px"
            className="object-cover object-center"
          />
          {/* Barely-there brand tint to marry photo to the pink background */}
          <span
            aria-hidden
            className="from-brand-tint-1/20 absolute inset-0 bg-gradient-to-l to-transparent"
          />
        </div>
      )}

      <div className="site-container relative">
        <div
          className={
            showArt
              ? "section-inner flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10"
              : "section-inner flex flex-col gap-6"
          }
        >
          {/* Mobile-only photo: shown below the text on small screens */}
          {photo && (
            <div className="relative h-[220px] w-full overflow-hidden rounded-2xl sm:h-[260px] md:hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          )}

          {/* Text column — capped so it never overlaps the photo or art */}
          <div
            className={
              photo
                ? "md:max-w-[52%]"
                : customArt
                  ? "min-w-0 md:max-w-[48%]"
                  : showArt
                    ? "min-w-0 md:max-w-[56%]"
                    : "min-w-0"
            }
          >
            {/* Below 900 px the art sits above the text instead of beside it */}
            {showArt && customArt ? (
              <div className="mb-5 w-full md:hidden">{customArt}</div>
            ) : (
              showArt &&
              art && (
                <Image
                  src={ILLUSTRATIONS[art]}
                  alt=""
                  width={224}
                  height={224}
                  sizes="72px"
                  className="mb-4 size-[72px] object-contain md:hidden"
                />
              )
            )}

            <Breadcrumbs items={breadcrumbs} />

            <h1 className="font-display text-ink mt-3 max-w-[18ch] text-[clamp(2rem,5vw,3.4rem)] leading-[1.08] font-extrabold tracking-[-0.02em] text-balance">
              {title}
            </h1>

            <p className="text-ink/85 mt-4 max-w-[46ch] text-[1.15rem] leading-relaxed">
              {intro}
            </p>

            {actions && (
              <div className="mt-7 flex flex-wrap gap-3">{actions}</div>
            )}

            {chips && chips.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <li
                    key={chip}
                    className="border-line text-ink rounded-full border bg-white px-3 py-1.5 text-[0.8rem] font-bold"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {showArt && customArt && (
            <div className="hidden w-[min(50%,600px)] shrink-0 md:block">
              {customArt}
            </div>
          )}

          {showArt && !customArt && art && (
            <div className="relative hidden shrink-0 place-items-center md:grid">
              {/* Decorative pink rings behind the emblem */}
              <span
                aria-hidden
                className="border-brand-soft/60 absolute size-[clamp(260px,28vw,360px)] rounded-full border-2"
              />
              <span
                aria-hidden
                className="bg-brand-tint-1 absolute size-[clamp(300px,32vw,420px)] rounded-full blur-2xl opacity-70"
              />
              <div className="shadow-soft-pink relative grid size-[clamp(220px,25vw,300px)] place-items-center rounded-full bg-white">
                <Image
                  src={ILLUSTRATIONS[art]}
                  alt=""
                  width={224}
                  height={224}
                  sizes="220px"
                  className="size-[clamp(150px,17vw,200px)] object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
