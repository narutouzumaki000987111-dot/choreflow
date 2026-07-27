"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, X } from "lucide-react";
import { createChore } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const CATEGORIES = ["Kitchen", "Bathroom", "Laundry", "Bedroom", "Living Room", "Garden", "Shopping", "Garbage", "Pets", "Bills", "Cleaning", "Other"];
const COLORS = ["#2563EB", "#10B981", "#7C3AED", "#F59E0B", "#EF4444", "#22C55E"];

export function NewChoreForm({ members }: { members: { user: { id: string; name: string } }[] }) {
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(() => searchParams.get("new") === "1");

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>
        <Plus size={16} /> New chore
      </Button>
    );
  }

  return (
    <Card className="p-6 w-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-lg">New chore</h3>
        <button onClick={() => setOpen(false)} className="text-muted hover:text-foreground">
          <X size={18} />
        </button>
      </div>
      <form
        action={async (formData) => {
          await createChore(formData);
          setOpen(false);
        }}
        className="grid md:grid-cols-2 gap-4"
      >
        <div className="md:col-span-2">
          <Label htmlFor="title">Task name</Label>
          <Input id="title" name="title" placeholder="e.g. Wash the dishes" required />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" placeholder="Any extra detail…" rows={2} />
        </div>
        <div>
          <Label htmlFor="category">Category</Label>
          <Select id="category" name="category" defaultValue="Kitchen">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="priority">Priority</Label>
          <Select id="priority" name="priority" defaultValue="MEDIUM">
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="repeat">Repeat</Label>
          <Select id="repeat" name="repeat" defaultValue="ONCE">
            <option value="ONCE">Once</option>
            <option value="DAILY">Daily</option>
            <option value="WEEKLY">Weekly</option>
            <option value="BIWEEKLY">Biweekly</option>
            <option value="MONTHLY">Monthly</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="dueDate">Due date</Label>
          <Input id="dueDate" name="dueDate" type="date" defaultValue={new Date().toISOString().slice(0, 10)} required />
        </div>
        <div>
          <Label htmlFor="room">Room</Label>
          <Input id="room" name="room" placeholder="e.g. Kitchen" />
        </div>
        <div>
          <Label htmlFor="estimatedMinutes">Estimated time (minutes)</Label>
          <Input id="estimatedMinutes" name="estimatedMinutes" type="number" defaultValue={15} min={1} />
        </div>
        <div>
          <Label htmlFor="colorLabel">Colour label</Label>
          <div className="flex gap-2 pt-1">
            {COLORS.map((c, i) => (
              <label key={c} className="cursor-pointer">
                <input type="radio" name="colorLabel" value={c} defaultChecked={i === 0} className="peer sr-only" />
                <span
                  className="block h-8 w-8 rounded-lg ring-offset-2 peer-checked:ring-2 ring-foreground"
                  style={{ background: c }}
                />
              </label>
            ))}
          </div>
        </div>
        <div>
          <Label htmlFor="assigneeId">Assign to</Label>
          <Select id="assigneeId" name="assigneeId" defaultValue="">
            <option value="">Unassigned</option>
            {members.map((m) => (
              <option key={m.user.id} value={m.user.id}>{m.user.name}</option>
            ))}
          </Select>
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input id="autoAssign" name="autoAssign" type="checkbox" className="h-4 w-4 rounded" />
          <Label htmlFor="autoAssign" className="mb-0">Auto-assign fairly instead</Label>
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" name="notes" placeholder="Optional notes…" rows={2} />
        </div>
        <div className="md:col-span-2 flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button type="submit">Create chore</Button>
        </div>
      </form>
    </Card>
  );
}
