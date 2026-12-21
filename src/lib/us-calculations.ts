import { calculateSavingsGoal } from "./savings-goal.ts";
import { convertUnits, projectAnimals, projectLoss } from "./planning-tools.ts";
import { localizedPortalTools } from "../data/portal-tools.en.ts";
import { evaluate } from "./portal.ts";
import {
  comparePayments,
  planBudget,
  planDebt,
  planFeed,
  planReserve,
  planSpending,
} from "./simulators.ts";
import { usTools } from "../data/us-tools.ts";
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

type Results = [
  label: string,
  value: number,
  unit?: "percent" | "months" | "number",
][];
export function calculateUs(slug: string, values: number[]): Results {
  if (slug === "compound-interest-calculator" && values.length === 4)
    values = [...values, 0, 0, 0];
  if (slug === "savings-calculator" && values.length === 3)
    values = [...values, 0, 0];
  if (slug === "livestock-production-calculator" && values.length === 13)
    values = [...values, 0, 0, 0, 0];
  const tool = Object.hasOwn(usTools, slug) ? usTools[slug] : undefined;
  if (!tool) throw new RangeError("Calculator unavailable.");
  if (
    values.length !== tool.fields.length ||
    tool.fields.some(([, , min, max, step = "1"], i) => {
      const value = values[i];
      return (
        !Number.isFinite(value) ||
        value < min ||
        value > max ||
        (step === "1" && !Number.isInteger(value))
      );
    })
  )
    throw new RangeError("Enter valid values within the limits shown.");
  const localized = localizedPortalTools[slug];
  if (localized) {
    try {
      const result = Object.values(evaluate(localized.source, values));
      return result.map((value, index) => {
        const label = localized.results[index];
        return [
          label.replace(/^\$/, ""),
          value,
          label.startsWith("$")
            ? undefined
            : label.endsWith("(%)")
              ? "percent"
              : "number",
        ];
      });
    } catch {
      throw new RangeError(
        "Review the entered values and make sure the calculation is possible.",
      );
    }
  }
  const [a, b, c, d, e, f, g] = values;
  switch (slug) {
    case "compound-interest-calculator": {
      const result = simulateCompoundInterest({
        initial: a,
        contribution: b,
        ratePercent: c,
        months: f === 1 ? d : d * 12,
        ratePeriod: e === 1 ? "month" : "year",
        timing: g === 1 ? "start" : "end",
      });
      if (!result)
        throw new RangeError("Try a smaller balance, return, or time span.");
      return [
        ["Projected balance", result.balance],
        ["Total contributions", result.contributed],
        ["Estimated growth", result.interest],
      ];
    }
    case "savings-calculator": {
      const goal = calculateSavingsGoal(
        d === 1
          ? {
              target: a,
              saved: b,
              mode: "duration",
              monthly: e,
            }
          : { target: a, saved: b, mode: "contribution", months: c },
      );
      if (!goal) throw new RangeError("Check your savings goal inputs.");
      if (d === 1) {
        if (goal.kind === "reached")
          return [
            ["Months to reach the goal", 0, "months"],
            ["Remaining savings goal", 0],
          ];
        if (goal.kind !== "duration" || goal.months === null)
          throw new RangeError(
            "Enter a positive monthly contribution to calculate the time needed.",
          );
        return [
          ["Months to reach the goal", goal.months, "months"],
          ["Remaining savings goal", goal.remaining],
        ];
      }
      return [
        [
          "Monthly savings needed",
          goal.kind === "contribution" ? goal.monthly : 0,
        ],
        ["Remaining savings goal", goal.remaining],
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
    case "student-loan-calculator":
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
    case "401k-calculator": {
      const annualEmployee = (b * c) / 100;
      const annualMatch = (b * Math.min(c, e) * d) / 10000;
      const projected = balance(a, (annualEmployee + annualMatch) / 12, f, g);
      return [
        ["Annual employee contributions", annualEmployee],
        ["Annual employer match", annualMatch],
        ["Projected balance", projected.balance],
        ["Estimated growth", projected.interest],
      ];
    }
    case "roth-ira-calculator": {
      const rate = c / 100;
      const growth = d * Math.log1p(rate);
      const contributed = a + b * d;
      const projected =
        a * Math.exp(growth) + b * (rate === 0 ? d : Math.expm1(growth) / rate);
      if (
        !Number.isFinite(projected) ||
        projected > Number.MAX_SAFE_INTEGER / 100
      ) {
        throw new RangeError("Try a smaller balance, return, or time span.");
      }
      return [
        ["Projected balance", projected],
        ["Total contributed", contributed],
        ["Estimated growth", projected - contributed],
      ];
    }
    case "mortgage-refinance-calculator": {
      const current = payment(a, b, c);
      const refinanced = payment(a, d, e);
      const savings = current - refinanced;
      const difference = current * c - refinanced * e - f;
      const breakEven = savings > 0 ? Math.ceil(f / savings) : Infinity;
      const results: Results = [
        ["Current monthly payment", current],
        ["New monthly payment", refinanced],
        ["Monthly savings (negative means higher payments)", savings],
        [
          "Total savings after costs (negative means higher total cost)",
          difference,
        ],
      ];
      if (f === 0) results.push(["No closing costs to recover", 0, "months"]);
      else if (breakEven <= Math.min(c, e))
        results.push(["Simple break-even", breakEven, "months"]);
      return results;
    }
    case "apy-calculator": {
      const yieldRate = Math.expm1(c * Math.log1p(b / (100 * c)));
      return [
        ["Annual percentage yield", yieldRate * 100, "percent"],
        ["Interest earned in one year", a * yieldRate],
        ["Balance after one year", a * (1 + yieldRate)],
      ];
    }
    case "monthly-budget-calculator": {
      const result = planBudget({
        income: Math.round(a * 100),
        fixed: Math.round(b * 100),
        variable: Math.round(c * 100),
        savings: Math.round(d * 100),
      });
      return [
        ["Total monthly expenses", result.expenses / 100],
        ["Cash left before savings", result.balance / 100],
        ["Cash left after savings", result.afterGoal / 100],
        ["Share of income spent", result.share * 100, "percent"],
      ];
    }
    case "emergency-fund-calculator": {
      const result = planReserve(
        Math.round(a * 100),
        b,
        Math.round(c * 100),
        d,
      );
      return [
        ["Savings target", result.goal / 100],
        ["Still needed", result.remaining / 100],
        ["Monthly savings needed", result.monthly / 100],
      ];
    }
    case "installments-vs-upfront-calculator": {
      const result = comparePayments(
        Math.round(a * 100),
        Math.round(b * 100),
        c,
      );
      return [
        ["Total installments", result.total / 100],
        ["Difference vs. upfront", result.difference / 100],
        ["Percentage difference", result.relative * 100, "percent"],
      ];
    }
    case "spending-cut-calculator": {
      if (c > b)
        throw new RangeError("The reduction cannot exceed current expenses.");
      const result = planSpending(
        Math.round(a * 100),
        Math.round(b * 100),
        Math.round(c * 100),
      );
      return [
        ["Monthly cash left before reduction", result.before / 100],
        ["Monthly cash left after reduction", result.after / 100],
        ["Estimated yearly savings", result.yearly / 100],
      ];
    }
    case "credit-card-payoff-calculator": {
      const debt = Math.round(a * 100);
      const rate = Math.round(b * 1000);
      const rateDivisor = 1200000;
      const payment = Math.round(c * 100);
      if (payment <= Math.round((debt * rate) / rateDivisor)) {
        throw new RangeError(
          "Increase the monthly payment above the first month's interest.",
        );
      }
      let result;
      try {
        result = planDebt(
          { debt, rate, payment, extra: Math.round(d * 100) },
          rateDivisor,
        );
      } catch {
        throw new RangeError(
          "The balance would take more than 1,200 months to repay. Increase the payment.",
        );
      }
      return [
        ["Current payoff time", result.current.months, "months"],
        [
          "Payoff time with extra payments",
          result.accelerated.months,
          "months",
        ],
        ["Current total interest", result.current.total / 100],
        ["Interest with extra payments", result.accelerated.total / 100],
        ["Interest saved", result.savings / 100],
        ["Months saved", result.monthsSaved, "months"],
      ];
    }
    case "feed-cost-and-conversion-calculator": {
      if (e === 1 && f <= 0)
        throw new RangeError(
          "Enter a positive bag weight when pricing by the bag.",
        );
      const result = planFeed({
        animals: a,
        intake: b,
        days: c,
        gain: g,
        ...(e === 0 ? { kgPrice: d } : { bagPrice: d }),
        ...(f > 0 ? { weight: f } : {}),
      });
      const output: Results = [
        ["Total feed (kg)", result.kg, "number"],
        ["Daily batch cost", result.daily],
        ["Total cost", result.total],
        ["Cost per animal", result.perAnimal],
        ["Feed conversion (kg of feed per kg gained)", result.ratio, "number"],
        ["Cost per kg gained", result.perGain],
      ];
      if (result.bags !== undefined)
        output.splice(1, 0, ["Equivalent bags", result.bags, "number"]);
      return output;
    }
    case "livestock-loss-calculator": {
      const result = projectLoss(a, b, c, d);
      return [
        ["Animals lost", result.lost, "number"],
        ["Animals remaining", result.remaining, "number"],
        ["Estimated profit before losses", result.before],
        ["Estimated profit after losses", result.after],
        ["Estimated loss in revenue", result.revenueLoss],
        ["Cost per animal before losses", result.initialUnitCost],
        ...(result.finalUnitCost === null
          ? []
          : [
              [
                "Cost per surviving animal",
                result.finalUnitCost,
              ] as Results[number],
            ]),
      ];
    }
    case "feed-and-egg-unit-converter": {
      const unit = (["kg", "saco", "ovo", "duzia", "caixa"] as const)[b];
      const result = convertUnits(a, unit, c, d, e);
      return result.eggs
        ? [
            ["Eggs", result.base, "number"],
            ["Dozens", result.equivalent, "number"],
            ["Equivalent cases", result.packages, "number"],
            ["Cost per egg", result.basePrice],
            ["Cost per dozen", result.equivalentPrice],
            ["Cost per case", result.packagePrice],
          ]
        : [
            ["Weight (kg)", result.base, "number"],
            ["Equivalent bags", result.packages, "number"],
            ["Cost per kilogram", result.basePrice],
            ["Cost per bag", result.packagePrice],
          ];
    }
    case "livestock-production-calculator": {
      const [
        ,
        ,
        ,
        ,
        ,
        ,
        ,
        price,
        priceUnit,
        wholeBags,
        salePrice,
        saleIndex,
        acquisition,
        durationUnit,
        health,
        management,
        transport,
      ] = values;
      const days = b * (durationUnit === 1 ? 30 : 1);
      if (days > 36500) throw new RangeError("Choose a shorter period.");
      const saleUnit = (["kg", "animal", "egg", "dozen"] as const)[saleIndex];
      const result = projectAnimals({
        count: a,
        days,
        initialWeight: c,
        dailyOutput: d,
        feed: e,
        feedUnit: (["day", "month", "bags"] as const)[f],
        bagKg: g,
        feedPrice: price,
        pricePerBag: priceUnit === 1,
        wholeBags: wholeBags === 1,
        salePrice,
        saleUnit,
        extras: acquisition + health + management + transport,
      });
      const output: Results = [
        [
          saleUnit === "egg" || saleUnit === "dozen"
            ? "Eggs produced"
            : "Estimated final batch weight (kg)",
          result.output,
          "number",
        ],
        ["Feed (kg)", result.feedKg, "number"],
        ["Equivalent feed bags", result.bags, "number"],
        ["Whole feed bags needed", result.fullBags, "number"],
        ["Feed cost", result.feedCost],
        ["Total cost", result.cost],
        ["Estimated revenue", result.revenue],
        ["Estimated profit", result.balance],
        ["Estimated profit per animal", result.perAnimal],
      ];
      output.push([
        saleUnit === "egg" || saleUnit === "dozen"
          ? "Eggs per bird"
          : "Final weight per animal (kg)",
        result.outputPerAnimal,
        "number",
      ]);
      if (result.margin !== null)
        output.push(["Estimated profit margin", result.margin, "percent"]);
      if (result.perSaleUnit !== null)
        output.push(["Estimated profit per unit sold", result.perSaleUnit]);
      return output;
    }
    case "overtime-pay-calculator":
      return [
        ["Regular gross pay", a * b],
        ["Overtime gross pay", a * c * d],
        ["Total gross pay", a * (b + c * d)],
      ];
    case "take-home-pay-calculator":
      return [
        ["Total deductions", b + c + d],
        ["Estimated take-home pay", a - b - c - d],
      ];
    case "cattle-carcass-cost-calculator": {
      const carcass = (a * b) / 100;
      return [
        ["Estimated carcass weight (lb)", carcass, "number"],
        ["Cost per pound of carcass", c / carcass],
      ];
    }
    case "land-area-converter-calculator": {
      const sqm = a * [4046.8564224, 10000, 1][b];
      return [
        ["Acres", sqm / 4046.8564224, "number"],
        ["Hectares", sqm / 10000, "number"],
        ["Square meters", sqm, "number"],
      ];
    }
    default:
      throw new RangeError("Calculator unavailable.");
  }
}
