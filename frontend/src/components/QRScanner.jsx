import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { lookupPassenger } from '../slices/passengerSlice'
import QrScanner from 'qr-scanner'

export default function QRScanner() {
  const [data, setData] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const videoRef = useRef(null)
  const scannerRef = useRef(null)
  const dispatch = useDispatch()

  useEffect(() => {
    if (videoRef.current && !scannerRef.current) {
      const qrScanner = new QrScanner(
        videoRef.current,
        (result) => {
          try {
            const payload = JSON.parse(result.data)
            setData(payload)
            if (payload.boardingBarcode) {
              dispatch(lookupPassenger(payload.boardingBarcode))
            }
          } catch (error) {
            // If not JSON, treat as plain text
            console.log('Raw QR data:', result.data)
            setData({ rawData: result.data })
          }
        },
        {
          onDecodeError: (error) => {
            // Silently handle decode errors (happens while scanning)
          },
          highlightScanRegion: true,
          highlightCodeOutline: true,
          maxScansPerSecond: 5,
        }
      )

      scannerRef.current = qrScanner
    }

    // Cleanup function
    return () => {
      if (scannerRef.current) {
        scannerRef.current.destroy()
        scannerRef.current = null
      }
    }
  }, [dispatch])

  const startScanning = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.start()
        setIsScanning(true)
      } catch (error) {
        console.error('Error starting QR scanner:', error)
      }
    }
  }

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.stop()
      setIsScanning(false)
    }
  }

  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-2">Scan Boarding Pass</h3>
      
      <div className="mb-4">
        <button
          onClick={isScanning ? stopScanning : startScanning}
          className={`px-4 py-2 rounded font-medium ${
            isScanning
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
        >
          {isScanning ? 'Stop Scanner' : 'Start Scanner'}
        </button>
      </div>

      <div className="w-80 h-80 relative">
        <video 
          ref={videoRef}
          className="w-full h-full object-cover rounded border"
          style={{ backgroundColor: '#000' }}
        />
        {!isScanning && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 rounded">
            <p className="text-white text-center">
              Click "Start Scanner" to begin scanning
            </p>
          </div>
        )}
      </div>

      {data && (
        <div className="mt-4">
          <h4 className="font-medium text-sm mb-2">Scanned Data:</h4>
          <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}