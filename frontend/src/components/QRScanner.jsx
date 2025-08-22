import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { lookupPassenger } from '../slices/passengerSlice'
import { QrReader } from 'react-qr-reader'

export default function QRScanner() {
  const [data, setData] = useState(null)
  const dispatch = useDispatch()

  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-2">Scan Boarding Pass</h3>
      <div className="w-80 h-80">
        <QrReader
          constraints={{ facingMode: 'environment' }}
          onResult={(result, error) => {
            if (!!result) {
              try {
                const payload = JSON.parse(result.getText())
                setData(payload)
                if (payload.boardingBarcode) dispatch(lookupPassenger(payload.boardingBarcode))
              } catch {}
            }
          }}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
      {data && <pre className="text-xs mt-2">{JSON.stringify(data, null, 2)}</pre>}
    </div>
  )
}
