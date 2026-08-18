import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';
import { Reveal } from '../components/Reveal';
import { skillCategories } from '../data/skills';

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I Work With"
          description="Tools and technologies I use to design, build and ship applications."
        />

        <div className="skills__grid">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 80}>
              <SkillCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
