import { useState } from 'react'
import MealDialog from '../MealDialog'
import { Button } from '@/components/ui/button'

export default function MealDialogExample() {
  const [open, setOpen] = useState(false)

  const mockItems = ['Pasta', 'Tomatoes', 'Garlic', 'Olive Oil', 'Basil', 'Cheese']

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <MealDialog
        open={open}
        onOpenChange={setOpen}
        availableItems={mockItems}
        onSubmit={(name, ingredients) => {
          console.log('Submitted:', { name, ingredients })
          setOpen(false)
        }}
      />
    </div>
  )
}
