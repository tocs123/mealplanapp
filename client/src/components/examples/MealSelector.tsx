import { useState } from 'react'
import MealSelector from '../MealSelector'
import { Button } from '@/components/ui/button'

export default function MealSelectorExample() {
  const [open, setOpen] = useState(false)

  const mockMeals = [
    { id: '1', name: 'Spaghetti Carbonara', ingredientCount: 8, estimatedCost: 12.45 },
    { id: '2', name: 'Chicken Curry', ingredientCount: 12, estimatedCost: 15.80 },
    { id: '3', name: 'Fish & Chips', ingredientCount: 5, estimatedCost: 9.99 },
    { id: '4', name: 'Roast Dinner', ingredientCount: 15, estimatedCost: 22.50 },
  ]

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Meal Selector</Button>
      <MealSelector
        open={open}
        onOpenChange={setOpen}
        meals={mockMeals}
        day="Monday"
        onSelectMeal={(meal) => console.log('Selected:', meal)}
      />
    </div>
  )
}
