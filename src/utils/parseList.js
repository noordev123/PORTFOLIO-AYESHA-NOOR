// Turns a comma or newline separated string into a clean array of trimmed values.
export function parseList(input) {
  if (Array.isArray(input)) return input.filter(Boolean);
  if (!input) return [];
  return input
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

// Turns an array back into a comma-separated string for form fields.
export function listToString(list) {
  if (!Array.isArray(list)) return '';
  return list.join(', ');
}

export default parseList;
