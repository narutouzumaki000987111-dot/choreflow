"use server";

import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDB, saveDB } from "./store";
import { auth, signIn } from "./auth";
import { pickNextAssignee } from "./rotation";
import { Category, Priority, Repeat } from "./types";

const AVATAR_COLORS = ["#2563EB", "#10B981", "#7C3AED", "#F59E0B", "#EF4444", "#22C55E"];

function genCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export async function registerUser(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").toLowerCase().trim();
  const password = String(formData.get("password") || "");

  if (!name || !email || password.length < 6) {
    return { error: "Please fill every field — password needs at least 6 characters." };
  }

  const db = getDB();
  if (db.users.some((u) => u.email === email)) {
    return { error: "An account with that email already exists." };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  db.users.push({
    id: randomUUID(),
    name,
    email,
    passwordHash,
    avatarColor: AVATAR_COLORS[db.users.length % AVATAR_COLORS.length],
    createdAt: new Date().toISOString(),
  });
  saveDB();

  await signIn("credentials", { email, password, redirectTo: "/onboarding" });
}

export async function loginUser(formData: FormData) {
  const email = String(formData.get("email") || "").toLowerCase().trim();
  const password = String(formData.get("password") || "");
  if (!email || !password) return { error: "Enter your email and password." };

  try {
    await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  } catch (err: unknown) {
    if (err && typeof err === "object" && "type" in err) {
      return { error: "Those details don't match an account." };
    }
    throw err;
  }
}

export async function requireSession() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session;
}

export async function currentMembership() {
  const session = await requireSession();
  const db = getDB();
  const membership = db.memberships.find((m) => m.userId === (session.user as { id: string }).id);
  return { session, membership, db };
}

