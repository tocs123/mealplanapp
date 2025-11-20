import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  pricePerUnit: number;
  totalPrice: number;
  checked?: boolean;
}

interface ShoppingListProps {
  items: ShoppingListItem[];
  onToggleItem?: (id: string) => void;
}

export default function ShoppingList({ items, onToggleItem }: ShoppingListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No items in your shopping list yet.</p>
        <p className="text-sm mt-1">Add meals to your weekly plan to generate a list.</p>
      </div>
    );
  }

  const totalCost = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 bg-muted rounded-md">
        <div>
          <h3 className="text-sm font-medium">Total Items</h3>
          <p className="text-2xl font-bold">{items.length}</p>
        </div>
        <div className="text-right">
          <h3 className="text-sm font-medium">Total Cost</h3>
          <p className="text-2xl font-mono font-bold text-primary">
            £{totalCost.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12"></TableHead>
              <TableHead>Item</TableHead>
              <TableHead className="text-center">Quantity</TableHead>
              <TableHead className="text-right">Price/Unit</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow
                key={item.id}
                className={item.checked ? "opacity-50" : ""}
                data-testid={`row-shopping-item-${item.id}`}
              >
                <TableCell>
                  <Checkbox
                    checked={item.checked}
                    onCheckedChange={() => onToggleItem?.(item.id)}
                    data-testid={`checkbox-${item.id}`}
                  />
                </TableCell>
                <TableCell className={item.checked ? "line-through" : "font-medium"}>
                  {item.name}
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="secondary">{item.quantity}</Badge>
                </TableCell>
                <TableCell className="text-right font-mono">
                  £{item.pricePerUnit.toFixed(2)}
                </TableCell>
                <TableCell className="text-right font-mono font-semibold">
                  £{item.totalPrice.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
