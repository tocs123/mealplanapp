import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import MealCard from "./MealCard";
import { Search } from "lucide-react";

interface Meal {
  id: string;
  name: string;
  ingredientCount: number;
  estimatedCost?: number;
}

interface MealSelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  meals: Meal[];
  onSelectMeal: (meal: Meal) => void;
  day?: string;
}

export default function MealSelector({
  open,
  onOpenChange,
  meals,
  onSelectMeal,
  day,
}: MealSelectorProps) {
  const [search, setSearch] = useState("");

  const filteredMeals = meals.filter((meal) =>
    meal.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh]" data-testid="dialog-meal-selector">
        <DialogHeader>
          <DialogTitle>Select Meal{day ? ` for ${day}` : ""}</DialogTitle>
          <DialogDescription>
            Choose a meal to add to your weekly plan.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search meals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-testid="input-search-meals"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
            {filteredMeals.map((meal) => (
              <div key={meal.id} onClick={() => {
                onSelectMeal(meal);
                onOpenChange(false);
              }}>
                <MealCard
                  id={meal.id}
                  name={meal.name}
                  ingredientCount={meal.ingredientCount}
                  estimatedCost={meal.estimatedCost}
                  compact
                  onSelect={() => {}}
                />
              </div>
            ))}
            {filteredMeals.length === 0 && (
              <div className="col-span-2 text-center py-8 text-muted-foreground">
                No meals found
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
