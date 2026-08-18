import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { Reveal } from '../components/Reveal';
import { services } from '../data/services';

export function Services() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section services">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Services"
          title="What I Can Help You With"
          description="Freelance-ready services focused on building and improving modern web applications."
        />

        <div className="services__grid">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 80}>
              <ServiceCard service={service} onCtaClick={scrollToContact} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
