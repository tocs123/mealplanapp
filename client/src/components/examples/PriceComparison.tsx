import PriceComparison from '../PriceComparison'

export default function PriceComparisonExample() {
  const mockComparisons = [
    {
      supermarketId: '1',
      supermarketName: 'Tesco',
      items: [
        { name: 'Milk', quantity: 2, price: 1.20 },
        { name: 'Bread', quantity: 1, price: 0.95 },
      ],
      totalCost: 3.35,
      missingItems: [],
    },
    {
      supermarketId: '2',
      supermarketName: 'Sainsburys',
      items: [
        { name: 'Milk', quantity: 2, price: 1.30 },
        { name: 'Bread', quantity: 1, price: 0.85 },
      ],
      totalCost: 3.45,
      missingItems: [],
    },
    {
      supermarketId: '3',
      supermarketName: 'ASDA',
      items: [
        { name: 'Milk', quantity: 2, price: 1.15 },
      ],
      totalCost: 2.30,
      missingItems: ['Bread', 'Eggs'],
    },
  ]

  return (
    <div className="p-6">
      <PriceComparison
        comparisons={mockComparisons}
        onSelectSupermarket={(id) => console.log('Selected:', id)}
      />
    </div>
  )
}
