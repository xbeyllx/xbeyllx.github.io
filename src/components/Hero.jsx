import { profile } from '../data/portfolio.js';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <p className="eyebrow">Hi, my name is</p>
        <h1 className="hero-title">{profile.name}.</h1>
        <h2 className="hero-subtitle">{profile.role}</h2>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View my work
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in touch
          </a>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
