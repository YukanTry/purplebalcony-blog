import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES, isGuideLive } from './guides.js';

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

test('cross-links point to existing pages or to the planned guides 19 and 20', async () => {
  const { COMMERCIAL_ARTICLES } = await import('./commercial.js');
  const keys = new Set([...GUIDES.map((g) => g.n), ...COMMERCIAL_ARTICLES.map((a) => a.id), 19, 20]);
  for (const e of [...GUIDES, ...COMMERCIAL_ARTICLES]) {
    const refs = [...e.es.sections.flatMap((s) => (s.guideCta ? [s.guideCta.n] : [])), ...(e.es.closing.guideLinks ?? []).map((g) => g.n)];
    for (const r of refs) assert.ok(keys.has(r), `${e.n ?? e.id}: link to unknown page ${r}`);
    assert.ok(e.es.sources.every((s) => !s.href), `${e.n ?? e.id}: sources are named, never linked`);
  }
});

test('guides under legal review never reach production', () => {
  const pending = { legal: 'pending' };
  const approved = { legal: 'approved' };
  assert.equal(isGuideLive(pending, 'production'), false);
  assert.equal(isGuideLive(pending, 'preview'), true);
  assert.equal(isGuideLive(pending, null), true);
  assert.equal(isGuideLive(approved, 'production'), true);
});
