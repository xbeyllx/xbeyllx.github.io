import { useMemo, useState } from 'react';
import Section from './Section.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/portfolio.js';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const tags = useMemo(
    () => ['All', ...new Set(projects.flatMap((p) => p.tags))],
    []
  );

  const visible = filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <Section id="projects" title="Projects">
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {tags.map((tag) => (
          <button
            key={tag}
            className={`chip ${filter === tag ? 'active' : ''}`}
            aria-pressed={filter === tag}
            onClick={() => setFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
