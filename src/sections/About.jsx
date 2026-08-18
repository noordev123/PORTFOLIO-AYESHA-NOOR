import { Code2, Layers, Rocket } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';

const highlights = [
  { icon: Code2, label: 'Full-Stack Development' },
  { icon: Layers, label: 'Database-Driven Systems' },
  { icon: Rocket, label: 'AI Integrations' },
];

export function About() {
  return (
    <section id="about" className="section about">
      <div className="section__inner">
        <SectionHeading eyebrow="About Me" title="About Me" />

        <Reveal className="about__content">
          <p className="about__text">{siteConfig.aboutText}</p>

          <div className="about__highlights">
            {highlights.map(({ icon: HighlightIcon, label }) => (
              <div className="about__highlight" key={label}>
                <HighlightIcon size={20} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
