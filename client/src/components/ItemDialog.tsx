import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (name: string, price: number) => void;
  supermarketName?: string;
  initialItem?: { name: string; price: number };
  mode?: "create" | "edit";
}

export default function ItemDialog({
  open,
  onOpenChange,
  onSubmit,
  supermarketName,
  initialItem,
  mode = "create",
}: ItemDialogProps) {
  const [name, setName] = useState(initialItem?.name || "");
  const [price, setPrice] = useState(initialItem?.price.toString() || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = parseFloat(price);
    if (name.trim() && !isNaN(parsedPrice) && parsedPrice > 0) {
      onSubmit(name.trim(), parsedPrice);
      setName("");
      setPrice("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="dialog-item">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Add Item" : "Edit Item"}
            {supermarketName && ` - ${supermarketName}`}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Add a new item with its price at this supermarket."
              : "Update the item details."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="item-name">Item Name</Label>
              <Input
                id="item-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Milk, Bread, Eggs"
                data-testid="input-item-name"
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price (£)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                data-testid="input-price"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button type="submit" data-testid="button-submit">
              {mode === "create" ? "Add Item" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
