export const units = {
  kg: 1,
  arroba: 15,
  ovo: 1,
  duzia: 12,
} as const;

// A casa dos centavos continua distinguível dentro desta faixa.
export const planningMoneyLimit = 1_000_000_000_000;

export function parsePlanningNumber(raw: string): number {
  const value = raw.trim();
  if (!/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d+)?$/.test(value)) return NaN;
  return Number(value.replaceAll(".", "").replace(",", "."));
}

export type FeedUnit = "day" | "month" | "bags";

export function projectAnimals(input: {
  count: number;
  days: number;
  initialWeight: number;
  dailyOutput: number;
  feed: number;
  feedUnit: FeedUnit;
  bagKg: number;
  feedPrice: number;
  pricePerBag: boolean;
  wholeBags: boolean;
  salePrice: number;
  saleUnit: "kg" | "animal" | "egg" | "dozen";
  extras: number;
}) {
  const { count, days, bagKg } = input;
  const feedKg =
    input.feedUnit === "bags"
      ? input.feed * bagKg
      : input.feed * count * (input.feedUnit === "month" ? days / 30 : days);
  const bags = input.feedUnit === "bags" ? input.feed : feedKg / bagKg;
  const nearestBag = Math.round(bags);
  const fullBags =
    nearestBag > 0 &&
    Math.abs(bags - nearestBag) <= Number.EPSILON * 4 * nearestBag
      ? nearestBag
      : Math.ceil(bags);
  const pricedBags = input.wholeBags ? fullBags : bags;
  const feedCost =
    pricedBags * input.feedPrice * (input.pricePerBag ? 1 : bagKg);
  const eggs = input.saleUnit === "egg" || input.saleUnit === "dozen";
  const outputPerAnimal =
    (eggs ? 0 : input.initialWeight) + input.dailyOutput * days;
  const output = outputPerAnimal * count;
  const saleQuantity =
    input.saleUnit === "animal"
      ? count
      : output / (input.saleUnit === "dozen" ? 12 : 1);
  const cost = feedCost + input.extras;
  const revenue = saleQuantity * input.salePrice;
  const balance = revenue - cost;
  return {
    feedKg,
    bags,
    fullBags,
    feedCost,
    outputPerAnimal,
    output,
    cost,
    revenue,
    balance,
    margin: revenue > 0 ? (balance / revenue) * 100 : null,
    perAnimal: balance / count,
    perSaleUnit: saleQuantity > 0 ? balance / saleQuantity : null,
  };
}

export type ConversionUnit = keyof typeof units | "saco" | "caixa";

export function convertUnits(
  quantity: number,
  unit: ConversionUnit,
  bagKg: number,
  boxEggs: number,
  price: number,
) {
  const eggs = unit === "ovo" || unit === "duzia" || unit === "caixa";
  const base =
    quantity *
    (unit === "saco" ? bagKg : unit === "caixa" ? boxEggs : units[unit]);
  const packageSize = eggs ? boxEggs : bagKg;
  return {
    eggs,
    base,
    equivalent: base / (eggs ? units.duzia : units.arroba),
    packages: base / packageSize,
    basePrice: price / base,
    equivalentPrice: (price / base) * (eggs ? units.duzia : units.arroba),
    packagePrice: (price / base) * packageSize,
  };
}

export function projectLoss(
  count: number,
  rate: number,
  cost: number,
  price: number,
) {
  const lost = Math.round((count * rate) / 100);
  const remaining = count - lost;
  const before = count * price - cost;
  const after = remaining * price - cost;
  return {
    lost,
    remaining,
    before,
    after,
    revenueLoss: lost * price,
    initialUnitCost: cost / count,
    finalUnitCost: remaining > 0 ? cost / remaining : null,
  };
}

export function projectInflation(value: number, rate: number, periods: number) {
  const logFactor = Math.log1p(rate / 100) * periods;
  return {
    inflation: Math.expm1(logFactor) * 100,
    needed: value * Math.exp(logFactor),
    purchasingPower: value * Math.exp(-logFactor),
    purchasingPowerLoss: -value * Math.expm1(-logFactor),
    nominalIncrease: value * Math.expm1(logFactor),
  };
}
