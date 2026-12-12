export function parseAmount(input: string): number | undefined {
  const value = input.trim();
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(value)) return;
  const amount = Number(value.replaceAll(".", "").replace(",", "."));
  if (Number.isSafeInteger(Math.round(amount * 100))) return amount;
}

export function convertAmount(
  amount: number,
  rate: number,
  toBRL: boolean,
): number {
  return toBRL ? amount * rate : amount / rate;
}
