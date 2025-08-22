import { useRef } from 'react'

export default function useAudioPlayer() {
  const audioRef = useRef(new Audio())
  function playBase64(base64, contentType='audio/mpeg') {
    const src = `data:${contentType};base64,${base64}`
    audioRef.current.src = src
    audioRef.current.play()
  }
  return { playBase64 }
}
