import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ControlRoom from './pages/ControlRoom'
import NotFound from './pages/NotFound'
import { useSelector } from 'react-redux'

export default function App() {
  const { token } = useSelector(s => s.auth)
  return (
    <Routes>
      <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
      <Route path="/control" element={token ? <ControlRoom /> : <Navigate to="/" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
