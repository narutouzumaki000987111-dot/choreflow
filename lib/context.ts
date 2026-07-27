import { redirect } from "next/navigation";
import { auth } from "./auth";
import { getDB } from "./store";

export async function getHouseContext() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const db = getDB();
  const userId = (session.user as { id: string }).id;
  const user = db.users.find((u) => u.id === userId)!;
  const membership = db.memberships.find((m) => m.userId === userId);
  if (!membership) redirect("/onboarding");

  const house = db.houses.find((h) => h.id === membership.houseId)!;
  const memberships = db.memberships.filter((m) => m.houseId === house.id);
  const members = memberships.map((m) => ({
    membership: m,
    user: db.users.find((u) => u.id === m.userId)!,
  }));
  const chores = db.chores.filter((c) => c.houseId === house.id);
  const shoppingItems = db.shoppingItems.filter((s) => s.houseId === house.id);
  const bills = db.bills.filter((b) => b.houseId === house.id);

  return { session, db, user, userId, membership, house, memberships, members, chores, shoppingItems, bills };
}
