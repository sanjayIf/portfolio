export function Loader({ ready }) {
  return (
    <div className={`loader-screen ${ready ? 'fade-out' : ''}`}>
      <div className="loader-text">SANJAY PATELIYA</div>
      <div className="loader-bar-track">
        <div className="loader-bar-fill" style={{ width: ready ? '100%' : '60%' }} />
      </div>
    </div>
  )
}
