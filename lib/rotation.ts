import { getDB } from "./store";
import { Chore } from "./types";

/**
 * Picks the next assignee for a chore using a fairness score:
 * - Members who have done this chore least recently score higher
 * - The member who did it last time is skipped when others are available
 * - Unavailable members (no active membership) are excluded
 */
export function pickNextAssignee(
  houseId: string,
  chore: Pick<Chore, "lastAssignees">,
  mode: "FAIR" | "RANDOM" = "FAIR"
): string | null {
  const db = getDB();
  const members = db.memberships.filter((m) => m.houseId === houseId);
  if (members.length === 0) return null;

  if (mode === "RANDOM") {
    return members[Math.floor(Math.random() * members.length)].userId;
  }

  const lastPerson = chore.lastAssignees[chore.lastAssignees.length - 1];
  const candidates = members.length > 1 ? members.filter((m) => m.userId !== lastPerson) : members;

  // Count how many times each candidate has done ANY chore recently (workload balance)
  const recentCounts = new Map<string, number>();
  for (const m of candidates) recentCounts.set(m.userId, 0);
  const recentChores = db.chores.filter((c) => c.houseId === houseId && c.completedAt);
  for (const c of recentChores) {
    if (c.assigneeId && recentCounts.has(c.assigneeId)) {
      recentCounts.set(c.assigneeId, (recentCounts.get(c.assigneeId) || 0) + 1);
    }
  }

  const sorted = [...candidates].sort((a, b) => {
    const countDiff = (recentCounts.get(a.userId) || 0) - (recentCounts.get(b.userId) || 0);
    if (countDiff !== 0) return countDiff;
    // tie-break: whoever hasn't done THIS chore in longest
    const aLast = chore.lastAssignees.lastIndexOf(a.userId);
    const bLast = chore.lastAssignees.lastIndexOf(b.userId);
    return aLast - bLast;
  });

  return sorted[0]?.userId ?? null;
}

export function memberWorkload(houseId: string) {
  const db = getDB();
  const members = db.memberships.filter((m) => m.houseId === houseId);
  return members.map((m) => {
    const user = db.users.find((u) => u.id === m.userId);
    const assigned = db.chores.filter((c) => c.houseId === houseId && c.assigneeId === m.userId);
    const completed = assigned.filter((c) => c.status === "COMPLETED");
    return {
      membership: m,
      user,
      assignedCount: assigned.length,
      completedCount: completed.length,
      completionRate: assigned.length ? Math.round((completed.length / assigned.length) * 100) : 0,
    };
  });
}
