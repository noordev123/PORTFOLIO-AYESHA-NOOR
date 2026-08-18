import { ExternalLink, Pencil, Trash2 } from 'lucide-react';
import { ProjectImage } from './ProjectImage';
import { TechBadge } from './TechBadge';
import { GithubIcon } from './BrandIcons';

export function ProjectCard({ project, onViewDetails, onEdit, onDelete }) {
  return (
    <article className="project-card">
      <div className="project-card__image-wrap">
        <ProjectImage src={project.image} alt={project.title} className="project-card__image" />
        {project.featured && <span className="project-card__featured">Featured</span>}
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.shortDescription}</p>

        {project.technologies?.length > 0 && (
          <div className="project-card__tech">
            {project.technologies.slice(0, 5).map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>
        )}

        <div className="project-card__links">
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => onViewDetails(project)}>
            View Details
          </button>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-card__icon-link" aria-label="Live demo">
              <ExternalLink size={18} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-card__icon-link" aria-label="GitHub repository">
              <GithubIcon size={18} />
            </a>
          )}
        </div>

        <div className="project-card__manage">
          <button type="button" className="project-card__manage-btn" onClick={() => onEdit(project)}>
            <Pencil size={14} /> Edit
          </button>
          <button type="button" className="project-card__manage-btn project-card__manage-btn--danger" onClick={() => onDelete(project)}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
