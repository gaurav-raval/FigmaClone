export const PAYOUTS = ["Quarterly", "Half yearly", "Yearly", "At Maturity"];

// Compounds per year for each payout option
export const FREQUENCY = {
  Quarterly: 4,
  "Half yearly": 2,
  Yearly: 1,
  "At Maturity": 0, // 0 => simple interest
};

// M = P(1 + r/100n)^(nt), or M = P + (P*r*t)/100 when payout is At Maturity
export function maturityAmount(p, r, t, payout = "At Maturity") {
  const n = FREQUENCY[payout] ?? 0;
  if (n === 0) return p + (p * r * t) / 100;
  return p * Math.pow(1 + r / (100 * n), n * t);
}

// Interest = M - P
export function interestEarned(p, r, t, payout = "At Maturity") {
  return maturityAmount(p, r, t, payout) - p;
}

// Tenure given in days -> years
export function yearsFromDays(days) {
  return days / 365;
}

// Interest accrued at the end of each year
export function yearlySeries(p, r, t, payout = "At Maturity") {
  const years = Math.max(1, Math.round(t));
  return Array.from({ length: years }, (_, i) => ({
    year: i + 1,
    value: interestEarned(p, r, i + 1, payout),
  }));
}

// Total % return over the whole tenure, derived from the actual maturity value
export function cumulativeRate(p, r, t, payout = "At Maturity") {
  if (p <= 0) return 0;
  return (interestEarned(p, r, t, payout) / p) * 100;
}

export const inr = (v) => "₹" + Math.round(v).toLocaleString("en-IN");
