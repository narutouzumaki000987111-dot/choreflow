"use client";

import { useActionState } from "react";
import { joinHouse } from "@/lib/actions";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function JoinHouseForm() {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error: string } | null | undefined, formData: FormData) => (await joinHouse(formData)) ?? null,
    null
  );

  return (
    <form action={formAction} className="space-y-3">
      <div>
        <Label htmlFor="code">House code</Label>
        <Input id="code" name="code" placeholder="e.g. AB12CD" required className="uppercase" maxLength={6} />
      </div>
      {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      <Button type="submit" variant="secondary" className="w-full" disabled={pending}>
        {pending ? "Joining…" : "Join house"}
      </Button>
    </form>
  );
}
