export default function SightseeingCard({ items }) {
  if (!items?.length) return null
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-2">Sightseeing</h3>
      <ul className="space-y-1 text-sm">
        {items.map((x, i) => (
          <li key={i} className="flex justify-between">
            <span>{x.name || '(no name)'} </span>
            <span className="text-gray-600">{x.kind}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
