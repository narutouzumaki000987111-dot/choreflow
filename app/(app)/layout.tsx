import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDB } from "@/lib/store";
import { Sidebar } from "@/components/app-shell/sidebar";
import { Topbar } from "@/components/app-shell/topbar";
import { MobileNav } from "@/components/app-shell/mobile-nav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const db = getDB();
  const userId = (session.user as { id: string }).id;
  const user = db.users.find((u) => u.id === userId);
  const membership = db.memberships.find((m) => m.userId === userId);
  if (!membership) redirect("/onboarding");

  const house = db.houses.find((h) => h.id === membership.houseId);
  const notifications = db.notifications
    .filter((n) => n.userId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar houseName={house?.name || "Your house"} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar userName={user?.name || "You"} userColor={user?.avatarColor || "#2563EB"} notifications={notifications} />
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
