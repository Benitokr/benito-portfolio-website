import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { focusAreas, highlights, profile, projects } from '../data/profile.js';

export default function Home() {
  return (
    <main>
      <section className="hero page-grid">
        <Reveal className="hero-copy">
          <span className="eyebrow">4th Year MSc Software Systems - Coimbatore</span>
          <h1>
            Building full-stack systems with a sharp eye for
            <span> code quality.</span>
          </h1>
          <p>{profile.summary}</p>
          <div className="hero-actions">
            <Link className="button primary magnetic" to="/projects">View Projects</Link>
            <a className="button ghost magnetic" href={profile.github} target="_blank" rel="noreferrer">GitHub Profile</a>
            <Link className="button ghost magnetic" to="/contact">Contact Me</Link>
          </div>
        </Reveal>
        <Reveal delay={120} className="hero-card tilt-card">
          <div className="terminal-head">
            <span />
            <span />
            <span />
          </div>
          <pre>{`const benito = {
  course: "MSc Software Systems - Year 4",
  focus: "Full-stack + AI code analysis",
  tools: ["React", "Python", "Flask", "SQLite"],
  github: "github.com/Benitokr",
  mindset: "build, learn, improve"
};`}</pre>
        </Reveal>
      </section>

      <section className="stats-grid">
        {highlights.map((item, index) => (
          <Reveal key={item.label} delay={index * 80} className="stat-card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="section focus-section">
        <Reveal>
          <div className="section-heading">
            <span className="eyebrow">What I build</span>
            <h2>Useful software with structure, polish, and proof.</h2>
          </div>
        </Reveal>
        <div className="focus-grid">
          {focusAreas.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="focus-card">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal>
          <div className="section-heading">
            <span className="eyebrow">Selected work</span>
            <h2>Projects that show both learning and execution.</h2>
          </div>
        </Reveal>
        <div className="project-strip">
          {projects.slice(0, 3).map((project, index) => (
            <Reveal key={project.slug} delay={index * 90} className="project-card">
              <span>{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Link to={`/projects/${project.slug}`}>Open case study -&gt;</Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
