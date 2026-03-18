export function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <div className="section-label">01 — ABOUT</div>
        <div className="about-grid">
          <div className="about-text">
            <h2 className="section-title">Building the invisible layer<br />that makes things work.</h2>
            <p className="section-body">
              I'm a backend developer who specializes in powering immersive
              experiences. From VR surgical training apps to AR street art
              platforms, I build the APIs, data pipelines, and real-time
              infrastructure that frontends and game engines depend on.
            </p>
            <p className="section-body">
              My stack centers on Laravel and PHP for robust APIs, Python for
              data processing (DICOM medical imaging, file conversion), and
              Node.js for real-time systems. I've deployed on AWS and
              integrated with Unity, Unreal, and WebGL.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">19</div>
              <div className="stat-label">Projects Shipped</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">VR/AR Backends</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3</div>
              <div className="stat-label">Core Languages</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">AWS</div>
              <div className="stat-label">Cloud Deployed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
