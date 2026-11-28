import { CalendarCheck, Phone } from "lucide-react";
import Link from "next/link";

import { BRAND } from "~/config/brand";
import { BOOK_HREF } from "~/config/navigation";

/** Fixed bottom bar, mobile/tablet only. The spacer keeps it from covering page content. */
export function MobileBottomBar() {
  return (
    <>
      <div
        aria-hidden
        className="h-[calc(4.75rem+env(safe-area-inset-bottom))] min-[1360px]:hidden"
      />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#FCE8F2] bg-[#FFF9FC] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] min-[1360px]:hidden">
        <div className="mx-auto flex max-w-xl items-stretch gap-2.5">
          {/* Call — compact, content-width */}
          <a
            href={`tel:${BRAND.helpline.tel}`}
            className="flex h-[56px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#343034] px-5 text-[0.95rem] font-bold text-white transition-colors active:bg-[#514B4C]"
          >
            <Phone className="size-[18px]" aria-hidden />
            Call
          </a>

          {/* Book Appointment — takes the remaining width */}
          <Link
            href={BOOK_HREF}
            className="flex h-[56px] min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#EF4B9A] px-4 text-[0.95rem] font-bold text-white shadow-[0_6px_18px_-6px_rgba(217,45,120,0.5)] transition-colors active:bg-[#D92D78]"
          >
            <CalendarCheck className="size-[18px] shrink-0" aria-hidden />
            <span className="truncate">Book Appointment</span>
          </Link>
        </div>
      </div>
    </>
  );
}
