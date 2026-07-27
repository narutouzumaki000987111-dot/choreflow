import { initials } from "@/lib/utils";

export function Avatar({ name, color, size = 40 }: { name: string; color?: string; size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full font-semibold text-white shrink-0"
      style={{ width: size, height: size, background: color || "#2563EB", fontSize: size * 0.38 }}
    >
      {initials(name || "?")}
    </div>
  );
}
