import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDB } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { CreateHouseForm } from "@/components/features/create-house-form";
import { JoinHouseForm } from "@/components/features/join-house-form";
import { Home, Users } from "lucide-react";

export default async function OnboardingPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const db = getDB();
  const userId = (session.user as { id: string }).id;
  const already = db.memberships.some((m) => m.userId === userId);
  if (already) redirect("/dashboard");

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-center mb-2">
          Let&apos;s get your house set up
        </h1>
        <p className="text-muted text-center mb-10">
          Create a new house, or join one your housemates already started.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-2">
            <CardContent className="p-6">
              <div className="h-11 w-11 rounded-2xl bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] flex items-center justify-center mb-4">
                <Home size={20} className="text-primary" />
              </div>
              <h2 className="font-semibold text-lg mb-1">Create a house</h2>
              <p className="text-sm text-muted mb-5">You&apos;ll get a code to invite everyone else.</p>
              <CreateHouseForm />
            </CardContent>
          </Card>

          <Card className="p-2">
            <CardContent className="p-6">
              <div className="h-11 w-11 rounded-2xl bg-[color-mix(in_srgb,var(--secondary)_12%,transparent)] flex items-center justify-center mb-4">
                <Users size={20} className="text-secondary" />
              </div>
              <h2 className="font-semibold text-lg mb-1">Join a house</h2>
              <p className="text-sm text-muted mb-5">Enter the 6-character code a housemate shared with you.</p>
              <JoinHouseForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
