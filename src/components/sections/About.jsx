export function AboutSection() {
  return (
    <section className="about">
      <div className="container">
        <h2 className="about-lead">
          I don't always get it right on the first try.
        </h2>
        <div className="about-body-wrap">
          <p className="about-body">
            But I learn fast and I'm honest about where I struggle. I've built backends that scale (usually).
            I've also built backends that didn't, which taught me things no tutorial could.
          </p>
          <p className="about-body">
            I'm comfortable with Go and React. I tinker with VR and AR because the edges are where interesting things happen.
            Still learning how to balance performance with maintainability. That journey is ongoing.
          </p>
          <p className="about-stats">
            📍 Based in San Francisco<br />
            ⚙️ 5+ years building systems<br />
            🎓 Always learning something new
          </p>
        </div>
      </div>
    </section>
  )
}
