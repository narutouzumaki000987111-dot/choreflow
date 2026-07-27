"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginUser } from "@/lib/actions";
import { AuthShell } from "@/components/auth-shell";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error: string } | null | undefined, formData: FormData) => (await loginUser(formData)) ?? null,
    null
  );

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to see what's on today."
      footer={
        <>
          New to ChoreFlow?{" "}
          <Link href="/register" className="text-primary font-medium">
            Create an account
          </Link>
        </>
      }
    >
      <form action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" placeholder="••••••••" required />
        </div>
        {state?.error && <p className="text-sm text-danger">{state.error}</p>}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthShell>
  );
}
