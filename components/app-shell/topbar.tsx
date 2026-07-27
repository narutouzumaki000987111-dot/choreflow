"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Search, Bell, Moon, Sun, Plus, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Notification } from "@/lib/types";

export function Topbar({
  userName,
  userColor,
  notifications,
}: {
  userName: string;
  userColor: string;
  notifications: Notification[];
}) {
  const { theme, setTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 glass border-b border-border h-16 flex items-center gap-3 px-4 md:px-6">
      <div className="relative flex-1 max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          placeholder="Search chores, members, rooms…"
          className="w-full h-10 rounded-xl border border-border bg-surface pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      <div className="flex-1" />

      <Link href="/chores?new=1">
        <Button size="sm" variant="primary" className="hidden sm:inline-flex">
          <Plus size={16} /> Quick add
        </Button>
      </Link>

      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]"
        aria-label="Toggle dark mode"
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className="relative">
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative h-10 w-10 flex items-center justify-center rounded-xl hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]"
          aria-label="Notifications"
        >
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger" />
          )}
        </button>
        {notifOpen && (
          <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-border bg-surface card-shadow-lift p-2 z-50">
            <p className="px-3 py-2 text-sm font-semibold">Notifications</p>
            {notifications.length === 0 && (
              <p className="px-3 py-6 text-sm text-muted text-center">You&apos;re all caught up.</p>
            )}
            <div className="max-h-72 overflow-auto">
              {notifications.slice(0, 8).map((n) => (
                <div key={n.id} className="px-3 py-2.5 rounded-xl hover:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)] text-sm">
                  {n.message}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="relative">
        <button onClick={() => setProfileOpen(!profileOpen)}>
          <Avatar name={userName} color={userColor} size={36} />
        </button>
        {profileOpen && (
          <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-border bg-surface card-shadow-lift p-2 z-50">
            <Link href="/settings" className="block px-3 py-2 rounded-xl text-sm hover:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]">
              Settings
            </Link>
            <button
              onClick={() => signOut({ redirectTo: "/" })}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-danger hover:bg-[color-mix(in_srgb,var(--danger)_8%,transparent)]"
            >
              <LogOut size={14} /> Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
