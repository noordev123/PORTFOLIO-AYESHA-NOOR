import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const scrollTo = (id) => (event) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <Sparkles size={14} /> {siteConfig.heroAvailability}
          </span>

          <h1 className="hero__title">
            {siteConfig.heroGreeting} <span className="hero__wave" aria-hidden="true">👋</span>
          </h1>
          <p className="hero__subtitle">{siteConfig.title}</p>
          <p className="hero__description">{siteConfig.heroDescription}</p>

          <div className="hero__actions">
            <Button onClick={scrollTo('projects')} icon={ArrowRight}>
              View My Projects
            </Button>
            <Button onClick={scrollTo('contact')} variant="secondary">
              Let's Work Together
            </Button>
          </div>

          <div className="hero__social">
            <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <GithubIcon size={20} />
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <LinkedinIcon size={20} />
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__visual-card hero__visual-card--1">
            <span className="hero__visual-dot" />
            <div className="hero__visual-line" style={{ width: '70%' }} />
            <div className="hero__visual-line" style={{ width: '45%' }} />
          </div>
          <div className="hero__visual-card hero__visual-card--2">
            <div className="hero__visual-line" style={{ width: '60%' }} />
            <div className="hero__visual-line" style={{ width: '80%' }} />
            <div className="hero__visual-line" style={{ width: '35%' }} />
          </div>
          <div className="hero__visual-glow" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
