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

function decimalRateUnits(ratePercent: number) {
  const units = Math.round(ratePercent * 1_000_000);
  if (Number.isSafeInteger(units) && units / 1_000_000 === ratePercent)
    return units;
}

function roundRationalBalance(
  rateUnits: number,
  periods: number,
  initialCents: number,
  contributionCents: number,
  timing: CompoundInput["timing"],
) {
  const denominator = 100_000_000n;
  const step = BigInt(rateUnits);
  const factor = denominator + step;
  const factorPower = factor ** BigInt(periods);
  const scale = denominator ** BigInt(periods);
  const annuity = (factorPower - scale) / step;
  const numerator =
    BigInt(initialCents) * factorPower +
    BigInt(contributionCents) *
      annuity *
      (timing === "start" ? factor : denominator);
  return Number((2n * numerator + scale) / (2n * scale));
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

  const initialCents = Math.round(initial * 100);
  const contributionCents = Math.round(contribution * 100);
  const contributedCents = initialCents + contributionCents * months;
  if (contributedCents > maxCents) return;

  const contributed = contributedCents / 100;
  const rateUnits = decimalRateUnits(ratePercent);
  // Near -100%, form the small positive factor before converting to float.
  const logRateFactor =
    ratePercent < -50 && rateUnits !== undefined
      ? Math.log((100_000_000 + rateUnits) / 100_000_000)
      : Math.log1p(ratePercent / 100);
  const logMonthlyFactor = logRateFactor / (ratePeriod === "year" ? 12 : 1);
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
  const roundingTolerance = Number.EPSILON * Math.max(1, cents) * 4;
  let balanceCents = Math.round(cents + roundingTolerance);
  if (
    rateUnits &&
    Math.abs(cents - Math.floor(cents) - 0.5) <= roundingTolerance
  ) {
    // Decimal rates give rational factors for monthly periods, or whole
    // years with no monthly deposits. Resolve close ties without floats.
    const rationalPeriods =
      ratePeriod === "month"
        ? months
        : contributionCents === 0 && months % 12 === 0
          ? months / 12
          : undefined;
    if (rationalPeriods !== undefined) {
      balanceCents =
        roundRationalBalance(
          rateUnits,
          rationalPeriods,
          initialCents,
          contributionCents,
          timing,
        ) ?? balanceCents;
    }
  }
  if (balanceCents > maxCents) return;

  return {
    balance: balanceCents / 100,
    contributed,
    interest: (balanceCents - contributedCents) / 100,
    monthlyRate,
  };
}
