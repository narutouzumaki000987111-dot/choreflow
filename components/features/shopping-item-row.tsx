"use client";

import { useTransition } from "react";
import { ShoppingItem } from "@/lib/types";
import { togglePurchased } from "@/lib/actions";
import { cn } from "@/lib/utils";

export function ShoppingItemRow({
  item,
  members,
}: {
  item: ShoppingItem;
  members: { user: { id: string; name: string } }[];
}) {
  const [pending, startTransition] = useTransition();
  const buyer = members.find((m) => m.user.id === item.assignedBuyerId)?.user;

  return (
    <label
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]",
        pending && "opacity-50"
      )}
    >
      <input
        type="checkbox"
        checked={item.purchased}
        onChange={() => startTransition(() => togglePurchased(item.id))}
        className="h-4 w-4 rounded"
      />
      <span className={cn("flex-1", item.purchased && "line-through text-muted")}>
        {item.name} <span className="text-muted text-xs">× {item.quantity}</span>
      </span>
      <span className="text-xs text-muted">{item.category}</span>
      {buyer && <span className="text-xs text-muted">{buyer.name}</span>}
    </label>
  );
}
