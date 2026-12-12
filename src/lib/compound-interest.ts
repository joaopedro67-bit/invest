export const maxMonths = 1200;
export const maxAmount = 1_000_000_000;
const maxCents = maxAmount * 100;

export interface CompoundInput {
  initial: number;
  contribution: number;
  ratePercent: number;
  ratePeriod: "month" | "year";
  months: number;
  timing: "start" | "end";
}

function validAmount(value: number) {
  return (
    value >= 0 && value <= maxAmount && Math.round(value * 100) / 100 === value
  );
}

export function simulateCompoundInterest(input: CompoundInput) {
  const { initial, contribution, ratePercent, ratePeriod, months, timing } =
    input;
  if (
    !validAmount(initial) ||
    !validAmount(contribution) ||
    !Number.isFinite(ratePercent) ||
    ratePercent <= -100 ||
    !Number.isInteger(months) ||
    months < 0 ||
    months > maxMonths ||
    (ratePeriod !== "month" && ratePeriod !== "year") ||
    (timing !== "start" && timing !== "end")
  )
    return;

  const contributedCents =
    Math.round(initial * 100) + Math.round(contribution * 100) * months;
  if (contributedCents > maxCents) return;

  const contributed = contributedCents / 100;
  const logMonthlyFactor =
    Math.log1p(ratePercent / 100) / (ratePeriod === "year" ? 12 : 1);
  const monthlyRate = Math.expm1(logMonthlyFactor);
  if (months === 0 || contributedCents === 0 || monthlyRate === 0) {
    return { balance: contributed, contributed, interest: 0, monthlyRate };
  }

  const logPeriod = logMonthlyFactor * months;
  const futureInitial = initial === 0 ? 0 : initial * Math.exp(logPeriod);
  // The annuity factor uses expm1 to preserve precision for rates near zero.
  const annuity = Math.expm1(logPeriod) / monthlyRate;
  const contributionFactor =
    timing === "start" ? Math.exp(logMonthlyFactor) : 1;
  const futureContributions =
    contribution === 0 ? 0 : contribution * annuity * contributionFactor;
  const cents = (futureInitial + futureContributions) * 100;
  if (!Number.isFinite(cents)) return;
  // Restore a half-cent tie if floating point placed it just below the midpoint.
  const roundingTolerance = Number.EPSILON * Math.max(1, cents) * 4;
  const balanceCents = Math.round(cents + roundingTolerance);
  if (balanceCents > maxCents) return;

  return {
    balance: balanceCents / 100,
    contributed,
    interest: (balanceCents - contributedCents) / 100,
    monthlyRate,
  };
}
