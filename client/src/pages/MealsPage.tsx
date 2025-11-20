import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import MealCard from "@/components/MealCard";
import MealDialog from "@/components/MealDialog";

// todo: remove mock functionality
const MOCK_MEALS = [
  { id: "1", name: "Spaghetti Carbonara", ingredientCount: 8, estimatedCost: 12.45 },
  { id: "2", name: "Chicken Curry", ingredientCount: 12, estimatedCost: 15.80 },
  { id: "3", name: "Fish & Chips", ingredientCount: 5, estimatedCost: 9.99 },
  { id: "4", name: "Roast Dinner", ingredientCount: 15, estimatedCost: 22.50 },
  { id: "5", name: "Vegetable Stir Fry", ingredientCount: 10, estimatedCost: 8.50 },
];

// todo: remove mock functionality
const MOCK_ITEMS = [
  "Pasta", "Eggs", "Bacon", "Parmesan", "Chicken", "Rice", "Curry Paste",
  "Coconut Milk", "Fish", "Potatoes", "Peas", "Beef", "Carrots", "Broccoli"
];

export default function MealsPage() {
  const [meals, setMeals] = useState(MOCK_MEALS); // todo: remove mock functionality
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState<typeof MOCK_MEALS[0] | null>(null);

  const handleCreateMeal = (name: string, ingredients: any[]) => {
    const newMeal = {
      id: Date.now().toString(),
      name,
      ingredientCount: ingredients.length,
      estimatedCost: Math.random() * 20 + 5, // todo: remove mock functionality
    };
    setMeals([...meals, newMeal]);
    console.log("Created meal:", { name, ingredients });
  };

  const handleDeleteMeal = (id: string) => {
    setMeals(meals.filter((m) => m.id !== id));
    console.log("Deleted meal:", id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Meals</h1>
          <p className="text-muted-foreground mt-1">
            Create and manage your custom meals
          </p>
        </div>
        <Button onClick={() => setDialogOpen(true)} data-testid="button-create-meal">
          <Plus className="h-4 w-4 mr-2" />
          Create Meal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meals.map((meal) => (
          <MealCard
            key={meal.id}
            {...meal}
            onEdit={() => {
              setEditingMeal(meal);
              setDialogOpen(true);
            }}
            onDelete={() => handleDeleteMeal(meal.id)}
          />
        ))}
      </div>

      {meals.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No meals yet. Create your first meal to get started!</p>
        </div>
      )}

      <MealDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingMeal(null);
        }}
        availableItems={MOCK_ITEMS} // todo: remove mock functionality
        onSubmit={handleCreateMeal}
        mode={editingMeal ? "edit" : "create"}
      />
    </div>
  );
}
