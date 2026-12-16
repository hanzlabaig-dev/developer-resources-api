// Turns data/resources.json into a static API inside dist/.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validate, LEVELS } from './validate.js';

const root = fileURLToPath(new URL('..', import.meta.url));

export function build(outDir = join(root, 'dist'), siteUrl = process.env.SITE_URL ?? '.') {
  const resources = JSON.parse(readFileSync(join(root, 'data/resources.json'), 'utf8'));
  const errors = validate(resources);
  if (errors.length) throw new Error(`Invalid data:\n${errors.join('\n')}`);

  const write = (path, content) => {
    const file = join(outDir, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  };
  const json = (path, data) =>
    write(`api/v1/${path}.json`, JSON.stringify({ count: data.length, data }));

  rmSync(outDir, { recursive: true, force: true });
  const categories = [...new Set(resources.map((r) => r.category))].sort();

  json('resources', resources);
  json('categories', categories.map((name) => ({
    name,
    count: resources.filter((r) => r.category === name).length,
  })));
  for (const name of categories) json(`category/${name}`, resources.filter((r) => r.category === name));
  for (const level of LEVELS) json(`level/${level}`, resources.filter((r) => r.level === level));

  const tags = [...new Set(resources.flatMap((r) => r.tags))].sort();
  json('tags', tags.map((name) => ({ name, count: resources.filter((r) => r.tags.includes(name)).length })));
  for (const name of tags) json(`tag/${name}`, resources.filter((r) => r.tags.includes(name)));
  write('api/v1/index.json', JSON.stringify({
    endpoints: ['resources.json', 'categories.json', 'tags.json',
      'category/{name}.json', 'level/{level}.json', 'tag/{name}.json'],
  }));

  // Data is inlined so pages render at once; "<" is escaped so text cannot close the script tag.
  const data = JSON.stringify(resources).replaceAll('<', '\\u003c');
  // Small assets become data URLs, so the pasted widget needs no extra requests.
  const inline = (text) => text.replace(/__([\w]+)\.(png|ogg)__/g,
    (_, name, ext) => `data:${ext === 'png' ? 'image/png' : 'audio/ogg'};base64,`
      + readFileSync(join(root, 'web/assets', `${name}.${ext}`)).toString('base64'));
  const heroes = inline(readFileSync(join(root, 'web/heroes.js'), 'utf8'));
  const page = (source) => inline(readFileSync(join(root, source), 'utf8'))
    .replace('__HEROES__', () => heroes)
    .replaceAll('__SITE_URL__', () => siteUrl.replace(/\/$/, ''))
    .replace('__DATA__', () => data);
  write('embed.html', page('widget/embed.html'));
  write('box.html', page('widget/box.html'));
  write('index.html', page('web/index.html'));
  for (const file of ['favicon.svg', 'og.png']) write(file, readFileSync(join(root, 'web', file)));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  build();
  console.log('Built dist/');
}
