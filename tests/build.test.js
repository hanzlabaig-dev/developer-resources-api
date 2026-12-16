import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../src/build.js';
import { validate } from '../src/validate.js';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

test('build creates the API and widget', () => {
  const out = mkdtempSync(join(tmpdir(), 'dist-'));
  build(out, 'https://example.github.io/repo/');
  const all = read(join(out, 'api/v1/resources.json'));
  assert.equal(all.count, all.data.length);
  for (const { name, count } of read(join(out, 'api/v1/categories.json')).data) {
    assert.equal(read(join(out, `api/v1/category/${name}.json`)).count, count);
  }
  const html = readFileSync(join(out, 'embed.html'), 'utf8');
  assert.ok(!html.includes('__DATA__'));
  assert.ok(!readFileSync(join(out, 'index.html'), 'utf8').includes('__DATA__'));
  for (const { name, count } of read(join(out, 'api/v1/tags.json')).data) {
    assert.equal(read(join(out, `api/v1/tag/${name}.json`)).count, count);
  }
  assert.ok(html.includes("'https://example.github.io/repo/api/v1/resources.json'"));
});

test('validation catches bad entries', () => {
  const good = read(new URL('../data/resources.json', import.meta.url))[0];
  assert.deepEqual(validate([good]), []);
  assert.ok(validate([good, good]).length);
  assert.ok(validate([{ ...good, url: 'javascript:alert(1)' }]).length);
  assert.ok(validate([{ ...good, category: '../x' }]).length);
});
