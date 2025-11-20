import { Card, CardContent } from "@/components/ui/card";
import MealCard from "./MealCard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Meal {
  id: string;
  name: string;
  ingredientCount: number;
  estimatedCost?: number;
}

interface DayMeals {
  [day: string]: Meal[];
}

interface WeeklyCalendarProps {
  weekMeals: DayMeals;
  onAddMeal?: (day: string) => void;
  onRemoveMeal?: (day: string, mealId: string) => void;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function WeeklyCalendar({
  weekMeals,
  onAddMeal,
  onRemoveMeal,
}: WeeklyCalendarProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
      {DAYS.map((day) => (
        <Card key={day} data-testid={`day-${day}`}>
          <CardContent className="p-4 space-y-3">
            <h3 className="text-sm font-semibold text-center border-b pb-2">
              {day}
            </h3>
            <div className="space-y-2 min-h-[100px]">
              {weekMeals[day]?.map((meal) => (
                <MealCard
                  key={meal.id}
                  id={meal.id}
                  name={meal.name}
                  ingredientCount={meal.ingredientCount}
                  estimatedCost={meal.estimatedCost}
                  compact
                  onSelect={() => onRemoveMeal?.(day, meal.id)}
                />
              ))}
              {(!weekMeals[day] || weekMeals[day].length === 0) && (
                <div className="text-center py-4 text-muted-foreground text-xs border-2 border-dashed rounded-md">
                  No meals
                </div>
              )}
            </div>
            {onAddMeal && (
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => onAddMeal(day)}
                data-testid={`button-add-meal-${day}`}
              >
                <Plus className="h-3 w-3 mr-1" />
                Add Meal
              </Button>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
