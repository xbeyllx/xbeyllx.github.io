import Section from './Section.jsx';
import PhotoCarousel from './PhotoCarousel.jsx';
import { profile } from '../data/portfolio.js';

export default function About() {
  const photos = profile.photos ?? [];

  return (
    <Section id="about" title="About me">
      <div className={photos.length ? 'about-layout' : undefined}>
        <div className="about">
          {profile.about.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          {profile.location && <p className="muted">📍 {profile.location}</p>}
        </div>
        <PhotoCarousel photos={photos} />
      </div>
    </Section>
  );
}
