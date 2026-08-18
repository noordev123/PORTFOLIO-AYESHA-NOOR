import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

export function CTA() {
  const scrollToContact = (event) => {
    event.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section cta">
      <div className="section__inner">
        <Reveal className="cta__box">
          <h2 className="cta__title">Have a project in mind?</h2>
          <p className="cta__subtitle">Let's build something useful together.</p>
          <Button onClick={scrollToContact} icon={ArrowRight} size="lg">
            Start a Project
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

export default CTA;
