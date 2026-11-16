export default function ProjectCard({ project }) {
  const { title, description, tags, liveUrl, repoUrl, image, featured, status } = project;

  return (
    <article className={`project-card ${featured ? 'featured' : ''}`}>
      {image ? (
        <img className="project-image" src={image} alt={`Screenshot of ${title}`} loading="lazy" />
      ) : (
        <div className="project-image placeholder" aria-hidden="true">
          {title.charAt(0)}
        </div>
      )}

      <div className="project-body">
        <div className="project-heading">
          <h3>{title}</h3>
          {featured && <span className="badge">Featured</span>}
          {status && <span className="badge badge-muted">{status}</span>}
        </div>

        <p>{description}</p>

        <ul className="tag-list" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {(liveUrl || repoUrl) && (
          <div className="project-links">
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noreferrer">
                Live demo ↗
              </a>
            )}
            {repoUrl && (
              <a href={repoUrl} target="_blank" rel="noreferrer">
                Source code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
