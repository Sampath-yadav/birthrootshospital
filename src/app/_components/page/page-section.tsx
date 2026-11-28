import { type ReactNode } from "react";

import { SectionDecor, type DecorVariant } from "~/app/_components/page/section-decor";
import { Reveal } from "~/app/_components/ui/reveal";
import { cn } from "~/lib/utils";

/**
 * Premium motherhood-inspired section backgrounds. Soft top-to-bottom gradients
 * so adjacent sections blend; `white` stays a clean content surface. These only
 * reach inner pages — the homepage builds its own sections and never uses this.
 */
const TONES = {
  white: "bg-white",
  warm: "bg-surface-warm",
  tint: "bg-brand-tint-2",
  transparent: "bg-transparent",
  blush: "bg-[linear-gradient(180deg,#FFF9FC_0%,#FCEAF2_100%)]",
  lavender: "bg-[linear-gradient(180deg,#FBF9FF_0%,#F0EAFE_100%)]",
  sky: "bg-[linear-gradient(180deg,#F8FCFE_0%,#E9F4F8_100%)]",
  sage: "bg-[linear-gradient(180deg,#F8FCF8_0%,#EAF4ED_100%)]",
  cream: "bg-[linear-gradient(180deg,#FFFDF8_0%,#FDF3DC_100%)]",
  ivory: "bg-[linear-gradient(180deg,#FFFCFA_0%,#FFF9F6_100%)]",
} as const;

/** One section of an inner page: background tone, heading, and the shared container. */
export function PageSection({
  id,
  title,
  subtitle,
  tone = "white",
  decor = "none",
  className,
  children,
}: {
  id: string;
  title?: string;
  subtitle?: string;
  tone?: keyof typeof TONES;
  decor?: DecorVariant;
  className?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      aria-label={title ? undefined : id}
      className={cn(TONES[tone], "section-y relative isolate overflow-hidden", className)}
    >
      <SectionDecor variant={decor} />
      <div className="site-container relative">
        <div className="section-inner">
          {title && (
            <Reveal>
              <h2 id={headingId} className="section-title">
                {title}
              </h2>
              {subtitle && <p className="section-support mt-3">{subtitle}</p>}
            </Reveal>
          )}
          <div className={title ? "mt-8 sm:mt-10" : undefined}>{children}</div>
        </div>
      </div>
    </section>
  );
}
