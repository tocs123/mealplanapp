import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import WeeklyCalendar from "@/components/WeeklyCalendar";
import MealSelector from "@/components/MealSelector";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, DollarSign } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Meal, WeeklyPlan, Item } from "@shared/schema";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function WeeklyPlanPage() {
  const { toast } = useToast();
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const { data: meals = [] } = useQuery<Meal[]>({
    queryKey: ["/api/meals"],
  });

  const { data: weeklyPlans = [] } = useQuery<WeeklyPlan[]>({
    queryKey: ["/api/weekly-plans"],
  });

  const { data: items = [] } = useQuery<Item[]>({
    queryKey: ["/api/items"],
  });

  const addPlanMutation = useMutation({
    mutationFn: (data: { day: string; mealId: string }) =>
      apiRequest("POST", "/api/weekly-plans", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/weekly-plans"] });
      toast({ title: "Meal added to weekly plan" });
    },
  });

  const deletePlanMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/weekly-plans/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/weekly-plans"] });
      toast({ title: "Meal removed from plan" });
    },
  });

  const handleAddMeal = (day: string) => {
    setSelectedDay(day);
    setSelectorOpen(true);
  };

  const handleSelectMeal = (meal: Meal) => {
    if (!selectedDay) return;
    addPlanMutation.mutate({ day: selectedDay, mealId: meal.id });
  };

  const handleRemoveMeal = (day: string, mealId: string) => {
    const plan = weeklyPlans.find(p => p.day === day && p.mealId === mealId);
    if (plan) {
      deletePlanMutation.mutate(plan.id);
    }
  };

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

  const weekMeals = DAYS.reduce((acc, day) => {
    const dayPlans = weeklyPlans.filter(p => p.day === day);
    acc[day] = dayPlans.map(plan => {
      const meal = meals.find(m => m.id === plan.mealId);
      return meal ? {
        id: meal.id,
        name: meal.name,
        ingredientCount: meal.ingredients.length,
        estimatedCost: calculateEstimatedCost(meal),
      } : null;
    }).filter(Boolean) as any[];
    return acc;
  }, {} as Record<string, any[]>);

  const totalMeals = weeklyPlans.length;
  const totalCost = weeklyPlans.reduce((sum, plan) => {
    const meal = meals.find(m => m.id === plan.mealId);
    return sum + (meal ? calculateEstimatedCost(meal) : 0);
  }, 0);

  const mealsWithCosts = meals.map(meal => ({
    ...meal,
    ingredientCount: meal.ingredients.length,
    estimatedCost: calculateEstimatedCost(meal),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Weekly Plan</h1>
        <p className="text-muted-foreground mt-1">
          Plan your meals for the week
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-md">
                <CalendarDays className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Meals</p>
                <p className="text-2xl font-bold" data-testid="text-total-meals">
                  {totalMeals}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-md">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Cost</p>
                <p className="text-2xl font-mono font-bold text-primary" data-testid="text-total-cost">
                  £{totalCost.toFixed(2)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <WeeklyCalendar
        weekMeals={weekMeals}
        onAddMeal={handleAddMeal}
        onRemoveMeal={handleRemoveMeal}
      />

      <MealSelector
        open={selectorOpen}
        onOpenChange={setSelectorOpen}
        meals={mealsWithCosts as any}
        day={selectedDay || undefined}
        onSelectMeal={handleSelectMeal as any}
      />
    </div>
  );
}
