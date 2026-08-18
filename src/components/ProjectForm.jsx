import { useState } from 'react';
import { Button } from './Button';
import { projectCategories } from '../data/projectCategories';
import { parseList, listToString } from '../utils/parseList';
import { validateProject } from '../utils/validateProject';

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  image: '',
  technologies: '',
  category: '',
  features: '',
  liveUrl: '',
  githubUrl: '',
  date: '',
  featured: false,
};

function projectToForm(project) {
  if (!project) return EMPTY_FORM;
  return {
    title: project.title || '',
    shortDescription: project.shortDescription || '',
    fullDescription: project.fullDescription || '',
    image: project.image || '',
    technologies: listToString(project.technologies),
    category: project.category || '',
    features: listToString(project.features),
    liveUrl: project.liveUrl || '',
    githubUrl: project.githubUrl || '',
    date: project.date || '',
    featured: Boolean(project.featured),
  };
}

const CATEGORY_OPTIONS = projectCategories.filter((category) => category !== 'All');

export function ProjectForm({ initialProject, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => projectToForm(initialProject));
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (event) => {
    const value = field === 'featured' ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateProject(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      title: form.title.trim(),
      shortDescription: form.shortDescription.trim(),
      fullDescription: form.fullDescription.trim(),
      image: form.image.trim(),
      technologies: parseList(form.technologies),
      category: form.category.trim(),
      features: parseList(form.features),
      liveUrl: form.liveUrl.trim(),
      githubUrl: form.githubUrl.trim(),
      date: form.date.trim(),
      featured: form.featured,
    });
  };

  return (
    <form className="project-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="pf-title">Project Title *</label>
        <input
          id="pf-title"
          type="text"
          value={form.title}
          onChange={handleChange('title')}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'pf-title-error' : undefined}
        />
        {errors.title && <span className="form-field__error" id="pf-title-error">{errors.title}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="pf-short">Short Description *</label>
        <textarea
          id="pf-short"
          rows={2}
          value={form.shortDescription}
          onChange={handleChange('shortDescription')}
          aria-invalid={Boolean(errors.shortDescription)}
          aria-describedby={errors.shortDescription ? 'pf-short-error' : undefined}
        />
        {errors.shortDescription && (
          <span className="form-field__error" id="pf-short-error">{errors.shortDescription}</span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="pf-full">Full Description *</label>
        <textarea
          id="pf-full"
          rows={4}
          value={form.fullDescription}
          onChange={handleChange('fullDescription')}
          aria-invalid={Boolean(errors.fullDescription)}
          aria-describedby={errors.fullDescription ? 'pf-full-error' : undefined}
        />
        {errors.fullDescription && (
          <span className="form-field__error" id="pf-full-error">{errors.fullDescription}</span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="pf-image">Image URL</label>
        <input id="pf-image" type="text" placeholder="https://..." value={form.image} onChange={handleChange('image')} />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="pf-tech">Technologies</label>
          <input
            id="pf-tech"
            type="text"
            placeholder="React.js, Node.js, MongoDB"
            value={form.technologies}
            onChange={handleChange('technologies')}
          />
        </div>

        <div className="form-field">
          <label htmlFor="pf-category">Category *</label>
          <select
            id="pf-category"
            value={form.category}
            onChange={handleChange('category')}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'pf-category-error' : undefined}
          >
            <option value="">Select a category</option>
            {CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <span className="form-field__error" id="pf-category-error">{errors.category}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="pf-features">Features</label>
        <input
          id="pf-features"
          type="text"
          placeholder="Market research, Competitor analysis, AI recommendations"
          value={form.features}
          onChange={handleChange('features')}
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="pf-live">Live Demo URL</label>
          <input id="pf-live" type="text" placeholder="https://..." value={form.liveUrl} onChange={handleChange('liveUrl')} />
        </div>
        <div className="form-field">
          <label htmlFor="pf-github">GitHub URL</label>
          <input id="pf-github" type="text" placeholder="https://github.com/..." value={form.githubUrl} onChange={handleChange('githubUrl')} />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="pf-date">Date</label>
          <input id="pf-date" type="text" placeholder="2025-01" value={form.date} onChange={handleChange('date')} />
        </div>
        <div className="form-field form-field--checkbox">
          <label htmlFor="pf-featured">
            <input id="pf-featured" type="checkbox" checked={form.featured} onChange={handleChange('featured')} />
            Featured project
          </label>
        </div>
      </div>

      <div className="project-form__actions">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {initialProject ? 'Save Changes' : 'Add Project'}
        </Button>
      </div>
    </form>
  );
}

export default ProjectForm;
