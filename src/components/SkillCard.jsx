import { Icon } from './Icon';

export function SkillCard({ category }) {
  return (
    <div className="skill-card">
      <div className="skill-card__header">
        <span className="skill-card__icon">
          <Icon name={category.icon} size={22} />
        </span>
        <h3>{category.title}</h3>
      </div>
      <ul className="skill-card__list">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <Icon name={skill.icon} size={16} />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SkillCard;
