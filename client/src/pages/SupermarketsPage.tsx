import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, ArrowLeft } from "lucide-react";
import SupermarketCard from "@/components/SupermarketCard";
import SupermarketDialog from "@/components/SupermarketDialog";
import ItemDialog from "@/components/ItemDialog";
import ItemsTable from "@/components/ItemsTable";

// todo: remove mock functionality
const MOCK_SUPERMARKETS = [
  { id: "1", name: "Tesco", itemCount: 42 },
  { id: "2", name: "Sainsbury's", itemCount: 38 },
  { id: "3", name: "ASDA", itemCount: 35 },
];

// todo: remove mock functionality
const MOCK_ITEMS: Record<string, any[]> = {
  "1": [
    { id: "1", name: "Milk (2L)", price: 1.20 },
    { id: "2", name: "Bread (White)", price: 0.95 },
    { id: "3", name: "Eggs (12 pack)", price: 2.50 },
  ],
  "2": [],
  "3": [],
};

export default function SupermarketsPage() {
  const [supermarkets, setSupermarkets] = useState(MOCK_SUPERMARKETS); // todo: remove mock functionality
  const [items, setItems] = useState(MOCK_ITEMS); // todo: remove mock functionality
  const [supermarketDialogOpen, setSupermarketDialogOpen] = useState(false);
  const [itemDialogOpen, setItemDialogOpen] = useState(false);
  const [selectedSupermarket, setSelectedSupermarket] = useState<string | null>(null);

  const handleCreateSupermarket = (name: string) => {
    const newSupermarket = {
      id: Date.now().toString(),
      name,
      itemCount: 0,
    };
    setSupermarkets([...supermarkets, newSupermarket]);
    setItems({ ...items, [newSupermarket.id]: [] });
    setSupermarketDialogOpen(false);
    console.log("Created supermarket:", name);
  };

  const handleDeleteSupermarket = (id: string) => {
    setSupermarkets(supermarkets.filter((s) => s.id !== id));
    const newItems = { ...items };
    delete newItems[id];
    setItems(newItems);
    console.log("Deleted supermarket:", id);
  };

  const handleAddItem = (name: string, price: number) => {
    if (!selectedSupermarket) return;
    const newItem = {
      id: Date.now().toString(),
      name,
      price,
    };
    setItems({
      ...items,
      [selectedSupermarket]: [...(items[selectedSupermarket] || []), newItem],
    });
    setSupermarkets(
      supermarkets.map((s) =>
        s.id === selectedSupermarket
          ? { ...s, itemCount: (items[selectedSupermarket]?.length || 0) + 1 }
          : s
      )
    );
    setItemDialogOpen(false);
    console.log("Added item:", { name, price });
  };

  const handleDeleteItem = (itemId: string) => {
    if (!selectedSupermarket) return;
    setItems({
      ...items,
      [selectedSupermarket]: items[selectedSupermarket].filter((i) => i.id !== itemId),
    });
    setSupermarkets(
      supermarkets.map((s) =>
        s.id === selectedSupermarket ? { ...s, itemCount: s.itemCount - 1 } : s
      )
    );
    console.log("Deleted item:", itemId);
  };

  const currentSupermarket = supermarkets.find((s) => s.id === selectedSupermarket);

  if (selectedSupermarket && currentSupermarket) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSelectedSupermarket(null)}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{currentSupermarket.name}</h1>
            <p className="text-muted-foreground mt-1">
              Manage items and prices for this supermarket
            </p>
          </div>
          <Button onClick={() => setItemDialogOpen(true)} data-testid="button-add-item">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>

        <ItemsTable
          items={items[selectedSupermarket] || []}
          onEdit={(item) => console.log("Edit item:", item)}
          onDelete={handleDeleteItem}
        />

        <ItemDialog
          open={itemDialogOpen}
          onOpenChange={setItemDialogOpen}
          supermarketName={currentSupermarket.name}
          onSubmit={handleAddItem}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Supermarkets</h1>
          <p className="text-muted-foreground mt-1">
            Manage supermarkets and their item prices
          </p>
        </div>
        <Button
          onClick={() => setSupermarketDialogOpen(true)}
          data-testid="button-create-supermarket"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Supermarket
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {supermarkets.map((supermarket) => (
          <SupermarketCard
            key={supermarket.id}
            {...supermarket}
            onEdit={() => console.log("Edit:", supermarket.id)}
            onDelete={() => handleDeleteSupermarket(supermarket.id)}
            onAddItem={() => {
              setSelectedSupermarket(supermarket.id);
              setItemDialogOpen(true);
            }}
          />
        ))}
      </div>

      {supermarkets.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No supermarkets yet. Add your first supermarket to get started!</p>
        </div>
      )}

      <SupermarketDialog
        open={supermarketDialogOpen}
        onOpenChange={setSupermarketDialogOpen}
        onSubmit={handleCreateSupermarket}
      />
    </div>
  );
}
