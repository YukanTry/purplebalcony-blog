// Portuguese IRS reference data, one record per tax year, jurisdiction and region: a later year gets its own record,
// it never overwrites this one. Values from the approved editorial preview (guide 17); the accountant checks them
// against the official text before any page using them is published.
export const IRS_PT_MAINLAND_2026 = {
  jurisdiction: 'PT',
  taxRegion: 'Portugal continental',
  taxYear: 2026,
  taxpayerType: 'individual',
  // Art. 68, as amended in November 2026 (Decreto-Lei 212/2026): [upper limit in € (null = no limit), marginal rate %].
  marginalRates: [[8342, 12.2], [12587, 15.2], [17838, 20.7], [23089, 23.6], [29397, 30.6], [43090, 34.6], [46566, 43.1], [86634, 44.6], [null, 48]],
  // Art. 68-A, additional solidarity rates: [from €, up to € (null = no limit), rate %]. Never added to every bracket.
  solidarityRates: [[80000, 250000, 2.5], [250000, null, 5]],
  // Art. 40-A.3: 50 % inclusion when all its conditions are met; not confirmed for Purple Balcony.
  article40A: { inclusionPct: 50, confirmedForPurpleBalcony: null },
  referenceDate: '2026-12-01',
  professionalReview: 'pending',
};
