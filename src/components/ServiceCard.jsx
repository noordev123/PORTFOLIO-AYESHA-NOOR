import { ArrowUpRight } from 'lucide-react';
import { Icon } from './Icon';
import { TechBadge } from './TechBadge';

export function ServiceCard({ service, onCtaClick }) {
  return (
    <div className="service-card">
      <span className="service-card__icon">
        <Icon name={service.icon} size={24} />
      </span>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__description">{service.description}</p>

      <div className="service-card__tech">
        {service.technologies.map((tech) => (
          <TechBadge key={tech}>{tech}</TechBadge>
        ))}
      </div>

      <button type="button" className="service-card__cta" onClick={onCtaClick}>
        {service.cta}
        <ArrowUpRight size={16} />
      </button>
    </div>
  );
}

export default ServiceCard;
