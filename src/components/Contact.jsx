import Section from './Section.jsx';
import { profile, socials } from '../data/portfolio.js';

export default function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <div className="contact">
        <p>
          I'm always open to new opportunities, collaborations, or just a chat about tech. The best
          way to reach me is by email.
        </p>
        <a className="btn btn-primary" href={`mailto:${profile.email}`}>
          Say hello
        </a>
        <ul className="social-list">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
