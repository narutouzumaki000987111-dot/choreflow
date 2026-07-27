import { getHouseContext } from "@/lib/context";
import { addShoppingItem } from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ShoppingItemRow } from "@/components/features/shopping-item-row";
import { Plus } from "lucide-react";

export default async function ShoppingPage() {
  const { shoppingItems, members } = await getHouseContext();
  const toBuy = shoppingItems.filter((i) => !i.purchased);
  const bought = shoppingItems.filter((i) => i.purchased);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Shopping list</h1>
        <p className="text-muted mt-1">{toBuy.length} items still needed</p>
      </div>

      <Card className="p-5">
        <form action={addShoppingItem} className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[160px]">
            <Input name="name" placeholder="Item name" required />
          </div>
          <div className="w-24">
            <Input name="quantity" placeholder="Qty" defaultValue="1" />
          </div>
          <div className="w-40">
            <Select name="category" defaultValue="Other">
              <option>Groceries</option>
              <option>Cleaning</option>
              <option>Toiletries</option>
              <option>Other</option>
            </Select>
          </div>
          <div className="w-44">
            <Select name="assignedBuyerId" defaultValue="">
              <option value="">No buyer yet</option>
              {members.map((m) => (
                <option key={m.user.id} value={m.user.id}>{m.user.name}</option>
              ))}
            </Select>
          </div>
          <Button type="submit"><Plus size={16} /> Add</Button>
        </form>
      </Card>

      <div>
        <h2 className="font-semibold text-lg mb-3">To buy</h2>
        {toBuy.length === 0 ? (
          <Card className="p-6 text-sm text-muted">Nothing on the list right now.</Card>
        ) : (
          <Card><CardContent className="p-2 space-y-1">
            {toBuy.map((item) => (
              <ShoppingItemRow key={item.id} item={item} members={members} />
            ))}
          </CardContent></Card>
        )}
      </div>

      {bought.length > 0 && (
        <div>
          <h2 className="font-semibold text-lg mb-3 text-muted">Bought</h2>
          <Card><CardContent className="p-2 space-y-1">
            {bought.map((item) => (
              <ShoppingItemRow key={item.id} item={item} members={members} />
            ))}
          </CardContent></Card>
        </div>
      )}
    </div>
  );
}
