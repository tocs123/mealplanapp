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
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface MealIngredient {
  itemName: string;
  quantity: number;
}

interface MealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (name: string, ingredients: MealIngredient[]) => void;
  availableItems?: string[];
  initialMeal?: { name: string; ingredients: MealIngredient[] };
  mode?: "create" | "edit";
}

export default function MealDialog({
  open,
  onOpenChange,
  onSubmit,
  availableItems = [],
  initialMeal,
  mode = "create",
}: MealDialogProps) {
  const [name, setName] = useState(initialMeal?.name || "");
  const [ingredients, setIngredients] = useState<MealIngredient[]>(
    initialMeal?.ingredients || []
  );
  const [selectedItem, setSelectedItem] = useState("");
  const [quantity, setQuantity] = useState("1");

  const handleAddIngredient = () => {
    if (selectedItem && quantity && parseFloat(quantity) > 0) {
      setIngredients([
        ...ingredients,
        { itemName: selectedItem, quantity: parseFloat(quantity) },
      ]);
      setSelectedItem("");
      setQuantity("1");
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && ingredients.length > 0) {
      onSubmit(name.trim(), ingredients);
      setName("");
      setIngredients([]);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl" data-testid="dialog-meal">
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Create Meal" : "Edit Meal"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Create a new meal with ingredients."
              : "Update the meal details."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="meal-name">Meal Name</Label>
              <Input
                id="meal-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Spaghetti Carbonara"
                data-testid="input-meal-name"
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <Label>Ingredients</Label>
              <div className="flex gap-2">
                <Select value={selectedItem} onValueChange={setSelectedItem}>
                  <SelectTrigger className="flex-1" data-testid="select-item">
                    <SelectValue placeholder="Select item" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableItems.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Qty"
                  className="w-24"
                  data-testid="input-quantity"
                />
                <Button
                  type="button"
                  onClick={handleAddIngredient}
                  variant="outline"
                  data-testid="button-add-ingredient"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {ingredients.length > 0 && (
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Added Ingredients ({ingredients.length})
                </Label>
                <div className="flex flex-wrap gap-2">
                  {ingredients.map((ing, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="gap-1"
                      data-testid={`badge-ingredient-${index}`}
                    >
                      {ing.itemName} x{ing.quantity}
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(index)}
                        className="ml-1 hover-elevate active-elevate-2 rounded-full"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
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
            <Button
              type="submit"
              disabled={!name.trim() || ingredients.length === 0}
              data-testid="button-submit"
            >
              {mode === "create" ? "Create Meal" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
