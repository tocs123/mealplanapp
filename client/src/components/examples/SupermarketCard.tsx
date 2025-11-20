import SupermarketCard from '../SupermarketCard'

export default function SupermarketCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <SupermarketCard
        id="1"
        name="Tesco"
        itemCount={42}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
        onAddItem={() => console.log('Add item clicked')}
      />
    </div>
  )
}
