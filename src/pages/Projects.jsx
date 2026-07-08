import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { projects } from '../data/profile.js';

export default function Projects() {
  return (
    <main className="section">
      <Reveal>
        <span className="eyebrow">Projects</span>
        <h1 className="page-title">Case studies with clear problem, stack, and impact.</h1>
      </Reveal>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 80} className="project-card big">
            <div className="card-topline">
              <span>{project.year}</span>
              <span>{project.type}</span>
            </div>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <div className="tags">
              {project.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
            <Link to={`/projects/${project.slug}`}>Read case study →</Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
