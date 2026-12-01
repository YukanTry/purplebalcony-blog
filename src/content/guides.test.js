import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES, findGuide, guidePath, isGuideLive } from './guides.js';

test('every guide follows the approved editorial structure', () => {
  const slugs = new Set();
  for (const g of GUIDES) {
    const t = g.es;
    assert.ok(!slugs.has(g.slug), `duplicate slug ${g.slug}`);
    slugs.add(g.slug);
    assert.ok(t.title.length <= 60, `guide ${g.n}: title over 60 characters`);
    assert.ok(t.sections.length >= 3 && t.sections.length <= 5, `guide ${g.n}: needs 3-5 H2 sections`);
    assert.ok(t.faqs.length >= 4 && t.faqs.length <= 6, `guide ${g.n}: needs 4-6 FAQs`);
    assert.ok(t.closing.links.length >= 3, `guide ${g.n}: needs at least 3 links`);
    assert.ok(t.sources.length > 0 && t.sources.every((s) => s.label && !s.href), `guide ${g.n}: sources are named, never linked`);
  }
});

test('cross-links point to existing pages', async () => {
  const { COMMERCIAL_ARTICLES } = await import('./commercial.js');
  const keys = new Set([...GUIDES.map((g) => g.n), ...COMMERCIAL_ARTICLES.map((a) => a.id)]);
  for (const e of [...GUIDES, ...COMMERCIAL_ARTICLES]) {
    const refs = [...e.es.sections.flatMap((s) => (s.guideCta ? [s.guideCta.n] : [])), ...(e.es.closing.guideLinks ?? []).map((g) => g.n)];
    for (const r of refs) assert.ok(keys.has(r), `${e.n ?? e.id}: link to unknown page ${r}`);
    assert.ok(e.es.sources.every((s) => !s.href), `${e.n ?? e.id}: sources are named, never linked`);
  }
});

// A translation changes words, never structure or figures: same keys, same array lengths, same numbers.
const shape = (v) => {
  if (typeof v === 'string') return 'text';
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return v;
};
const withoutSlug = (entry) => Object.fromEntries(Object.entries(entry).filter(([k]) => k !== 'slug'));

test('Portuguese and English versions mirror the Spanish structure and figures', async () => {
  const { COMMERCIAL_ARTICLES } = await import('./commercial.js');
  for (const lang of ['pt', 'en']) {
    for (const e of [...GUIDES, ...COMMERCIAL_ARTICLES].filter((x) => x[lang])) {
      assert.ok(e[lang].slug, `${e.n ?? e.id}: ${lang} slug missing`);
      assert.deepEqual(shape(withoutSlug(e[lang])), shape(e.es), `${e.n ?? e.id}: ${lang} structure or figures differ`);
    }
  }
  assert.equal(findGuide('o-que-deve-incluir-o-contrato', 'pt').n, 3);
  assert.equal(guidePath(GUIDES.find((g) => g.n === 3), 'pt'), '/contrato/o-que-deve-incluir-o-contrato');
  assert.equal(guidePath(GUIDES.find((g) => g.n === 3), 'en'), '/agreement/what-the-agreement-must-include');
});

test('guides under legal review never reach production', () => {
  const pending = { legal: 'pending' };
  const approved = { legal: 'approved' };
  assert.equal(isGuideLive(pending, 'production'), false);
  assert.equal(isGuideLive(pending, 'preview'), true);
  assert.equal(isGuideLive(pending, null), true);
  assert.equal(isGuideLive(approved, 'production'), true);
});
