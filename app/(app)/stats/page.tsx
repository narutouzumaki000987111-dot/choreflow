import { getHouseContext } from "@/lib/context";
import { Card, CardContent } from "@/components/ui/card";
import { CompletionBarChart, CategoryPieChart } from "@/components/features/stats-charts";

export default async function StatsPage() {
  const { chores, members } = await getHouseContext();
  const today = new Date().toISOString().slice(0, 10);

  const memberData = members.map((m) => {
    const assigned = chores.filter((c) => c.assigneeId === m.user.id);
    const completed = assigned.filter((c) => c.status === "COMPLETED");
    return { name: m.user.name.split(" ")[0], assigned: assigned.length, completed: completed.length };
  });

  const categoryMap = new Map<string, number>();
  for (const c of chores) categoryMap.set(c.category, (categoryMap.get(c.category) || 0) + 1);
  const categoryData = Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value }));

  const overdue = chores.filter((c) => c.status !== "COMPLETED" && c.dueDate < today).length;
  const completedTotal = chores.filter((c) => c.status === "COMPLETED").length;
  const avgMinutes = chores.length
    ? Math.round(chores.reduce((s, c) => s + (c.estimatedMinutes || 0), 0) / chores.length)
    : 0;
  const mostActive = [...memberData].sort((a, b) => b.completed - a.completed)[0];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Statistics</h1>
        <p className="text-muted mt-1">How the house is actually doing.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ["Completed", completedTotal],
          ["Overdue", overdue],
          ["Avg. time / chore", `${avgMinutes}m`],
          ["Most active", mostActive?.name ?? "—"],
        ].map(([label, value]) => (
          <Card key={label as string} className="p-5">
            <p className="text-xs text-muted mb-1">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="font-semibold text-lg mb-4">Member performance</h2>
            <CompletionBarChart data={memberData} />
          </CardContent>
        </Card>
        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="font-semibold text-lg mb-4">Chores by category</h2>
            <CategoryPieChart data={categoryData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
