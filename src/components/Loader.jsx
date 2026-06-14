import { useState, useEffect } from 'react'

export function Loader({ onDone }) {
  const [fill, setFill] = useState(false)
  const [done, setDone] = useState(false)
  const [label, setLabel] = useState('booting')

  useEffect(() => {
    const a = requestAnimationFrame(() => setFill(true))
    const t1 = setTimeout(() => setLabel('ready'), 1300)
    const t2 = setTimeout(() => {
      setDone(true)
      setTimeout(onDone, 500)
    }, 1750)
    return () => { cancelAnimationFrame(a); clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  return (
    <div className={`loader ${done ? 'done' : ''}`}>
      <div className="loader-tag">$ <b>{label}</b><span className="caret">_</span></div>
      <div className="loader-bar"><span className={fill ? 'fill' : ''} /></div>
    </div>
  )
}
