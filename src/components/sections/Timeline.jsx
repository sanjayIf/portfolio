export function TimelineSection() {
  const timeline = [
    {
      year: '2024',
      role: 'Senior Backend Engineer',
      place: 'Tech Company',
      desc: 'Led redesign of data pipeline. Reduced latency by 60%. Also learned that good documentation is as important as good code.',
      skills: ['Go', 'PostgreSQL', 'System Design']
    },
    {
      year: '2022',
      role: 'Full-stack Engineer',
      place: 'StartUp',
      desc: 'Built product from scratch. Wore every hat imaginable. Made mistakes, learned quickly, shipped features. This is where I learned that speed matters.',
      skills: ['React', 'Node.js', 'AWS']
    },
    {
      year: '2020',
      role: 'Junior Developer',
      place: 'First Job',
      desc: 'Started here knowing nothing. Pair programming saved me. Writing bad code and having it reviewed changed how I think.',
      skills: ['JavaScript', 'SQL', 'Git']
    }
  ]

  return (
    <section className="timeline">
      <div className="container">
        <h2 className="timeline-heading">Experience</h2>
        <div className="tl-entries">
          {timeline.map(entry => (
            <div key={entry.year} className="tl-entry">
              <div className="tl-year">{entry.year}</div>
              <div>
                <div className="tl-role">{entry.role}</div>
                <div className="tl-place">{entry.place}</div>
                <p className="tl-desc">{entry.desc}</p>
                <div className="tl-chips">
                  {entry.skills.map(skill => (
                    <span key={skill} className="tl-chip">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
