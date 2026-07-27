import { Suspense } from "react";
import { getHouseContext } from "@/lib/context";
import { NewChoreForm } from "@/components/features/new-chore-form";
import { ChoreRow } from "@/components/features/chore-row";
import { Card, CardContent } from "@/components/ui/card";

export default async function ChoresPage() {
  const { chores, members } = await getHouseContext();

  const today = new Date().toISOString().slice(0, 10);
  const pending = chores.filter((c) => c.status !== "COMPLETED" && c.status !== "ARCHIVED");
  const overdue = pending.filter((c) => c.dueDate < today);
  const dueToday = pending.filter((c) => c.dueDate === today);
  const dueLater = pending.filter((c) => c.dueDate > today).sort((a, b) => (a.dueDate > b.dueDate ? 1 : -1));
  const completed = chores.filter((c) => c.status === "COMPLETED").slice(-8).reverse();

  const groups = [
    { title: "Overdue", items: overdue, empty: "Nothing overdue — nicely done." },
    { title: "Due today", items: dueToday, empty: "Nothing due today." },
    { title: "Coming up", items: dueLater, empty: "Nothing scheduled yet." },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Chores</h1>
          <p className="text-muted mt-1">{pending.length} active · {chores.length} total</p>
        </div>
        <Suspense>
          <NewChoreForm members={members} />
        </Suspense>
      </div>

      {groups.map((g) => (
        <div key={g.title}>
          <h2 className="font-semibold text-lg mb-3">{g.title}</h2>
          {g.items.length === 0 ? (
            <Card className="p-6 text-sm text-muted">{g.empty}</Card>
          ) : (
            <div className="space-y-3">
              {g.items.map((c) => (
                <ChoreRow key={c.id} chore={c} members={members} />
              ))}
            </div>
          )}
        </div>
      ))}

      <div>
        <h2 className="font-semibold text-lg mb-3">Recently completed</h2>
        {completed.length === 0 ? (
          <Card className="p-6 text-sm text-muted">Nothing completed yet — it&apos;ll show up here.</Card>
        ) : (
          <Card>
            <CardContent className="p-2">
              {completed.map((c) => {
                const assignee = members.find((m) => m.user.id === c.assigneeId)?.user;
                return (
                  <div key={c.id} className="flex items-center justify-between px-4 py-2.5 text-sm rounded-xl hover:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]">
                    <span className="line-through text-muted">{c.title}</span>
                    <span className="text-muted text-xs">{assignee?.name}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
