import { Link } from 'react-router-dom'
export default function Sidebar() {
  return (
    <aside className="w-60 bg-white border-r h-full p-4 space-y-2">
      <Link to="/dashboard" className="block px-3 py-2 rounded hover:bg-gray-100">Dashboard</Link>
      <Link to="/control" className="block px-3 py-2 rounded hover:bg-gray-100">Control Room</Link>
    </aside>
  )
}
