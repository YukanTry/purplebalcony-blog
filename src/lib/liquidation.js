// Illustrative liquidation of one project (guide 9 and the Comodín 01 calculator share this, in every language).
// Everything is computed in euro cents (integers) to avoid floating-point errors; amounts round half up to the cent.
// The rate is an illustrative assumption (resident individual, general 28% final withholding, art. 71.1.a CIRS),
// pending the accountant's review: change it here only, never per page or per language.
export const ILLUSTRATIVE_TAX_RATE_PCT = 28;

export const EXAMPLE = { capital: 5000, result: 10, unit: 'percent' };

const MAX_CAPITAL = 100_000_000; // technical input limit, not a business rule
const MAX_RESULT_PCT = 100_000; // technical limit: gains are not capped as if returns had a ceiling

const toCents = (euros) => Math.round(euros * 100);
const isNumber = (v) => typeof v === 'number' && Number.isFinite(v);

// Parses what a reader types ("5.000", "5000,50", "-20") into a number, or null.
export const parseAmount = (text) => {
  const s = String(text ?? '').trim().replace(/\s|€|%/g, '');
  if (s === '' || s === '-' || s === '+') return null;
  const normalized = /,\d{1,2}$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s.replace(/[.,](?=\d{3}(\D|$))/g, '');
  const n = Number(normalized);
  return Number.isFinite(n) ? n : null;
};

// capital in euros; result in percent of capital or in euros (unit: 'percent' | 'eur').
// Returns { ok: true, ... amounts in cents } or { ok: false, error }.
export const calculateIllustrativeLiquidation = ({ capital, result, unit = 'percent', ratePct = ILLUSTRATIVE_TAX_RATE_PCT }) => {
  if (!isNumber(capital)) return { ok: false, error: 'capital_required' };
  if (capital <= 0) return { ok: false, error: 'capital_positive' };
  if (capital > MAX_CAPITAL) return { ok: false, error: 'capital_too_large' };
  if (!isNumber(result)) return { ok: false, error: 'result_required' };

  const C = toCents(capital);
  const B = unit === 'percent' ? Math.round((C * result) / 100) : toCents(result);
  if (unit === 'percent' && Math.abs(result) > MAX_RESULT_PCT) return { ok: false, error: 'result_too_large' };
  if (-B > C) return { ok: false, error: 'loss_exceeds_capital' };

  const T = Math.round((Math.max(B, 0) * ratePct) / 100);
  const N = B - T;
  const L = C + N;
  return {
    ok: true,
    capital: C,
    gross: B,
    tax: T,
    net: N,
    liquidation: L,
    recovered: Math.min(C, L),
    netGain: Math.max(N, 0),
    loss: Math.max(-N, 0),
    netPct: (N / C) * 100,
  };
};

// Guide 16: what goes into Annex E (table 4B) for an illustrative settlement when the investor opts for englobamento.
// The declared income is the gross income times the inclusion rate of the scenario (100 %, or 50 % under art. 40-A
// only if all its conditions are met); the capital is never income and the withholding actually made is never reduced.
// No final tax or refund is computed. Amounts in cents.
export const illustrativeDeclaration = ({ capital, grossIncome, inclusionPct }) => {
  const r = calculateIllustrativeLiquidation({ capital, result: grossIncome, unit: 'eur' });
  return { ...r, declared: Math.round((Math.max(r.gross, 0) * inclusionPct) / 100), withheld: r.tax };
};

// Guide 17: the same gross income under three isolated treatments: final 28 % withholding, englobamento of the full
// income, and englobamento with the art. 40-A inclusion. Only the guide's simplified example (one marginal rate for
// the whole extra base, everything else unchanged): never a tax return, never a refund. Amounts in cents.
export const illustrativeTaxScenarios = ({ grossIncome, marginalRatePct, scenarios }) => {
  const gross = toCents(grossIncome);
  const withheld = Math.round((gross * ILLUSTRATIVE_TAX_RATE_PCT) / 100);
  return scenarios.map((s) => {
    const base = Math.round((gross * s.inclusionPct) / 100);
    const ratePct = s.finalWithholding ? ILLUSTRATIVE_TAX_RATE_PCT : marginalRatePct;
    const tax = Math.round((base * ratePct) / 100);
    return { ...s, gross, base, ratePct, tax, withheld, difference: tax - withheld, net: gross - tax };
  });
};

// Unit switch keeping the same economic result: euros ⇄ percent of capital.
export const convertResult = ({ capital, result, from, to }) => {
  if (from === to || !isNumber(capital) || capital <= 0 || !isNumber(result)) return result;
  const value = to === 'percent' ? (result / capital) * 100 : (capital * result) / 100;
  return Math.round(value * 100) / 100;
};
