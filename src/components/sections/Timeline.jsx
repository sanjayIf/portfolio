const entries = [
  {
    year: '2021',
    role: 'Backend Developer',
    place: 'Invisible Fiction',
    desc: 'Started with Laravel and PHP. Shipped the backend for Behind The Wall — an AR street art app with Vuforia tracking, DeepL multilingual support, and Google Maps zone management across global cities.',
    tech: ['Laravel', 'Yii2', 'Vuforia', 'DeepL', 'MySQL'],
  },
  {
    year: '2022',
    role: 'Backend Developer',
    place: 'Invisible Fiction',
    desc: 'Shipped Fiction Mech (Unity VR mechanical simulation) and Fiction OT (VR surgical training app). For Fiction OT, integrated Python-based DICOM processing — generating axial, coronal, and sagittal image slices from CT, MRI, and X-ray data used in live operating theatres.',
    tech: ['Laravel', 'Python', 'Pydicom', 'SimpleITK', 'Agora.io'],
  },
  {
    year: '2023',
    role: 'Full Stack Developer',
    place: 'Multiple Projects',
    desc: 'JADAI medical platform deployed on AWS EC2 with a Unity WebGL anatomical model and role-based access. Built a real-time WebSocket cursor tracker, a React chat app with Socket.IO, and a web-based streaming app for broadcasting Unity simulations to remote VR devices.',
    tech: ['React', 'Node.js', 'Socket.IO', 'AWS EC2', 'JWT'],
  },
  {
    year: '2024',
    role: 'Backend + 3D',
    place: 'Freelance & Invisible Fiction',
    desc: 'Built the T-Shirt 3D configurator with React Three Fiber. EzSales CRM with AI speech-to-text call analysis. Fiction Archwiz (Unreal-based) with JWT + Spatie roles. Charotar Snacks website deployed to S3 + CloudFront. IICP pharmacy stock management system.',
    tech: ['React Three Fiber', 'Laravel Spatie', 'AWS S3', 'CloudFront', 'Alpine.js'],
  },
  {
    year: 'Now',
    role: 'Backend Developer',
    place: 'Ongoing',
    desc: 'Designing the backend for a gesture-controlled gaming console — session tracking, player profiles, high scores, subscription tiers, and distributor management.',
    tech: ['Laravel', 'SQLite'],
  },
]

export function TimelineSection() {
  return (
    <section id="timeline" className="section section-alt">
      <div className="container">
        <div className="section-label">
          <span className="label-num">04</span>
          <span className="label-text">Journey</span>
        </div>

        <h2 className="section-heading">Experience</h2>

        <div className="timeline">
          {entries.map((e, i) => (
            <div key={i} className="tl-row">
              <div className="tl-year-col">
                <span className="tl-year">{e.year}</span>
              </div>
              <div className="tl-connector">
                <div className="tl-dot" />
                {i < entries.length - 1 && <div className="tl-stem" />}
              </div>
              <div className="tl-content">
                <div className="tl-meta">
                  <h3 className="tl-role">{e.role}</h3>
                  <span className="tl-place">{e.place}</span>
                </div>
                <p className="tl-desc">{e.desc}</p>
                <div className="tl-chips">
                  {e.tech.map((t) => <span key={t} className="tl-chip">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
