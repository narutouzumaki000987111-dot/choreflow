import { getHouseContext } from "@/lib/context";
import { updateRotationMode } from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Select, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ThemeToggleCard } from "@/components/features/theme-toggle-card";

export default async function SettingsPage() {
  const { user, house, membership } = await getHouseContext();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted mt-1">Your profile, appearance, and house preferences.</p>
      </div>

      <Card className="p-6">
        <CardContent className="p-0 flex items-center gap-4">
          <Avatar name={user.name} color={user.avatarColor} size={56} />
          <div>
            <p className="font-semibold text-lg">{user.name}</p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </CardContent>
      </Card>

      <ThemeToggleCard />

      <Card className="p-6">
        <CardContent className="p-0">
          <h2 className="font-semibold text-lg mb-1">House</h2>
          <p className="text-sm text-muted mb-4">{house.name} · invite code {house.code}</p>

          <form action={updateRotationMode} className="max-w-xs">
            <Label htmlFor="rotationMode">Rotation rule</Label>
            <Select id="rotationMode" name="rotationMode" defaultValue={house.rotationMode}>
              <option value="FAIR">Fair — balance workload</option>
              <option value="RANDOM">Random — shuffle each time</option>
            </Select>
            <Button type="submit" size="sm" className="mt-3" disabled={membership.role === "MEMBER"}>
              Save
            </Button>
            {membership.role === "MEMBER" && (
              <p className="text-xs text-muted mt-2">Only owners and admins can change this.</p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
