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

test('guides under legal review never reach production', () => {
  const pending = { legal: 'pending' };
  const approved = { legal: 'approved' };
  assert.equal(isGuideLive(pending, 'production'), false);
  assert.equal(isGuideLive(pending, 'preview'), true);
  assert.equal(isGuideLive(pending, null), true);
  assert.equal(isGuideLive(approved, 'production'), true);
});
