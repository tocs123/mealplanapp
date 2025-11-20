import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ShoppingList from "@/components/ShoppingList";
import PriceComparison from "@/components/PriceComparison";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number;
  pricePerUnit: number;
  totalPrice: number;
  checked?: boolean;
}

interface SupermarketComparison {
  supermarketId: string;
  supermarketName: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    totalPrice: number;
  }>;
  totalCost: number;
  missingItems: string[];
}

interface ShoppingListResponse {
  shoppingList: ShoppingListItem[];
  comparisons: SupermarketComparison[];
}

export default function ShoppingListPage() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const { data, isLoading } = useQuery<ShoppingListResponse>({
    queryKey: ["/api/shopping-list"],
  });

  const handleToggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const items = (data?.shoppingList || []).map(item => ({
    ...item,
    checked: checkedItems.has(item.id),
  }));

  const comparisons = data?.comparisons || [];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Shopping List</h1>
          <p className="text-muted-foreground mt-1">
            View your consolidated shopping list and compare prices
          </p>
        </div>
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Shopping List</h1>
        <p className="text-muted-foreground mt-1">
          View your consolidated shopping list and compare prices
        </p>
      </div>

      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="list" data-testid="tab-list">Shopping List</TabsTrigger>
          <TabsTrigger value="compare" data-testid="tab-compare">Compare Prices</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-6">
          <ShoppingList items={items} onToggleItem={handleToggleItem} />
        </TabsContent>

        <TabsContent value="compare" className="mt-6">
          <PriceComparison
            comparisons={comparisons}
            onSelectSupermarket={(id) => console.log("Selected supermarket:", id)}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
