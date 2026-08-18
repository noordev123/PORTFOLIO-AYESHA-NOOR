import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{siteConfig.name}</p>
          <p className="footer__field">{siteConfig.field}</p>
        </div>

        <div className="footer__social">
          <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <GithubIcon size={20} />
          </a>
          <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <LinkedinIcon size={20} />
          </a>
        </div>
      </div>
      <p className="footer__copyright">
        © {year} {siteConfig.name}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
