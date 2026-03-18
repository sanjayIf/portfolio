import { MagneticField } from '../MagneticField'

const stats = [
  { n: '19', l: 'Projects Shipped' },
  { n: '5+', l: 'VR / AR Backends' },
  { n: '3+', l: 'Years Experience' },
  { n: 'AWS', l: 'Cloud Deployed' },
]

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-label">
          <span className="label-num">01</span>
          <span className="label-text">About</span>
        </div>

        <h2 className="section-heading about-heading">
          Building the invisible layer<br />
          that makes things work.
        </h2>

        <div className="about-grid">
          <div className="about-left">
            <MagneticField />
          </div>

          <div className="about-right">
            <p className="body">
              I'm a backend developer specializing in the infrastructure behind immersive
              applications. From VR surgical training systems that process live DICOM medical
              data, to AR street art platforms tracking art across global cities — I build
              the APIs, data pipelines, and real-time systems that frontends and game engines
              depend on.
            </p>
            <p className="body">
              My primary stack is Laravel and PHP for robust REST APIs, Python for data-heavy
              processing (Pydicom, SimpleITK, NumPy), and Node.js with Socket.IO for real-time
              communication. I've deployed on AWS (EC2, S3, Route 53, CloudFront) and integrated
              with Unity, Unreal Engine, and WebGL clients.
            </p>
            <p className="body">
              Outside of backend work, I've shipped a 3D T-shirt configurator using React Three
              Fiber, built real-time video streaming with Agora.io, and designed a gynecology
              web app featuring a Unity WebGL anatomical model with role-based access for
              doctors and patients.
            </p>
          </div>
        </div>

        <div className="stats-row">
          {stats.map((s) => (
            <div key={s.l} className="stat-item">
              <span className="stat-n">{s.n}</span>
              <span className="stat-l">{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
