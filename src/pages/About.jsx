import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/profile.js';

export default function About() {
  return (
    <main className="section narrow">
      <Reveal>
        <span className="eyebrow">About</span>
        <h1 className="page-title">A software systems student growing into a practical full-stack engineer.</h1>
      </Reveal>
      <div className="about-grid">
        <Reveal className="glass-panel">
          <h2>Profile</h2>
          <p>{profile.objective}</p>
          <p>
            My current direction combines web development with intelligent code-analysis systems.
            I enjoy projects where the interface, backend logic, and data model all need to work together cleanly.
          </p>
        </Reveal>
        <Reveal delay={120} className="identity-card">
          <div className="avatar">BK</div>
          <h3>{profile.name}</h3>
          <p>{profile.title}</p>
          <ul>
            <li>{profile.location}</li>
            <li>{profile.email}</li>
            <li>{profile.phone}</li>
            <li>{profile.languages.join(' / ')}</li>
          </ul>
        </Reveal>
      </div>
    </main>
  );
}
