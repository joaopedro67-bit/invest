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

export function formatBRL(amount: number): string {
  return brl.format(amount);
}

export function formatChange(rate: number): string {
  return percentChange.format(rate);
}
