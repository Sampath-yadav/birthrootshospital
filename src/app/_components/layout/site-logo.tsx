import Image from "next/image";
import Link from "next/link";

import { BRAND } from "~/config/brand";
import { cn } from "~/lib/utils";

/** Sizes via className (set a height; width is derived from the logo's own aspect ratio). */
export function SiteLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("relative block h-12 w-auto shrink-0", className)}>
      <Image
        src={BRAND.logo.src}
        alt={BRAND.logo.alt}
        width={BRAND.logo.width}
        height={BRAND.logo.height}
        priority
        sizes="200px"
        className="h-full w-auto object-contain object-left"
      />
    </Link>
  );
}
