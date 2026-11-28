"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "~/components/ui/navigation-menu";
import { isActive, type NavItem, type NavLeaf } from "~/config/navigation";
import { cn } from "~/lib/utils";
import { navItemClass } from "./main-nav";

function isLeafActive(leaf: NavLeaf, pathname: string) {
  return pathname === leaf.href || pathname.startsWith(`${leaf.href}/`);
}

export function NavDropdown({
  item,
  solid = true,
  icon: Icon,
}: {
  item: Extract<NavItem, { children: NavLeaf[] }>;
  solid?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  const pathname = usePathname();
  const active = isActive(item, pathname);

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={cn(navItemClass(solid), "group")}
        data-active={active}
      >
        {Icon && <Icon className="size-4 opacity-70" aria-hidden />}
        {item.label}
        <ChevronDown
          className="size-3.5 opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180"
          aria-hidden
        />
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="rounded-xl border border-[#F9E6EF] bg-white p-6 shadow-[0_12px_40px_-8px_rgba(214,51,108,0.12)]">
          <ul className="grid max-w-md gap-x-10 gap-y-0.5 sm:grid-cols-2">
            {item.children.map((leaf) => (
              <li key={leaf.href}>
                <NavigationMenuLink
                  asChild
                  active={isLeafActive(leaf, pathname)}
                >
                  <Link
                    href={leaf.href}
                    className="text-[#4A1535] hover:text-brand-deep data-[active]:text-brand-deep flex w-fit items-center gap-3 rounded-lg px-3 py-2.5 text-[0.92rem] font-medium transition-colors hover:bg-[#FFF3F8]"
                  >
                    {leaf.label}
                    {leaf.badge && (
                      <span className="bg-brand-tint-1 text-brand-deep rounded px-1.5 py-0.5 text-[11px] leading-none font-bold">
                        {leaf.badge}
                      </span>
                    )}
                  </Link>
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
