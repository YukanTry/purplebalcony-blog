import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateIllustrativeLiquidation as calc, convertResult, illustrativeDeclaration, illustrativeTaxScenarios, parseAmount } from './liquidation.js';

// Mandatory cases from the Comodín 01 brief (simplified model, not historical or expected results). Cents.
const CASES = [
  [5000, 10, 50000, 14000, 36000, 536000],
  [5000, 0, 0, 0, 0, 500000],
  [5000, -20, -100000, 0, -100000, 400000],
  [5000, -100, -500000, 0, -500000, 0],
  [1000, 20, 20000, 5600, 14400, 114400],
  [1000, 5, 5000, 1400, 3600, 103600],
  [10000, 10, 100000, 28000, 72000, 1072000],
];

test('mandatory cases match the brief', () => {
  for (const [capital, pct, gross, tax, net, liquidation] of CASES) {
    const r = calc({ capital, result: pct, unit: 'percent' });
    assert.ok(r.ok, `${capital} / ${pct}%`);
    assert.deepEqual([r.gross, r.tax, r.net, r.liquidation], [gross, tax, net, liquidation], `${capital} / ${pct}%`);
  }
});

// Guide 15: the three fixed examples of the settlement selector and table must give the approved figures. Cents.
test('guide 15 settlement examples match the brief', async () => {
  const { GUIDES } = await import('../content/guides.js');
  const { examples } = GUIDES.find((g) => g.n === 15).es.sections.find((s) => s.settlement).settlement;
  const expected = { 'example-1000': [2800, 7200, 107200], 'example-5000': [14000, 36000, 536000], 'example-10000': [28000, 72000, 1072000] };
  assert.deepEqual(examples.map((e) => e.id), Object.keys(expected));
  for (const e of examples) {
    const r = calc({ capital: e.contributedCapital, result: e.grossIncome, unit: 'eur' });
    assert.deepEqual([r.tax, r.net, r.liquidation], expected[e.id], e.id);
  }
});

// Guide 16: declared income 500 € / 250 € (art. 40-A), capital never declared, withholding 140 € in both. Cents.
test('guide 16 declaration scenarios match the brief', async () => {
  const { GUIDES } = await import('../content/guides.js');
  const { example, scenarios, form } = GUIDES.find((g) => g.n === 16).es.sections.find((s) => s.declaration).declaration;
  const got = scenarios.map((s) => illustrativeDeclaration({ ...example, inclusionPct: s.inclusionPct }));
  assert.deepEqual(got.map((d) => [d.gross, d.declared, d.withheld, d.recovered]), [[50000, 50000, 14000, 500000], [50000, 25000, 14000, 500000]]);
  assert.equal(scenarios[0].id, 'aggregation-standard');
  assert.equal(form.incomeCode, 'E10');
  assert.doesNotMatch(form.payerTaxId, /\d/);
});

// Guide 17: 280 / 346 / 173 € of tax, +66 / −107 € against the withholding, 720 / 654 / 827 € after tax. Cents.
test('guide 17 tax scenarios match the brief', async () => {
  const { GUIDES } = await import('../content/guides.js');
  const data = GUIDES.find((g) => g.n === 17).es.sections.find((s) => s.taxComparison).taxComparison;
  assert.equal(data.marginalRatePct, 34.6);
  const got = illustrativeTaxScenarios(data).map((r) => [r.base, r.tax, r.difference, r.net, r.withheld]);
  assert.deepEqual(got, [
    [100000, 28000, 0, 72000, 28000],
    [100000, 34600, 6600, 65400, 28000],
    [50000, 17300, -10700, 82700, 28000],
  ]);
  assert.ok(data.scenarios.find((s) => s.inclusionPct === 50).conditional);
});

