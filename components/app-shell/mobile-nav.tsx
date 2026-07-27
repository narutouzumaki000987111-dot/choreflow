"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListChecks, CalendarDays, ShoppingCart, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/chores", label: "Chores", icon: ListChecks },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/shopping", label: "Shopping", icon: ShoppingCart },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-border flex items-center justify-around h-16 px-2">
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-0.5 text-xs px-3 py-1.5 rounded-xl",
              active ? "text-primary" : "text-muted"
            )}
          >
            <item.icon size={20} />
            {item.label}
          </Link>
        );
      })}
      <Link
        href="/chores?new=1"
        className="flex items-center justify-center h-11 w-11 rounded-2xl bg-gradient-to-br from-primary to-accent text-white -translate-y-4 shadow-lg"
      >
        <Plus size={20} />
      </Link>
    </nav>
  );
}
