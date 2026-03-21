import { useState, useEffect } from 'react'

export function Loader({ onDone }) {
  const [expanding, setExpanding] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const start = requestAnimationFrame(() => setExpanding(true))
    const t = setTimeout(() => {
      setDone(true)
      setTimeout(onDone, 500)
    }, 1400)
    return () => { cancelAnimationFrame(start); clearTimeout(t) }
  }, [onDone])

  return (
    <div className={`loader ${done ? 'done' : ''}`}>
      <div className={`loader-line ${expanding ? 'expanding' : ''}`} />
    </div>
  )
}
