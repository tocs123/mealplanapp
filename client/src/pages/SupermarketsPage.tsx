import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, ArrowLeft } from "lucide-react";
import SupermarketCard from "@/components/SupermarketCard";
import SupermarketDialog from "@/components/SupermarketDialog";
import ItemDialog from "@/components/ItemDialog";
import ItemsTable from "@/components/ItemsTable";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Supermarket, Item } from "@shared/schema";

export default function SupermarketsPage() {
  const { toast } = useToast();
  const [supermarketDialogOpen, setSupermarketDialogOpen] = useState(false);
  const [itemDialogOpen, setItemDialogOpen] = useState(false);
  const [selectedSupermarket, setSelectedSupermarket] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<{ id: string; name: string; price: number } | null>(null);

  const { data: supermarkets = [], isLoading: loadingSupermarkets } = useQuery<Supermarket[]>({
    queryKey: ["/api/supermarkets"],
  });

  const { data: allItems = [] } = useQuery<Item[]>({
    queryKey: ["/api/items"],
  });

  const { data: items = [], isLoading: loadingItems } = useQuery<Item[]>({
    queryKey: ["/api/supermarkets", selectedSupermarket, "items"],
    enabled: !!selectedSupermarket,
  });

  const createSupermarketMutation = useMutation({
    mutationFn: (name: string) => apiRequest("POST", "/api/supermarkets", { name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/supermarkets"] });
      setSupermarketDialogOpen(false);
      toast({ title: "Supermarket created successfully" });
    },
  });

  const deleteSupermarketMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/supermarkets/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/supermarkets"] });
      toast({ title: "Supermarket deleted" });
    },
  });

  const createItemMutation = useMutation({
    mutationFn: (data: { name: string; price: number; supermarketId: string }) =>
      apiRequest("POST", "/api/items", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/supermarkets", selectedSupermarket, "items"] });
      queryClient.invalidateQueries({ queryKey: ["/api/items"] });
      setItemDialogOpen(false);
      setEditingItem(null);
      toast({ title: "Item added successfully" });
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: ({ id, ...data }: { id: string; name: string; price: number }) =>
      apiRequest("PATCH", `/api/items/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/supermarkets", selectedSupermarket, "items"] });
      queryClient.invalidateQueries({ queryKey: ["/api/items"] });
      setItemDialogOpen(false);
      setEditingItem(null);
      toast({ title: "Item updated successfully" });
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/items/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/supermarkets", selectedSupermarket, "items"] });
      queryClient.invalidateQueries({ queryKey: ["/api/items"] });
      toast({ title: "Item deleted" });
    },
  });

  const handleCreateSupermarket = (name: string) => {
    createSupermarketMutation.mutate(name);
  };

  const handleDeleteSupermarket = (id: string) => {
    deleteSupermarketMutation.mutate(id);
  };

  const handleSaveItem = (name: string, price: number) => {
    if (!selectedSupermarket) return;
    
    if (editingItem) {
      updateItemMutation.mutate({ id: editingItem.id, name, price });
    } else {
      createItemMutation.mutate({ name, price, supermarketId: selectedSupermarket });
    }
  };

  const handleDeleteItem = (itemId: string) => {
    deleteItemMutation.mutate(itemId);
  };

  const currentSupermarket = supermarkets.find((s) => s.id === selectedSupermarket);
  const itemCount = (supermarketId: string) => 
    allItems.filter(i => i.supermarketId === supermarketId).length;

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
          <Button 
            onClick={() => {
              setEditingItem(null);
              setItemDialogOpen(true);
            }} 
            data-testid="button-add-item"
            disabled={createItemMutation.isPending}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>

        {loadingItems ? (
          <div className="text-center py-8 text-muted-foreground">Loading items...</div>
        ) : (
          <ItemsTable
            items={items}
            onEdit={(item) => {
              setEditingItem({ id: item.id, name: item.name, price: item.price });
              setItemDialogOpen(true);
            }}
            onDelete={handleDeleteItem}
          />
        )}

        <ItemDialog
          open={itemDialogOpen}
          onOpenChange={(open) => {
            setItemDialogOpen(open);
            if (!open) setEditingItem(null);
          }}
          supermarketName={currentSupermarket.name}
          initialItem={editingItem ? { name: editingItem.name, price: editingItem.price } : undefined}
          mode={editingItem ? "edit" : "create"}
          onSubmit={handleSaveItem}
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
          disabled={createSupermarketMutation.isPending}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Supermarket
        </Button>
      </div>

      {loadingSupermarkets ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {supermarkets.map((supermarket) => (
              <SupermarketCard
                key={supermarket.id}
                {...supermarket}
                itemCount={itemCount(supermarket.id)}
                onEdit={() => console.log("Edit:", supermarket.id)}
                onDelete={() => handleDeleteSupermarket(supermarket.id)}
                onAddItem={() => {
                  setSelectedSupermarket(supermarket.id);
                  setEditingItem(null);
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
        </>
      )}

      <SupermarketDialog
        open={supermarketDialogOpen}
        onOpenChange={setSupermarketDialogOpen}
        onSubmit={handleCreateSupermarket}
      />
    </div>
  );
}
