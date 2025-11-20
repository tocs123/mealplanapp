import { useState } from "react";
import WeeklyCalendar from "@/components/WeeklyCalendar";
import MealSelector from "@/components/MealSelector";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, DollarSign } from "lucide-react";

// todo: remove mock functionality
const MOCK_MEALS = [
  { id: "1", name: "Spaghetti Carbonara", ingredientCount: 8, estimatedCost: 12.45 },
  { id: "2", name: "Chicken Curry", ingredientCount: 12, estimatedCost: 15.80 },
  { id: "3", name: "Fish & Chips", ingredientCount: 5, estimatedCost: 9.99 },
  { id: "4", name: "Roast Dinner", ingredientCount: 15, estimatedCost: 22.50 },
  { id: "5", name: "Vegetable Stir Fry", ingredientCount: 10, estimatedCost: 8.50 },
];

// todo: remove mock functionality
const INITIAL_WEEK: any = {
  Monday: [MOCK_MEALS[0]],
  Tuesday: [],
  Wednesday: [MOCK_MEALS[1]],
  Thursday: [],
  Friday: [MOCK_MEALS[2]],
  Saturday: [],
  Sunday: [MOCK_MEALS[3]],
};

export default function WeeklyPlanPage() {
  const [weekMeals, setWeekMeals] = useState(INITIAL_WEEK); // todo: remove mock functionality
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const handleAddMeal = (day: string) => {
    setSelectedDay(day);
    setSelectorOpen(true);
  };

  const handleSelectMeal = (meal: any) => {
    if (!selectedDay) return;
    setWeekMeals({
      ...weekMeals,
      [selectedDay]: [...(weekMeals[selectedDay] || []), meal],
    });
    console.log("Added meal to", selectedDay, meal);
  };

  const handleRemoveMeal = (day: string, mealId: string) => {
    setWeekMeals({
      ...weekMeals,
      [day]: weekMeals[day].filter((m: any) => m.id !== mealId),
    });
    console.log("Removed meal", mealId, "from", day);
  };

  const totalMeals = Object.values(weekMeals).flat().length;
  const totalCost = Object.values(weekMeals)
    .flat()
    .reduce((sum: number, meal: any) => sum + (meal.estimatedCost || 0), 0);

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
        meals={MOCK_MEALS} // todo: remove mock functionality
        day={selectedDay || undefined}
        onSelectMeal={handleSelectMeal}
      />
    </div>
  );
}
