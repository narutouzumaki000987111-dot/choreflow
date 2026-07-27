"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  ListChecks,
  CalendarDays,
  Users,
  ShoppingCart,
  Receipt,
  BarChart3,
  Settings,
  Sparkles,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chores", label: "Chores", icon: ListChecks },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/members", label: "Members", icon: Users },
  { href: "/shopping", label: "Shopping list", icon: ShoppingCart },
  { href: "/bills", label: "Bills", icon: Receipt },
  { href: "/stats", label: "Statistics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ houseName }: { houseName: string }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col shrink-0 border-r border-border bg-surface transition-all duration-300 h-screen sticky top-0",
        collapsed ? "w-[76px]" : "w-64"
      )}
    >
      <div className="flex items-center gap-2 px-5 h-16 border-b border-border">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shrink-0">
          <Sparkles size={16} />
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-semibold text-sm leading-none">ChoreFlow</p>
            <p className="text-xs text-muted truncate mt-0.5">{houseName}</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors relative",
                active
                  ? "bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-primary"
                  : "text-muted hover:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] hover:text-foreground"
              )}
            >
              <item.icon size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full bg-primary" />}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center gap-2 mx-3 mb-4 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)]"
      >
        {collapsed ? <ChevronsRight size={16} /> : <><ChevronsLeft size={16} /> Collapse</>}
      </button>
    </aside>
  );
}
