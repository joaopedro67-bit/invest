const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const percentChange = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: "exceptZero",
});

const exchangeRate = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});

export function formatBRL(amount: number): string {
  return brl.format(amount);
}

export function formatExchangeRate(rate: number): string {
  return exchangeRate.format(rate);
}

export function formatChange(rate: number): string {
  return percentChange.format(rate);
}

export function quoteChange(change: number | null): string {
  if (change === null) return "Variação indisponível";
  const formatted = formatChange(change);
  const direction = formatted.startsWith("+")
    ? "Alta"
    : formatted.startsWith("-")
      ? "Queda"
      : "Sem variação";
  return `${direction} · ${formatted}`;
}
