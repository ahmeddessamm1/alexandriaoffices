// Pure calculation helpers shared by the calculator pages (build-time examples) and their browser scripts.

/** InstaPay transfer fee since 1 April 2025: 0.1% of the amount, at least EGP 0.50, at most EGP 20. */
export const INSTAPAY = { rate: 0.001, min: 0.5, max: 20 };
export function instapayFee(amount: number) {
  if (!(amount > 0)) return 0;
  return Math.min(INSTAPAY.max, Math.max(INSTAPAY.min, amount * INSTAPAY.rate));
}

/** Simplified tax regime for small enterprises (Law No. 6 of 2025): a flat % of total annual turnover, by bracket. */
export const SIMPLIFIED = [
  { upTo: 500_000, rate: 0.004 },
  { upTo: 2_000_000, rate: 0.005 },
  { upTo: 3_000_000, rate: 0.0075 },
  { upTo: 10_000_000, rate: 0.01 },
  { upTo: 20_000_000, rate: 0.015 },
];
export const SIMPLIFIED_CEILING = 20_000_000;
export function simplifiedTax(turnover: number) {
  if (!(turnover > 0)) return { eligible: true, rate: SIMPLIFIED[0].rate, tax: 0, index: 0 };
  if (turnover > SIMPLIFIED_CEILING) return { eligible: false, rate: 0, tax: 0, index: -1 };
  const index = SIMPLIFIED.findIndex((b, i) => (i === SIMPLIFIED.length - 1 ? turnover <= b.upTo : turnover < b.upTo));
  const rate = SIMPLIFIED[index].rate;
  return { eligible: true, rate, tax: turnover * rate, index };
}

export const egp = (n: number, digits = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
export const pct = (r: number, digits = 2) => `${(r * 100).toFixed(digits).replace(/\.?0+$/, '')}%`;

/** Payroll parameters by year. Social insurance: Law 148/2019 rates; limits rise each January.
 *  2026 limits: NOSI (EGP 2,700–16,700). 2027 limits as reported in November 2026 (EGP 3,200–19,300). */
export const PAYROLL = {
  2026: { minWage: 7000, insMin: 2700, insMax: 16700 },
  2027: { minWage: 8500, insMin: 3200, insMax: 19300 },
} as const;
export type PayrollYear = keyof typeof PAYROLL;
export const SI = { employer: 0.1875, employee: 0.11 };
export const RAISE = { rate: 0.03, floor: 350 };

export function employerCost(gross: number, year: PayrollYear, insurable?: number) {
  const p = PAYROLL[year];
  const base = insurable && insurable > 0 ? insurable : gross;
  const insWage = Math.min(p.insMax, Math.max(p.insMin, base));
  const employerSI = insWage * SI.employer;
  const employeeSI = insWage * SI.employee;
  const monthly = gross + employerSI;
  const raise = year >= 2027 ? Math.max(RAISE.floor, insWage * RAISE.rate) : insWage * RAISE.rate;
  return { insWage, employerSI, employeeSI, monthly, annual: monthly * 12, belowMin: gross > 0 && gross < p.minWage, minWage: p.minWage, raise };
}

/** Old-rent non-residential leases: rent raised to 5x the legal rent, then +15% a year, for five years.
 *  Companies and other legal persons: Law 10/2022 (from March 2022, leases end March 2027).
 *  Individuals (natural persons): Law 164/2025 (from the first rent due after 4 August 2025, leases end August 2030). */
export const OLD_RENT = { multiplier: 5, step: 0.15, years: 5 };
export function oldRentSchedule(base: number) {
  const rows: { year: number; factor: number; monthly: number; annual: number; cumulative: number }[] = [];
  let cumulative = 0;
  for (let i = 0; i < OLD_RENT.years; i++) {
    const factor = OLD_RENT.multiplier * (1 + OLD_RENT.step) ** i;
    const monthly = base * factor;
    cumulative += monthly * 12;
    rows.push({ year: i + 1, factor, monthly, annual: monthly * 12, cumulative });
  }
  return rows;
}
