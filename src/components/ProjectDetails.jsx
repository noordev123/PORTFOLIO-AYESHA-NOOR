import { ExternalLink, CalendarDays, CheckCircle2 } from 'lucide-react';
import { ProjectImage } from './ProjectImage';
import { TechBadge } from './TechBadge';
import { Button } from './Button';
import { GithubIcon } from './BrandIcons';

export function ProjectDetails({ project }) {
  if (!project) return null;

  return (
    <div className="project-details">
      <ProjectImage src={project.image} alt={project.title} className="project-details__image" />

      <div className="project-details__meta">
        <span className="project-card__category">{project.category}</span>
        {project.date && (
          <span className="project-details__date">
            <CalendarDays size={14} /> {project.date}
          </span>
        )}
      </div>

      <h3 className="project-details__title">{project.title}</h3>
      <p className="project-details__description">{project.fullDescription}</p>

      {project.features?.length > 0 && (
        <div className="project-details__section">
          <h4>Key Features</h4>
          <ul className="project-details__features">
            {project.features.map((feature) => (
              <li key={feature}>
                <CheckCircle2 size={16} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.technologies?.length > 0 && (
        <div className="project-details__section">
          <h4>Technologies</h4>
          <div className="project-card__tech">
            {project.technologies.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>
        </div>
      )}

      <div className="project-details__actions">
        {project.liveUrl && (
          <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer" icon={ExternalLink}>
            Live Demo
          </Button>
        )}
        {project.githubUrl && (
          <Button href={project.githubUrl} target="_blank" rel="noopener noreferrer" variant="secondary" icon={GithubIcon}>
            GitHub
          </Button>
        )}
      </div>
    </div>
  );
}

export default ProjectDetails;
