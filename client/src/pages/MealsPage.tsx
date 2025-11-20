import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import MealCard from "@/components/MealCard";
import MealDialog from "@/components/MealDialog";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Meal, Item } from "@shared/schema";

interface MealIngredient {
  itemName: string;
  quantity: number;
}

export default function MealsPage() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);

  const { data: meals = [], isLoading: loadingMeals } = useQuery<Meal[]>({
    queryKey: ["/api/meals"],
  });

  const { data: items = [] } = useQuery<Item[]>({
    queryKey: ["/api/items"],
  });

  const createMealMutation = useMutation({
    mutationFn: (data: { name: string; ingredients: MealIngredient[] }) =>
      apiRequest("POST", "/api/meals", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meals"] });
      setDialogOpen(false);
      setEditingMeal(null);
      toast({ title: "Meal created successfully" });
    },
  });

  const updateMealMutation = useMutation({
    mutationFn: ({ id, ...data }: { id: string; name: string; ingredients: MealIngredient[] }) =>
      apiRequest("PATCH", `/api/meals/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meals"] });
      setDialogOpen(false);
      setEditingMeal(null);
      toast({ title: "Meal updated successfully" });
    },
  });

  const deleteMealMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/meals/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meals"] });
      queryClient.invalidateQueries({ queryKey: ["/api/weekly-plans"] });
      toast({ title: "Meal deleted" });
    },
  });

  const handleSaveMeal = (name: string, ingredients: MealIngredient[]) => {
    if (editingMeal) {
      updateMealMutation.mutate({ id: editingMeal.id, name, ingredients });
    } else {
      createMealMutation.mutate({ name, ingredients });
    }
  };

  const handleDeleteMeal = (id: string) => {
    deleteMealMutation.mutate(id);
  };

  const uniqueItemNames = Array.from(new Set(items.map(item => item.name)));

  const calculateEstimatedCost = (meal: Meal): number => {
    let total = 0;
    for (const ingredient of meal.ingredients) {
      const matchingItems = items.filter(item => item.name === ingredient.itemName);
      if (matchingItems.length > 0) {
        const avgPrice = matchingItems.reduce((sum, item) => sum + item.price, 0) / matchingItems.length;
        total += avgPrice * ingredient.quantity;
      }
    }
    return total;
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
        <Button 
          onClick={() => {
            setEditingMeal(null);
            setDialogOpen(true);
          }} 
          data-testid="button-create-meal"
          disabled={createMealMutation.isPending}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Meal
        </Button>
      </div>

      {loadingMeals ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {meals.map((meal) => (
              <MealCard
                key={meal.id}
                id={meal.id}
                name={meal.name}
                ingredientCount={meal.ingredients.length}
                estimatedCost={calculateEstimatedCost(meal)}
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
        </>
      )}

      <MealDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingMeal(null);
        }}
        availableItems={uniqueItemNames}
        initialMeal={editingMeal ? { name: editingMeal.name, ingredients: editingMeal.ingredients } : undefined}
        mode={editingMeal ? "edit" : "create"}
        onSubmit={handleSaveMeal}
      />
    </div>
  );
}
