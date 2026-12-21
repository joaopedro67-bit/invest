import { simulateCompoundInterest } from "./compound-interest.ts";

function balance(
  initial: number,
  contribution: number,
  ratePercent: number,
  years: number,
) {
  // Round only the reported results for USD display, not monthly cash flows.
  const result = simulateCompoundInterest({
    initial,
    contribution,
    ratePercent,
    months: years * 12,
    ratePeriod: "year",
    timing: "end",
  });
  // The shared calculator enforces the site's supported balance limit.
  if (!result)
    throw new RangeError("Try a smaller balance, return, or time span.");
  return result;
}

function payment(amount: number, annualRate: number, months: number) {
  const monthly = annualRate / 1200;
  return monthly === 0
    ? amount / months
    : (amount * monthly) / -Math.expm1(-months * Math.log1p(monthly));
}

type Results = [string, number][];
export function calculateUs(slug: string, values: number[]): Results {
  const [a, b, c, d, e, f] = values;
  switch (slug) {
    case "compound-interest-calculator": {
      const result = balance(a, b, c, d);
      return [
        ["Projected balance", result.balance],
        ["Total contributions", result.contributed],
        ["Estimated growth", result.interest],
      ];
    }
    case "savings-calculator": {
      const remaining = Math.max(0, Math.round(a * 100) - Math.round(b * 100));
      return [
        ["Monthly savings needed", Math.ceil(remaining / c) / 100],
        ["Remaining savings goal", remaining / 100],
      ];
    }
    case "investment-calculator":
      return [
        ["Scenario A balance", balance(a, b, d, c).balance],
        ["Scenario B balance", balance(a, b, e, c).balance],
      ];
    case "mortgage-calculator": {
      if (b > a)
        throw new RangeError("Down payment cannot exceed the home price.");
      const monthly = payment(a - b, c, d * 12);
      return [
        ["Monthly principal and interest", monthly],
        ["Estimated monthly housing cost", monthly + e / 12 + f],
        ["Total loan interest", monthly * d * 12 - (a - b)],
      ];
    }
    case "loan-calculator": {
      const monthly = payment(a, b, c);
      return [
        ["Monthly payment", monthly],
        ["Total interest", monthly * c - a],
        ["Total repaid", monthly * c],
      ];
    }
    case "retirement-calculator": {
      const result = balance(a, b, c, d);
      return [
        ["Projected savings", result.balance],
        ["In today's dollars", result.balance / (1 + e / 100) ** d],
      ];
    }
    case "inflation-calculator": {
      const factor = (1 + b / 100) ** c;
      return [
        ["Estimated future cost", a * factor],
        ["Purchasing power in today's dollars", a / factor],
      ];
    }
    default:
      throw new RangeError("Calculator unavailable.");
  }
}
