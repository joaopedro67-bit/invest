export const maxGoalAmount = 1_000_000_000;
export const maxGoalMonths = 1200;

export type SavingsGoalInput = { target: number; saved: number } & (
  | { mode: "contribution"; months: number }
  | { mode: "duration"; monthly: number }
);

export type SavingsGoalResult =
  | { kind: "reached"; remaining: 0 }
  | { kind: "contribution"; remaining: number; monthly: number }
  | { kind: "duration"; remaining: number; months: number | null };

function toCents(value: number) {
  if (!Number.isFinite(value) || value < 0 || value > maxGoalAmount) return;
  const cents = Math.round(value * 100);
  if (cents / 100 === value) return cents;
}

export function calculateSavingsGoal(
  input: SavingsGoalInput,
): SavingsGoalResult | undefined {
  const target = toCents(input.target);
  const saved = toCents(input.saved);
  if (!target || saved === undefined) return;
  if (saved >= target) return { kind: "reached", remaining: 0 };

  const remainingCents = target - saved;
  const remaining = remainingCents / 100;
  if (input.mode === "contribution") {
    if (
      !Number.isInteger(input.months) ||
      input.months < 1 ||
      input.months > maxGoalMonths
    )
      return;
    const monthly = Math.ceil(remainingCents / input.months) / 100;
    return { kind: "contribution", remaining, monthly };
  }

  const monthlyCents = toCents(input.monthly);
  if (monthlyCents === undefined) return;
  return {
    kind: "duration",
    remaining,
    months:
      monthlyCents === 0 ? null : Math.ceil(remainingCents / monthlyCents),
  };
}
