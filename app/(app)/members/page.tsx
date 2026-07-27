import { getHouseContext } from "@/lib/context";
import { memberWorkload } from "@/lib/rotation";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Flame, Trophy } from "lucide-react";
import { CopyCodeButton } from "@/components/features/copy-code-button";

export default async function MembersPage() {
  const { house, memberships } = await getHouseContext();
  const workload = memberWorkload(house.id).sort((a, b) => b.membership.points - a.membership.points);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Members</h1>
          <p className="text-muted mt-1">{memberships.length} in {house.name}</p>
        </div>
        <CopyCodeButton code={house.code} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {workload.map((w, i) => (
          <Card key={w.membership.id} className="p-5">
            <CardContent className="p-0 flex items-center gap-4">
              <div className="relative">
                <Avatar name={w.user?.name || "?"} color={w.user?.avatarColor} size={48} />
                {i === 0 && w.membership.points > 0 && (
                  <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-warning flex items-center justify-center">
                    <Trophy size={12} className="text-white" />
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold truncate">{w.user?.name}</p>
                  <Badge tone={w.membership.role === "OWNER" ? "accent" : "default"}>{w.membership.role}</Badge>
                </div>
                <div className="flex items-center gap-4 mt-1.5 text-sm text-muted">
                  <span>{w.membership.points} pts</span>
                  <span className="flex items-center gap-1"><Flame size={13} className="text-danger" /> {w.membership.streak}</span>
                  <span>{w.completionRate}% done</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
