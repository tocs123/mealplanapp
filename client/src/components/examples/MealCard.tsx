import MealCard from '../MealCard'

export default function MealCardExample() {
  return (
    <div className="p-6 space-y-4">
      <div className="max-w-sm">
        <h3 className="text-sm font-medium mb-2">Full Card</h3>
        <MealCard
          id="1"
          name="Spaghetti Carbonara"
          ingredientCount={8}
          estimatedCost={12.45}
          onEdit={() => console.log('Edit clicked')}
          onDelete={() => console.log('Delete clicked')}
        />
      </div>
      <div className="max-w-sm">
        <h3 className="text-sm font-medium mb-2">Compact Card</h3>
        <MealCard
          id="2"
          name="Chicken Curry"
          ingredientCount={12}
          estimatedCost={15.80}
          compact
          onSelect={() => console.log('Selected')}
        />
      </div>
    </div>
  )
}
