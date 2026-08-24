import './About.css'

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-grid">

        {/* Section Label */}
        <div className="about-label">
          <span>01</span>
          <span>ABOUT ME</span>
        </div>

        {/* Main Content */}
        <div className="about-content">

          <div className="about-heading">
            <p className="about-kicker">
              DATA × INTELLIGENCE × CURIOSITY
            </p>

            <h2>
              I don't just
              <span>analyze data.</span>
            </h2>

            <h2 className="outline-heading">
              I build with it.
            </h2>
          </div>

          <div className="about-description">

            <p>
              I'm Shrenik, a final-year Computer Science student
              focused on building a career in data and intelligent
              systems.
            </p>

            <p>
              My journey is moving from data analytics and
              visualization toward machine learning, artificial
              intelligence, and data-driven applications.
            </p>

            <p>
              I enjoy taking messy information, finding the pattern
              inside it, and turning that pattern into something
              useful.
            </p>

          </div>

          {/* Stats */}
          <div className="about-stats">

            <div className="about-stat">
              <span className="stat-number">01</span>
              <span className="stat-label">
                DATA ANALYTICS
              </span>
            </div>

            <div className="about-stat">
              <span className="stat-number">02</span>
              <span className="stat-label">
                MACHINE LEARNING
              </span>
            </div>

            <div className="about-stat">
              <span className="stat-number">03</span>
              <span className="stat-label">
                AI SYSTEMS
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Decorative element */}
      <div className="about-orbit">

        <div className="about-orbit-ring"></div>

        <div className="about-orbit-core">
          DATA
        </div>

        <div className="about-orbit-dot"></div>

      </div>

      {/* Bottom transition */}
      <div className="about-bottom-line">
        <span>KEEP EXPLORING</span>
        <span>↓</span>
      </div>

    </section>
  )
}

export default About