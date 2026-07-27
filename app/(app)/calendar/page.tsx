import { getHouseContext } from "@/lib/context";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const startOffset = first.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default async function CalendarPage() {
  const { chores, members } = await getHouseContext();
  const now = new Date();
  const cells = monthGrid(now.getFullYear(), now.getMonth());
  const todayStr = now.toISOString().slice(0, 10);

  const byDate = new Map<string, typeof chores>();
  for (const c of chores) {
    const list = byDate.get(c.dueDate) || [];
    list.push(c);
    byDate.set(c.dueDate, list);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Calendar</h1>
        <p className="text-muted mt-1">
          {now.toLocaleDateString("en-IE", { month: "long", year: "numeric" })}
        </p>
      </div>

      <Card className="p-4 md:p-6 overflow-x-auto">
        <div className="grid grid-cols-7 gap-2 min-w-[700px]">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-xs font-medium text-muted text-center pb-2">{d}</div>
          ))}
          {cells.map((date, i) => {
            if (!date) return <div key={i} className="min-h-[110px]" />;
            const dateStr = date.toISOString().slice(0, 10);
            const dayChores = byDate.get(dateStr) || [];
            const isToday = dateStr === todayStr;
            return (
              <div
                key={i}
                className={`min-h-[110px] rounded-xl border p-2 ${
                  isToday ? "border-primary bg-[color-mix(in_srgb,var(--primary)_5%,transparent)]" : "border-border"
                }`}
              >
                <p className={`text-xs font-medium mb-1.5 ${isToday ? "text-primary" : "text-muted"}`}>
                  {date.getDate()}
                </p>
                <div className="space-y-1">
                  {dayChores.slice(0, 3).map((c) => {
                    const assignee = members.find((m) => m.user.id === c.assigneeId)?.user;
                    return (
                      <div
                        key={c.id}
                        className="flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-medium truncate"
                        style={{ background: `color-mix(in srgb, ${c.colorLabel} 15%, transparent)`, color: c.colorLabel }}
                        title={c.title}
                      >
                        {assignee && <Avatar name={assignee.name} color={assignee.avatarColor} size={12} />}
                        <span className="truncate">{c.title}</span>
                      </div>
                    );
                  })}
                  {dayChores.length > 3 && (
                    <p className="text-[10px] text-muted px-1.5">+{dayChores.length - 3} more</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
