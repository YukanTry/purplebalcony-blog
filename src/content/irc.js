// Portuguese IRC (corporate income tax) reference data for companies resident in mainland Portugal under the general
// regime. Kept apart from the IRS data: never one withholding rate for individuals and companies. Values from the
// approved editorial preview (guide 20); the accountant checks them before any page using them is published.
export const IRC_PT_MAINLAND = {
  jurisdiction: 'PT',
  taxRegion: 'Portugal continental',
  taxpayerType: 'corporate',
  // Art. 94.4: 25 % withholding, normally a payment on account (94.3). Not the IRC rate.
  withholdingRatePct: 25,
  annualReturn: 'Modelo 22',
  referenceYear: 2026,
  // Art. 87 as amended by Lei 64/2025: [first year of the tax period, general rate %, status]. Later years stay
  // "legislated" (they can still change); a new law gets a new entry, never an overwrite of a past year.
  generalRates: [[2025, 20, 'historical'], [2026, 19, 'reference'], [2027, 18, 'legislated'], [2028, 17, 'legislated-from']],
  // Art. 87.2: eligible SMEs and Small Mid Caps only, on the first 50.000 € of taxable profit, from 2026.
  reducedRate: { ratePct: 15, upToTaxableBase: 50000, fromYear: 2026 },
  // Art. 51.4 (exclusion of eligible income) and art. 97 (withholding dispensation): not confirmed for Purple Balcony.
  article51: { paragraph: 4, holdingPeriodMonths: 12, confirmedForPurpleBalcony: null },
  article97: { automaticDispensation: false, confirmedForPurpleBalcony: null },
  referenceDate: '2026-12-01',
  professionalReview: 'pending',
};
