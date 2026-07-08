import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { projects } from '../data/profile.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="section narrow">
        <h1>Project not found</h1>
        <Link className="button primary" to="/projects">Back to projects</Link>
      </main>
    );
  }

  return (
    <main className="section narrow">
      <Reveal>
        <Link className="back-link" to="/projects">← All projects</Link>
        <span className="eyebrow">{project.type} • {project.year}</span>
        <h1 className="page-title">{project.name}</h1>
        <p className="lead">{project.impact}</p>
      </Reveal>
      <Reveal delay={100} className="glass-panel">
        <h2>What it does</h2>
        <p>{project.description}</p>
        <h2>Key contributions</h2>
        <ul className="check-list">
          {project.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <div className="tags">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        {project.github && (
          <a className="button primary" href={project.github} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
        )}
      </Reveal>
    </main>
  );
}
