import { getHouseContext } from "@/lib/context";
import { addBill } from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BillRow } from "@/components/features/bill-row";
import { Plus } from "lucide-react";

export default async function BillsPage() {
  const { bills, memberships } = await getHouseContext();
  const shareCount = memberships.length || 1;
  const totalDue = bills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Bills</h1>
          <p className="text-muted mt-1">€{totalDue.toFixed(2)} total · €{(totalDue / shareCount).toFixed(2)} per person</p>
        </div>
      </div>

      <Card className="p-5">
        <form action={addBill} className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[140px]">
            <Input name="name" placeholder="Bill name (e.g. Electricity)" required />
          </div>
          <div className="w-28">
            <Input name="amount" type="number" step="0.01" placeholder="Amount" required />
          </div>
          <div className="w-40">
            <Select name="category" defaultValue="Other">
              <option>Rent</option>
              <option>Electricity</option>
              <option>Water</option>
              <option>Internet</option>
              <option>Gas</option>
              <option>Cleaning Supplies</option>
              <option>Other</option>
            </Select>
          </div>
          <div className="w-40">
            <Input name="dueDate" type="date" defaultValue={new Date().toISOString().slice(0, 10)} />
          </div>
          <Button type="submit"><Plus size={16} /> Add bill</Button>
        </form>
      </Card>

      {bills.length === 0 ? (
        <Card className="p-6 text-sm text-muted">No bills logged yet.</Card>
      ) : (
        <Card><CardContent className="p-2 space-y-1">
          {bills.map((b) => (
            <BillRow key={b.id} bill={b} memberships={memberships} />
          ))}
        </CardContent></Card>
      )}
    </div>
  );
}
