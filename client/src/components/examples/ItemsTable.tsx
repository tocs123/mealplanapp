import ItemsTable from '../ItemsTable'

export default function ItemsTableExample() {
  const mockItems = [
    { id: '1', name: 'Milk (2L)', price: 1.20 },
    { id: '2', name: 'Bread (White)', price: 0.95 },
    { id: '3', name: 'Eggs (12 pack)', price: 2.50 },
    { id: '4', name: 'Chicken Breast (500g)', price: 4.99 },
  ]

  return (
    <div className="p-6 max-w-2xl">
      <ItemsTable
        items={mockItems}
        onEdit={(item) => console.log('Edit:', item)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  )
}
