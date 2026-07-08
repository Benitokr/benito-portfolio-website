import Reveal from '../components/Reveal.jsx';
import { skills } from '../data/profile.js';

export default function Skills() {
  return (
    <main className="section">
      <Reveal>
        <span className="eyebrow">Skills</span>
        <h1 className="page-title">A stack shaped by full-stack coursework and real builds.</h1>
      </Reveal>
      <div className="skills-grid">
        {skills.map((group, index) => (
          <Reveal key={group.group} delay={index * 90} className="skill-card">
            <h2>{group.group}</h2>
            <div className="skill-cloud">
              {group.items.map((item) => <span key={item}>{item}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
