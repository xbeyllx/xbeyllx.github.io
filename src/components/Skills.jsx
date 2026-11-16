import Section from './Section.jsx';
import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills-grid">
        {skills.map((group) => (
          <div key={group.group} className="skill-group">
            <h3>{group.group}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
