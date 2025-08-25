import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import PassengerCard from '../components/PassengerCard'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPassengers } from '../slices/passengerSlice'
import { useEffect } from 'react'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { list } = useSelector(s=>s.passengers)

  useEffect(()=>{ dispatch(fetchPassengers()) }, [dispatch])

  return (
    <div className="h-full grid grid-rows-[auto_1fr]">
      <Navbar />
      <div className="grid grid-cols-[15rem_1fr] h-full">
        <Sidebar />
        <div className="p-4 space-y-4 overflow-auto">
          <h2 className="text-lg font-semibold">Passengers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {list.map(p => <PassengerCard key={p.id} passenger={p} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
