import { useState } from 'react'
import ShoppingList from '../ShoppingList'

export default function ShoppingListExample() {
  const [items, setItems] = useState([
    { id: '1', name: 'Milk (2L)', quantity: 2, pricePerUnit: 1.20, totalPrice: 2.40, checked: false },
    { id: '2', name: 'Bread', quantity: 1, pricePerUnit: 0.95, totalPrice: 0.95, checked: false },
    { id: '3', name: 'Eggs (12)', quantity: 1, pricePerUnit: 2.50, totalPrice: 2.50, checked: true },
    { id: '4', name: 'Chicken Breast', quantity: 3, pricePerUnit: 4.99, totalPrice: 14.97, checked: false },
  ])

  const handleToggle = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ))
  }

  return (
    <div className="p-6 max-w-4xl">
      <ShoppingList items={items} onToggleItem={handleToggle} />
    </div>
  )
}
