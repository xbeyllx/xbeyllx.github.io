import Section from './Section.jsx';
import { profile } from '../data/portfolio.js';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about">
        {profile.about.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        {profile.location && <p className="muted">📍 {profile.location}</p>}
      </div>
    </Section>
  );
}
