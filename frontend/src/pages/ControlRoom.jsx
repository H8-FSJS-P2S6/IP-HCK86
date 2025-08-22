import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import QRScanner from '../components/QRScanner'
import PassengerCard from '../components/PassengerCard'
import WeatherCard from '../components/WeatherCard'
import DiningCard from '../components/DiningCard'
import SightseeingCard from '../components/SightseeingCard'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useRef, useState } from 'react'
import { getWeather, getDining, getSightseeing } from '../slices/externalSlice'
import useAudioPlayer from '../hooks/useAudioPlayer'
import api from '../api/axios'

export default function ControlRoom() {
  const videoRef = useRef(null)
  const dispatch = useDispatch()
  const { current } = useSelector(s=>s.passengers)
  const external = useSelector(s=>s.external)
  const { playBase64 } = useAudioPlayer()
  const [recording, setRecording] = useState(false)
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])

  useEffect(()=>{
    // open camera & mic
    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then(stream => {
      if (videoRef.current) videoRef.current.srcObject = stream
    })
  }, [])

  useEffect(()=>{
    if (current?.Schedule?.destinationCity) {
      dispatch(getWeather(current.Schedule.destinationCity))
      dispatch(getDining(current.Schedule.destinationCity))
      dispatch(getSightseeing(current.Schedule.destinationCity))
      greet(current)
    }
  }, [current])

  async function greet(p) {
    const text = `Welcome ${p.firstName} ${p.lastName}. We have your destination information ready. Ask me about weather, sightseeing, or dining.`
    const { data } = await api.post('/ai/tts', { text })
    playBase64(data.base64Audio, data.contentType)
  }

  async function toggleRecord() {
    if (!recording) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      mediaRecorderRef.current = mr
      audioChunksRef.current = []
      mr.ondataavailable = e => audioChunksRef.current.push(e.data)
      mr.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const form = new FormData()
        form.append('audio', blob, 'speech.webm')
        const { data } = await api.post('/ai/stt', form, { headers: { 'Content-Type': 'multipart/form-data' } })
        // For demo, echo back
        const tts = await api.post('/ai/tts', { text: `You said: ${data.text}` })
        playBase64(tts.data.base64Audio, tts.data.contentType)
      }
      mr.start()
      setRecording(true)
    } else {
      mediaRecorderRef.current?.stop()
      setRecording(false)
    }
  }

  return (
    <div className="h-full grid grid-rows-[auto_1fr]">
      <Navbar />
      <div className="grid grid-cols-[15rem_1fr] h-full">
        <Sidebar />
        <div className="p-4 space-y-4 overflow-auto">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <video ref={videoRef} autoPlay playsInline className="w-full rounded shadow" />
              <button onClick={toggleRecord} className={"px-4 py-2 rounded text-white " + (recording?'bg-red-600':'bg-emerald-600')}>
                {recording? 'Stop & Transcribe' : 'Start Recording'}
              </button>
              <QRScanner />
            </div>
            <div className="space-y-4">
              <PassengerCard passenger={current} />
              <WeatherCard data={external.weather} />
              <SightseeingCard items={external.sightseeing} />
              <DiningCard items={external.dining} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
