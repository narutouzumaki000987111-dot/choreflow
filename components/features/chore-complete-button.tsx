"use client";

import { useTransition } from "react";
import { Check } from "lucide-react";
import { completeChore } from "@/lib/actions";
import { cn } from "@/lib/utils";

export function ChoreCompleteButton({ choreId }: { choreId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => completeChore(choreId))}
      disabled={pending}
      className={cn(
        "h-9 w-9 flex items-center justify-center rounded-xl border border-border text-muted transition-all",
        "hover:border-success hover:text-success hover:bg-[color-mix(in_srgb,var(--success)_10%,transparent)]",
        pending && "opacity-50"
      )}
      aria-label="Mark complete"
      title="Mark complete"
    >
      <Check size={16} />
    </button>
  );
}
