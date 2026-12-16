// Every rule for a resource lives here.
export const LEVELS = ['beginner', 'intermediate', 'advanced'];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/; // categories become file names

const isText = (v, max) => typeof v === 'string' && v.trim() !== '' && v.length <= max;

const isHttps = (v) => {
  try {
    return new URL(v).protocol === 'https:';
  } catch {
    return false;
  }
};

// Returns a list of problems. An empty list means the data is good.
export function validate(resources) {
  if (!Array.isArray(resources)) return ['resources.json must be an array'];
  const errors = [];
  const ids = new Set();
  const urls = new Set();

  resources.forEach((r, i) => {
    const fail = (message) => errors.push(`#${i + 1} ${r?.title ?? ''}: ${message}`);
    if (!r || typeof r !== 'object') return fail('must be an object');
    if (!isText(r.id, 60) || ids.has(r.id)) fail('id is required and must be unique');
    if (!isText(r.title, 120)) fail('title is required (max 120)');
    if (!isText(r.description, 300)) fail('description is required (max 300)');
    if (!isHttps(r.url)) fail('url must start with https://');
    else if (urls.has(new URL(r.url).href)) fail('url is already listed');
    else urls.add(new URL(r.url).href);
    if (!SLUG.test(r.category ?? '')) fail('category: lowercase letters, numbers, dashes');
    if (!LEVELS.includes(r.level)) fail(`level: ${LEVELS.join(' | ')}`);
    if (!Array.isArray(r.tags) || !r.tags.every((t) => isText(t, 30))) fail('tags must be a list of words');
    ids.add(r.id);
  });
  return errors;
}
