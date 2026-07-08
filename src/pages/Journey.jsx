import Reveal from '../components/Reveal.jsx';
import { achievements, education, experience } from '../data/profile.js';

export default function Journey() {
  return (
    <main className="section">
      <Reveal>
        <span className="eyebrow">Journey</span>
        <h1 className="page-title">Education, experience, certifications, and achievements.</h1>
      </Reveal>
      <div className="timeline-layout">
        <div>
          <h2>Education</h2>
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 80} className="timeline-card">
              <span>{item.period}</span>
              <h3>{item.degree}</h3>
              <p>{item.school} • {item.place}</p>
              <strong>{item.result}</strong>
              {item.note && <p>{item.note}</p>}
            </Reveal>
          ))}
        </div>
        <div>
          <h2>Experience</h2>
          {experience.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="timeline-card">
              <span>{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.company}</p>
              <ul>
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </Reveal>
          ))}
          <h2>Achievements & Certifications</h2>
          <Reveal className="timeline-card">
            <ul>
              {achievements.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
