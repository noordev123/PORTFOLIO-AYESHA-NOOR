import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { siteConfig } from '../data/siteConfig';
import { useToast } from '../context/ToastContext';

const EMPTY_FORM = { name: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Name is required.';
  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.message.trim()) errors.message = 'Message is required.';
  return errors;
}

export function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // No backend yet — this is where an API call would go later.
    showToast("Thanks for reaching out! I'll get back to you soon.", 'success');
    setForm(EMPTY_FORM);
  };

  return (
    <section id="contact" className="section contact">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work Together"
          description="Have a project or idea in mind? I'd love to hear about it."
        />

        <div className="contact__grid">
          <Reveal as="form" className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="c-name">Name</label>
              <input
                id="c-name"
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'c-name-error' : undefined}
              />
              {errors.name && <span className="form-field__error" id="c-name-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="c-email">Email</label>
              <input
                id="c-email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'c-email-error' : undefined}
              />
              {errors.email && <span className="form-field__error" id="c-email-error">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="c-message">Message</label>
              <textarea
                id="c-message"
                rows={5}
                value={form.message}
                onChange={handleChange('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'c-message-error' : undefined}
              />
              {errors.message && <span className="form-field__error" id="c-message-error">{errors.message}</span>}
            </div>

            <Button type="submit" icon={Send}>
              Send Message
            </Button>
          </Reveal>

          <Reveal className="contact__info" delay={100}>
            <a className="contact__info-item" href={`mailto:${siteConfig.email}`}>
              <Mail size={20} />
              <span>{siteConfig.email}</span>
            </a>
            <a className="contact__info-item" href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon size={20} />
              <span>LinkedIn</span>
            </a>
            <a className="contact__info-item" href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={20} />
              <span>GitHub</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
