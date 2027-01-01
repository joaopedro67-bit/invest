export const esCurrencies = [
  "USD",
  "MXN",
  "EUR",
  "ARS",
  "COP",
  "CLP",
  "PEN",
] as const;
export type EsCurrency = (typeof esCurrencies)[number];

export function formatEsResult(
  value: number,
  unit: string,
  currency: EsCurrency,
) {
  if (unit === "money")
    return new Intl.NumberFormat("es", {
      style: "currency",
      currency,
      currencyDisplay: "code",
      maximumFractionDigits: Math.abs(value) > 0 && Math.abs(value) < 1 ? 4 : 2,
    }).format(value);
  if (unit === "%")
    return new Intl.NumberFormat("es", {
      style: "percent",
      maximumFractionDigits: 4,
    }).format(value / 100);
  const formatted = new Intl.NumberFormat("es", {
    maximumFractionDigits: 4,
  }).format(value);
  return unit === "units" ? formatted : formatted + " " + unit;
}
