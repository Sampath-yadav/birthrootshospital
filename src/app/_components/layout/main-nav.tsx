"use client";

import {
  Heart,
  Home,
  Info,
  MapPin,
  Stethoscope,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "~/components/ui/navigation-menu";
import { isActive, NAV_ITEMS } from "~/config/navigation";
import { cn } from "~/lib/utils";
import { NavDropdown } from "./nav-dropdown";

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  "About Us": Info,
  "Our Services": Stethoscope,
  "Fertility & IVF": Heart,
  "Our Specialists": Users,
  "Reach Us": MapPin,
};

function navItemClass(_solid?: boolean) {
  // Dark, bold labels in both navbar states (Fernandez-style readability over a
  // light hero). The _solid arg is kept so callers don't need to change.
  return cn(
    "relative inline-flex h-[var(--header-main)] items-center gap-1.5 px-3 text-[14.5px] font-semibold whitespace-nowrap transition-colors duration-200",
    "after:absolute after:inset-x-3 after:bottom-2 after:h-[2.5px] after:rounded-full after:origin-left after:scale-x-0 after:transition-transform after:duration-200",
    "text-[#4A1535] hover:text-brand-deep data-[state=open]:text-brand-deep after:bg-brand-deep data-[active=true]:after:scale-x-100",
  );
}

export { navItemClass };

export function MainNav({ solid = true }: { solid?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState("");

  return (
    <>
      {open && (
        <div
          aria-hidden
          onClick={() => setOpen("")}
          className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-30 bg-[rgba(30,26,25,0.35)]"
        />
      )}
      <NavigationMenu
        value={open}
        onValueChange={setOpen}
        delayDuration={120}
        skipDelayDuration={250}
        aria-label="Primary"
        className="shrink-0"
      >
        <NavigationMenuList>
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.label];
            if (item.children) {
              return (
                <NavDropdown
                  key={item.label}
                  item={item}
                  solid={solid}
                  icon={Icon}
                />
              );
            }
            const active = isActive(item, pathname);
            return (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink asChild active={active}>
                  <Link
                    href={item.href}
                    className={navItemClass(solid)}
                    data-active={active}
                    aria-current={active ? "page" : undefined}
                  >
                    {Icon && <Icon className="size-4 opacity-70" aria-hidden />}
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
}
