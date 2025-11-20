import { useState } from "react";
import ShoppingList from "@/components/ShoppingList";
import PriceComparison from "@/components/PriceComparison";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// todo: remove mock functionality
const MOCK_SHOPPING_ITEMS = [
  { id: "1", name: "Milk (2L)", quantity: 2, pricePerUnit: 1.20, totalPrice: 2.40, checked: false },
  { id: "2", name: "Bread (White)", quantity: 3, pricePerUnit: 0.95, totalPrice: 2.85, checked: false },
  { id: "3", name: "Eggs (12 pack)", quantity: 1, pricePerUnit: 2.50, totalPrice: 2.50, checked: false },
  { id: "4", name: "Chicken Breast (500g)", quantity: 2, pricePerUnit: 4.99, totalPrice: 9.98, checked: false },
  { id: "5", name: "Pasta (500g)", quantity: 2, pricePerUnit: 0.85, totalPrice: 1.70, checked: false },
];

// todo: remove mock functionality
const MOCK_COMPARISONS = [
  {
    supermarketId: "1",
    supermarketName: "Tesco",
    items: MOCK_SHOPPING_ITEMS.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.pricePerUnit,
    })),
    totalCost: 19.43,
    missingItems: [],
  },
  {
    supermarketId: "2",
    supermarketName: "Sainsbury's",
    items: MOCK_SHOPPING_ITEMS.slice(0, 4).map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.pricePerUnit + 0.10,
    })),
    totalCost: 17.93,
    missingItems: ["Pasta (500g)"],
  },
  {
    supermarketId: "3",
    supermarketName: "ASDA",
    items: MOCK_SHOPPING_ITEMS.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.pricePerUnit - 0.05,
    })),
    totalCost: 18.18,
    missingItems: [],
  },
];

export default function ShoppingListPage() {
  const [items, setItems] = useState(MOCK_SHOPPING_ITEMS); // todo: remove mock functionality

  const handleToggleItem = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
    console.log("Toggled item:", id);
  };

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
            comparisons={MOCK_COMPARISONS} // todo: remove mock functionality
            onSelectSupermarket={(id) => console.log("Selected supermarket:", id)}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
