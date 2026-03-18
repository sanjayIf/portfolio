import { useState, useEffect } from 'react'

export function Loader({ onDone }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setDone(true)
      setTimeout(onDone, 800)
    }, 1800)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className={`loader ${done ? 'done' : ''}`}>
      <div className="loader-name">Sanjay Pateliya</div>
      <div className="loader-bar">
        <div className="loader-fill" />
      </div>
    </div>
  )
}
