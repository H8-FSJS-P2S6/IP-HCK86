export default function PassengerCard({ passenger }) {
  if (!passenger) return null
  return (
    <div className="bg-white shadow rounded p-4">
      <div className="font-semibold">{passenger.firstName} {passenger.lastName}</div>
      <div className="text-sm text-gray-600">Seat: {passenger.seatClass}</div>
      <div className="text-sm">Flight: {passenger.Schedule?.flightNumber} → {passenger.Schedule?.destinationCity}</div>
    </div>
  )
}
