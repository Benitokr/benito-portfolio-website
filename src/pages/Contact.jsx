import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\nFrom: ${data.name}\n${data.email}`)}`;
    setSent(true);
  };

  return (
    <main className="section narrow">
      <Reveal>
        <span className="eyebrow">Contact</span>
        <h1 className="page-title">Have an internship, project review, or collaboration in mind?</h1>
        <p className="lead">Send a message or use the direct contact links. The form works without a backend and opens your email client, so it is safe for Vercel static deployment.</p>
      </Reveal>
      <div className="contact-grid">
        <Reveal className="glass-panel">
          <form className="contact-form" onSubmit={submit}>
            <label>Name<input name="name" required placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
            <label>Subject<input name="subject" required placeholder="Portfolio enquiry" /></label>
            <label>Message<textarea name="message" required rows="5" placeholder="Tell me what you want to discuss..." /></label>
            <button className="button primary" type="submit">Send Message</button>
            {sent && <p className="form-note">Opening your email app with the message prepared.</p>}
          </form>
        </Reveal>
        <Reveal delay={120} className="identity-card">
          <h2>Direct</h2>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">{profile.githubLabel}</a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a>
          <p>{profile.location}</p>
          <a className="button ghost" href="/resume.pdf" target="_blank" rel="noreferrer">Open Resume</a>
        </Reveal>
      </div>
    </main>
  );
}
