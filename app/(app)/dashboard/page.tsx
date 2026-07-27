import { getHouseContext } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
import { Badge, priorityTone } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ProgressRing } from "@/components/ui/progress-ring";
import { ChoreCompleteButton } from "@/components/features/chore-complete-button";
import { formatDate } from "@/lib/utils";
import { Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";

const QUOTES = [
  "A tidy house, a tidy mind — and a lot less arguing.",
  "Small chores, done on time, beat big cleanups every time.",
  "Fair rotation means nobody has to keep score.",
  "The best house rules are the ones nobody has to enforce.",
];

export default async function DashboardPage() {
  const { user, house, members, chores } = await getHouseContext();

  const today = new Date().toISOString().slice(0, 10);
  const todaysChores = chores.filter((c) => c.dueDate === today && c.status !== "COMPLETED");
  const upcoming = chores
    .filter((c) => c.dueDate > today && c.status !== "COMPLETED")
    .sort((a, b) => (a.dueDate > b.dueDate ? 1 : -1))
    .slice(0, 5);
  const completedThisWeek = chores.filter((c) => c.status === "COMPLETED").length;
  const totalChores = chores.length || 1;
  const completionPct = Math.round((completedThisWeek / totalChores) * 100);
  const recentActivity = chores
    .filter((c) => c.completedAt)
    .sort((a, b) => ((a.completedAt ?? "") < (b.completedAt ?? "") ? 1 : -1))
    .slice(0, 5);

  const quote = QUOTES[new Date().getDate() % QUOTES.length];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            {greeting}, {user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-muted mt-1">
            {new Date().toLocaleDateString("en-IE", { weekday: "long", month: "long", day: "numeric" })} · {house.name}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted bg-surface border border-border rounded-full px-4 py-2">
          <Sparkles size={14} className="text-accent" /> {quote}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 p-6">
          <CardContent className="p-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Today&apos;s chores</h2>
              <Link href="/chores" className="text-sm text-primary font-medium">View all</Link>
            </div>
            {todaysChores.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-4xl mb-3">✨</p>
                <p className="font-medium">Nothing due today.</p>
                <p className="text-sm text-muted mt-1">Enjoy the calm — or get ahead on tomorrow&apos;s.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todaysChores.map((c) => {
                  const assignee = members.find((m) => m.user.id === c.assigneeId)?.user;
                  return (
                    <div key={c.id} className="flex items-center gap-4 rounded-xl border border-border p-3.5 hover:card-shadow transition">
                      <span className="h-9 w-9 rounded-lg shrink-0" style={{ background: c.colorLabel }} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{c.title}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <Badge tone={priorityTone(c.priority)}>{c.priority}</Badge>
                          <span className="text-xs text-muted">{c.category}</span>
                        </div>
                      </div>
                      {assignee && <Avatar name={assignee.name} color={assignee.avatarColor} size={32} />}
                      <ChoreCompleteButton choreId={c.id} />
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="p-6 flex flex-col items-center justify-center text-center">
          <ProgressRing percent={completionPct} label="completed" />
          <p className="text-sm text-muted mt-4">
            {completedThisWeek} of {chores.length} chores completed overall
          </p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="font-semibold text-lg mb-4">Upcoming</h2>
            {upcoming.length === 0 ? (
              <p className="text-sm text-muted">Nothing scheduled — add a chore to get the rotation going.</p>
            ) : (
              <ul className="space-y-3">
                {upcoming.map((c) => (
                  <li key={c.id} className="flex items-center justify-between text-sm">
                    <span className="truncate">{c.title}</span>
                    <span className="text-muted shrink-0 ml-3">{formatDate(c.dueDate)}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-secondary" /> Recent activity
            </h2>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-muted">Completed chores will show up here.</p>
            ) : (
              <ul className="space-y-3">
                {recentActivity.map((c) => {
                  const assignee = members.find((m) => m.user.id === c.assigneeId)?.user;
                  return (
                    <li key={c.id} className="flex items-center gap-3 text-sm">
                      {assignee && <Avatar name={assignee.name} color={assignee.avatarColor} size={26} />}
                      <span className="truncate flex-1">
                        <span className="font-medium">{assignee?.name ?? "Someone"}</span> completed {c.title}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
