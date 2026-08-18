// Validates the project form. Returns an object of field -> error message.
// An empty object means the form is valid.
export function validateProject(values) {
  const errors = {};

  if (!values.title || !values.title.trim()) {
    errors.title = 'Project title is required.';
  }
  if (!values.shortDescription || !values.shortDescription.trim()) {
    errors.shortDescription = 'Short description is required.';
  }
  if (!values.fullDescription || !values.fullDescription.trim()) {
    errors.fullDescription = 'Full description is required.';
  }
  if (!values.category || !values.category.trim()) {
    errors.category = 'Category is required.';
  }

  return errors;
}

export default validateProject;
