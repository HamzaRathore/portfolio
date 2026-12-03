import { FaCode } from 'react-icons/fa6'
import SectionTitle from './SectionTitle'

function ProjectsSection({ projects }) {
  return (
    <section className="section-shell" id="projects">
      <SectionTitle title="Featured" accent="Projects" />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            className="project-card reveal"
            key={project.name}
            style={{ '--reveal-delay': `${90 + index * 70}ms` }}
          >
            <header>
              <div>
                <p className="project-period">{project.period}</p>
                <h3>{project.name}</h3>
              </div>
              <span className="project-icon" aria-hidden="true">
                <FaCode />
              </span>
            </header>

            {project.url && (
              <a
                className="project-live-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.name} live website (opens in a new tab)`}
              >
                Visit live website <span aria-hidden="true">↗</span>
              </a>
            )}

            <p>{project.summary}</p>

            <div className="tag-list">
              {project.stack.map((item) => (
                <span key={`${project.name}-${item}`}>{item}</span>
              ))}
            </div>

            <ul className="project-highlights">
              {project.highlights.map((point) => (
                <li key={`${project.name}-${point}`}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
