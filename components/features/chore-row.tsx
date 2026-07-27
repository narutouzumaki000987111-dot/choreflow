"use client";

import { useTransition } from "react";
import { Check, Trash2 } from "lucide-react";
import { Chore } from "@/lib/types";
import { completeChore, deleteChore } from "@/lib/actions";
import { Badge, priorityTone } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { formatDate, cn } from "@/lib/utils";

export function ChoreRow({
  chore,
  members,
}: {
  chore: Chore;
  members: { user: { id: string; name: string; avatarColor: string } }[];
}) {
  const [pending, startTransition] = useTransition();
  const assignee = members.find((m) => m.user.id === chore.assigneeId)?.user;
  const overdue = chore.dueDate < new Date().toISOString().slice(0, 10);

  return (
    <Card className={cn("p-4 flex items-center gap-4", pending && "opacity-50")}>
      <span className="h-10 w-10 rounded-xl shrink-0" style={{ background: chore.colorLabel }} />
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{chore.title}</p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <Badge tone={priorityTone(chore.priority)}>{chore.priority}</Badge>
          <span className="text-xs text-muted">{chore.category}</span>
          {chore.room && <span className="text-xs text-muted">· {chore.room}</span>}
          {chore.repeat !== "ONCE" && <span className="text-xs text-muted">· {chore.repeat.toLowerCase()}</span>}
        </div>
      </div>
      <span className={cn("text-sm shrink-0 hidden sm:block", overdue ? "text-danger font-medium" : "text-muted")}>
        {formatDate(chore.dueDate)}
      </span>
      {assignee ? (
        <Avatar name={assignee.name} color={assignee.avatarColor} size={32} />
      ) : (
        <span className="text-xs text-muted shrink-0">Unassigned</span>
      )}
      <button
        onClick={() => startTransition(() => completeChore(chore.id))}
        disabled={pending}
        className="h-9 w-9 flex items-center justify-center rounded-xl border border-border text-muted hover:border-success hover:text-success hover:bg-[color-mix(in_srgb,var(--success)_10%,transparent)]"
        title="Mark complete"
      >
        <Check size={16} />
      </button>
      <button
        onClick={() => startTransition(() => deleteChore(chore.id))}
        disabled={pending}
        className="h-9 w-9 flex items-center justify-center rounded-xl border border-border text-muted hover:border-danger hover:text-danger hover:bg-[color-mix(in_srgb,var(--danger)_10%,transparent)]"
        title="Delete"
      >
        <Trash2 size={16} />
      </button>
    </Card>
  );
}
