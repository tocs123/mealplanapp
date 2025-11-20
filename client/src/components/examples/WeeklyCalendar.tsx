import WeeklyCalendar from '../WeeklyCalendar'

export default function WeeklyCalendarExample() {
  const mockWeekMeals = {
    Monday: [
      { id: '1', name: 'Spaghetti Carbonara', ingredientCount: 8, estimatedCost: 12.45 },
    ],
    Tuesday: [],
    Wednesday: [
      { id: '2', name: 'Chicken Curry', ingredientCount: 12, estimatedCost: 15.80 },
    ],
    Thursday: [],
    Friday: [
      { id: '3', name: 'Fish & Chips', ingredientCount: 5, estimatedCost: 9.99 },
    ],
    Saturday: [],
    Sunday: [
      { id: '4', name: 'Roast Dinner', ingredientCount: 15, estimatedCost: 22.50 },
    ],
  }

  return (
    <div className="p-6">
      <WeeklyCalendar
        weekMeals={mockWeekMeals}
        onAddMeal={(day) => console.log('Add meal to', day)}
        onRemoveMeal={(day, mealId) => console.log('Remove meal', mealId, 'from', day)}
      />
    </div>
  )
}
