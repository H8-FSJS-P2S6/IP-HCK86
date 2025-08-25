export default function DiningCard({ items }) {
  if (!items?.length) return null
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-2">Dining • Affordable/Street Food</h3>
      <ul className="space-y-1 text-sm">
        {items.map((x, i) => (
          <li key={i} className="flex justify-between">
            <span>{x.name}</span>
            <span className="text-gray-600">{x.category}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
