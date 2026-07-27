"use client";

import { useActionState } from "react";
import { createHouse } from "@/lib/actions";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function CreateHouseForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error: string } | null | undefined, formData: FormData) => (await createHouse(formData)) ?? null,
    null
  );

  return (
    <form action={formAction} className="space-y-3">
      <div>
        <Label htmlFor="name">House name</Label>
        <Input id="name" name="name" placeholder="e.g. Sunnyside Apartment" required />
      </div>
      {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Creating…" : "Create house"}
      </Button>
    </form>
  );
}
