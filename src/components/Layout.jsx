import { NavLink, Outlet, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import GraphField from './GraphField.jsx';
import CursorAura from './CursorAura.jsx';
import { profile } from '../data/profile.js';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/skills', 'Skills'],
  ['/journey', 'Journey'],
  ['/contact', 'Contact'],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="site-shell">
      <GraphField />
      <CursorAura />
      <header className="topbar">
        <Link className="brand magnetic" to="/" onClick={() => setOpen(false)}>
          <span>BK</span>
          <strong>{profile.name}</strong>
        </Link>
        <nav className={open ? 'nav is-open' : 'nav'}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        </nav>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>
      <Outlet />
      <footer className="footer">
        <p>Copyright {new Date().getFullYear()} {profile.name}. Built for Vercel, crafted for recruiters and project reviewers.</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </footer>
    </div>
  );
}