// Guide 19: the settlement shows 5.360 € received; the certificate only 500 € gross and 140 € withheld (no capital).
test('guide 19 settlement and certificate stay consistent with guides 15 and 16', async () => {
  const { GUIDES } = await import('../content/guides.js');
  const { example } = GUIDES.find((g) => g.n === 19).es.sections.find((s) => s.certificate).certificate;
  const r = calc({ capital: example.capital, result: example.grossIncome, unit: 'eur' });
  assert.deepEqual([r.recovered, r.gross, r.tax, r.net, r.liquidation], [500000, 50000, 14000, 36000, 536000]);
  const g16 = GUIDES.find((g) => g.n === 16).es.sections.find((s) => s.declaration).declaration.example;
  assert.deepEqual(example, g16);
});

// Guide 20: corporate variant at the 25 % IRC withholding (never the 19 % IRC rate, never the 28 % IRS one).
test('guide 20 corporate settlement uses the IRC withholding', async () => {
  const { GUIDES } = await import('../content/guides.js');
  const { IRC_PT_MAINLAND } = await import('../content/irc.js');
  const s = GUIDES.find((g) => g.n === 20).es.sections.find((x) => x.settlement).settlement;
  assert.equal(s.ratePct, 25);
  assert.notEqual(s.ratePct, IRC_PT_MAINLAND.generalRates.find(([y]) => y === 2026)[1]);
  const r = calc({ capital: s.contributedCapital, result: s.grossIncome, unit: 'eur', ratePct: s.ratePct });
  assert.deepEqual([r.tax, r.net, r.liquidation], [25000, 75000, 1075000]);
  assert.equal(calc({ capital: 10000, result: 1000, unit: 'eur' }).tax, 28000); // individuals keep 28 %
  assert.equal(IRC_PT_MAINLAND.article51.confirmedForPurpleBalcony, null);
  assert.equal(IRC_PT_MAINLAND.article97.automaticDispensation, false);
});

test('euros and percent give the same result', () => {
  assert.equal(calc({ capital: 5000, result: 500, unit: 'eur' }).liquidation, 536000);
  assert.equal(convertResult({ capital: 5000, result: 10, from: 'percent', to: 'eur' }), 500);
  assert.equal(convertResult({ capital: 5000, result: 500, from: 'eur', to: 'percent' }), 10);
});

test('decimals are exact to the cent', () => {
  const r = calc({ capital: 1234.56, result: 7.5, unit: 'percent' });
  assert.equal(r.gross, 9259); // 92.592 € → 92.59 €
  assert.equal(r.tax, 2593); // 25.9252 € → 25.93 €
  assert.equal(r.liquidation, 123456 + 9259 - 2593);
});

test('losses: recovered capital and no withholding', () => {
  const r = calc({ capital: 5000, result: -20, unit: 'percent' });
  assert.equal(r.recovered, 400000);
  assert.equal(r.loss, 100000);
  assert.equal(r.tax, 0);
});

test('invalid inputs are rejected', () => {
  assert.equal(calc({ capital: null, result: 10 }).error, 'capital_required');
  assert.equal(calc({ capital: 0, result: 10 }).error, 'capital_positive');
  assert.equal(calc({ capital: 5000, result: null }).error, 'result_required');
  assert.equal(calc({ capital: 5000, result: Number.NaN }).error, 'result_required');
  assert.equal(calc({ capital: Number.POSITIVE_INFINITY, result: 10 }).error, 'capital_required');
  assert.equal(calc({ capital: 5000, result: -120, unit: 'percent' }).error, 'loss_exceeds_capital');
  assert.equal(calc({ capital: 5000, result: -6000, unit: 'eur' }).error, 'loss_exceeds_capital');
});

test('typed amounts are parsed in Spanish and plain formats', () => {
  assert.equal(parseAmount('5.000'), 5000);
  assert.equal(parseAmount('5000,50'), 5000.5);
  assert.equal(parseAmount('1.234,56 €'), 1234.56);
  assert.equal(parseAmount('-20'), -20);
  assert.equal(parseAmount('7.5'), 7.5);
  assert.equal(parseAmount(''), null);
  assert.equal(parseAmount('abc'), null);
});