export async function createHouse(formData: FormData) {
  const session = await requireSession();
  const name = String(formData.get("name") || "").trim();
  if (!name) return { error: "Give your house a name." };

  const db = getDB();
  const userId = (session.user as { id: string }).id;
  const house = {
    id: randomUUID(),
    name,
    code: genCode(),
    ownerId: userId,
    createdAt: new Date().toISOString(),
    rotationMode: "FAIR" as const,
  };
  db.houses.push(house);
  db.memberships.push({
    id: randomUUID(),
    houseId: house.id,
    userId,
    role: "OWNER",
    points: 0,
    streak: 0,
    joinedAt: new Date().toISOString(),
  });
  saveDB();
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function joinHouse(formData: FormData) {
  const session = await requireSession();
  const code = String(formData.get("code") || "").toUpperCase().trim();
  const db = getDB();
  const house = db.houses.find((h) => h.code === code);
  if (!house) return { error: "No house found with that code." };

  const userId = (session.user as { id: string }).id;
  const already = db.memberships.some((m) => m.houseId === house.id && m.userId === userId);
  if (!already) {
    db.memberships.push({
      id: randomUUID(),
      houseId: house.id,
      userId,
      role: "MEMBER",
      points: 0,
      streak: 0,
      joinedAt: new Date().toISOString(),
    });
    saveDB();
  }
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function createChore(formData: FormData) {
  const { membership } = await currentMembership();
  if (!membership) redirect("/onboarding");
  const db = getDB();

  const title = String(formData.get("title") || "").trim();
  if (!title) return { error: "Chore needs a name." };

  const chore = {
    id: randomUUID(),
    houseId: membership!.houseId,
    title,
    description: String(formData.get("description") || ""),
    category: (String(formData.get("category") || "Other") as Category),
    priority: (String(formData.get("priority") || "MEDIUM") as Priority),
    repeat: (String(formData.get("repeat") || "ONCE") as Repeat),
    room: String(formData.get("room") || ""),
    colorLabel: String(formData.get("colorLabel") || "#2563EB"),
    estimatedMinutes: Number(formData.get("estimatedMinutes") || 15),
    notes: String(formData.get("notes") || ""),
    assigneeId: null as string | null,
    dueDate: String(formData.get("dueDate") || new Date().toISOString().slice(0, 10)),
    status: "PENDING" as const,
    createdAt: new Date().toISOString(),
    lastAssignees: [] as string[],
  };

  const auto = formData.get("autoAssign") === "on";
  if (auto) {
    chore.assigneeId = pickNextAssignee(membership!.houseId, chore, "FAIR");
    if (chore.assigneeId) chore.lastAssignees.push(chore.assigneeId);
  } else {
    const manual = String(formData.get("assigneeId") || "");
    if (manual) {
      chore.assigneeId = manual;
      chore.lastAssignees.push(manual);
    }
  }

  db.chores.push(chore);
  saveDB();
  revalidatePath("/chores");
  revalidatePath("/dashboard");
  revalidatePath("/calendar");
  return { ok: true };
}

export async function completeChore(choreId: string) {
  const { membership } = await currentMembership();
  if (!membership) return;
  const db = getDB();
  const chore = db.chores.find((c) => c.id === choreId);
  if (!chore) return;

  chore.status = "COMPLETED";
  chore.completedAt = new Date().toISOString();

  const m = db.memberships.find((mm) => mm.houseId === chore.houseId && mm.userId === chore.assigneeId);
  if (m) {
    m.points += chore.priority === "URGENT" ? 30 : chore.priority === "HIGH" ? 20 : 10;
    m.streak += 1;
  }

  // create next occurrence if recurring
  if (chore.repeat !== "ONCE") {
    const next = new Date(chore.dueDate);
    if (chore.repeat === "DAILY") next.setDate(next.getDate() + 1);
    if (chore.repeat === "WEEKLY") next.setDate(next.getDate() + 7);
    if (chore.repeat === "BIWEEKLY") next.setDate(next.getDate() + 14);
    if (chore.repeat === "MONTHLY") next.setMonth(next.getMonth() + 1);

    const nextAssignee = pickNextAssignee(chore.houseId, chore, "FAIR");
    db.chores.push({
      ...chore,
      id: randomUUID(),
      dueDate: next.toISOString().slice(0, 10),
      status: "PENDING",
      completedAt: undefined,
      createdAt: new Date().toISOString(),
      assigneeId: nextAssignee,
      lastAssignees: nextAssignee ? [...chore.lastAssignees, nextAssignee].slice(-5) : chore.lastAssignees,
    });
  }

  saveDB();
  revalidatePath("/chores");
  revalidatePath("/dashboard");
  revalidatePath("/calendar");
  revalidatePath("/members");
}

export async function deleteChore(choreId: string) {
  const db = getDB();
  db.chores = db.chores.filter((c) => c.id !== choreId);
  saveDB();
  revalidatePath("/chores");
  revalidatePath("/dashboard");
}

export async function addShoppingItem(formData: FormData) {
  const { membership } = await currentMembership();
  if (!membership) return;
  const db = getDB();
  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  db.shoppingItems.push({
    id: randomUUID(),
    houseId: membership!.houseId,
    name,
    category: String(formData.get("category") || "Other"),
    quantity: String(formData.get("quantity") || "1"),
    assignedBuyerId: String(formData.get("assignedBuyerId") || "") || null,
    purchased: false,
    priority: (String(formData.get("priority") || "MEDIUM") as Priority),
    createdAt: new Date().toISOString(),
  });
  saveDB();
  revalidatePath("/shopping");
}

export async function togglePurchased(itemId: string) {
  const db = getDB();
  const item = db.shoppingItems.find((i) => i.id === itemId);
  if (item) item.purchased = !item.purchased;
  saveDB();
  revalidatePath("/shopping");
}

export async function addBill(formData: FormData) {
  const { membership } = await currentMembership();
  if (!membership) return;
  const db = getDB();
  const name = String(formData.get("name") || "").trim();
  const amount = Number(formData.get("amount") || 0);
  if (!name || !amount) return;

  db.bills.push({
    id: randomUUID(),
    houseId: membership!.houseId,
    name,
    amount,
    category: String(formData.get("category") || "Other"),
    dueDate: String(formData.get("dueDate") || new Date().toISOString().slice(0, 10)),
    splitType: "EQUAL",
    paidBy: [],
    createdAt: new Date().toISOString(),
  });
  saveDB();
  revalidatePath("/bills");
}

export async function updateRotationMode(formData: FormData) {
  const { membership } = await currentMembership();
  if (!membership) return;
  const db = getDB();
  const house = db.houses.find((h) => h.id === membership!.houseId);
  if (house) {
    house.rotationMode = String(formData.get("rotationMode") || "FAIR") as "FAIR" | "RANDOM";
    saveDB();
  }
  revalidatePath("/settings");
}

export async function markBillPaid(billId: string) {
  const session = await requireSession();
  const db = getDB();
  const bill = db.bills.find((b) => b.id === billId);
  const userId = (session.user as { id: string }).id;
  if (bill && !bill.paidBy.includes(userId)) {
    bill.paidBy.push(userId);
    saveDB();
  }
  revalidatePath("/bills");
}
