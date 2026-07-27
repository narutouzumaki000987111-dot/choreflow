import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  default: "bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] text-foreground",
  primary: "bg-[color-mix(in_srgb,var(--primary)_12%,transparent)] text-primary",
  success: "bg-[color-mix(in_srgb,var(--success)_14%,transparent)] text-success",
  warning: "bg-[color-mix(in_srgb,var(--warning)_16%,transparent)] text-warning",
  danger: "bg-[color-mix(in_srgb,var(--danger)_12%,transparent)] text-danger",
  accent: "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-accent",
};

export function Badge({
  className,
  tone = "default",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}

export function priorityTone(priority: string) {
  return priority === "URGENT" ? "danger" : priority === "HIGH" ? "warning" : priority === "LOW" ? "default" : "primary";
}
