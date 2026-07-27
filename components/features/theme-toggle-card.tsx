"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ThemeToggleCard() {
  const { theme, setTheme } = useTheme();

  return (
    <Card className="p-6">
      <CardContent className="p-0">
        <h2 className="font-semibold text-lg mb-1">Appearance</h2>
        <p className="text-sm text-muted mb-4">Choose how ChoreFlow looks on this device.</p>
        <div className="flex gap-3">
          {(["light", "dark"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium capitalize",
                theme === t ? "border-primary text-primary bg-[color-mix(in_srgb,var(--primary)_8%,transparent)]" : "border-border text-muted"
              )}
            >
              {t === "light" ? <Sun size={16} /> : <Moon size={16} />} {t}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
