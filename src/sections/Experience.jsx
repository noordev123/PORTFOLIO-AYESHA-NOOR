import { Briefcase, CalendarDays } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { experience } from '../data/experience';

export function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="section__inner">
        <SectionHeading eyebrow="Experience" title="Experience" />

        <div className="experience__timeline">
          {experience.map((item) => (
            <Reveal key={item.id} className="experience__item" as="article">
              <span className="experience__icon">
                <Briefcase size={20} />
              </span>
              <div className="experience__content">
                <h3 className="experience__role">{item.role}</h3>
                <p className="experience__company">{item.company}</p>
                <p className="experience__duration">
                  <CalendarDays size={14} /> {item.duration}
                </p>
                <p className="experience__description">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
