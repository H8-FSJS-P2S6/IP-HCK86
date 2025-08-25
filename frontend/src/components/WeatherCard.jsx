export default function WeatherCard({ data }) {
  if (!data) return null
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-2">Weather • {data.city}</h3>
      <ul className="space-y-1 text-sm">
        {data.list?.map((x, i) => (
          <li key={i} className="flex justify-between">
            <span>{new Date(x.dt*1000).toLocaleString()}</span>
            <span>{x.temp}°C • {x.weather}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
