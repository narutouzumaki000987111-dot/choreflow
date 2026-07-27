"use client";

import { useTransition } from "react";
import { Bill, Membership } from "@/lib/types";
import { markBillPaid } from "@/lib/actions";
import { Badge } from "@/components/ui/badge";
import { cn, formatDate } from "@/lib/utils";

export function BillRow({ bill, memberships }: { bill: Bill; memberships: Membership[] }) {
  const [pending, startTransition] = useTransition();
  const share = bill.amount / (memberships.length || 1);
  const paidCount = bill.paidBy.length;
  const allPaid = paidCount >= memberships.length;

  return (
    <div className={cn("flex items-center gap-4 px-4 py-3 rounded-xl", pending && "opacity-50")}>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{bill.name}</p>
        <p className="text-xs text-muted mt-0.5">
          {bill.category} · due {formatDate(bill.dueDate)} · €{share.toFixed(2)} each
        </p>
      </div>
      <p className="font-semibold">€{bill.amount.toFixed(2)}</p>
      <Badge tone={allPaid ? "success" : "warning"}>{paidCount}/{memberships.length} paid</Badge>
      {!allPaid && (
        <button
          onClick={() => startTransition(() => markBillPaid(bill.id))}
          className="text-sm font-medium text-primary"
        >
          I&apos;ve paid
        </button>
      )}
    </div>
  );
}
