const ref = /^[A-D](?:[1-9]|1[0-2])$/;
const number = /^[+-]?\d+(?:[.,]\d+)?$/;
export function sheetValue(
  cells: Record<string, string>,
  key: string,
  trail = new Set<string>(),
): number {
  if (!ref.test(key) || trail.has(key))
    throw Error("Referência inválida ou circular.");
  const raw = (cells[key] ?? "").trim();
  if (!raw) return 0;
  if (number.test(raw)) return Number(raw.replace(",", "."));
  const formula =
    /^=\s*([A-D][0-9]{1,2}|[+-]?\d+(?:[.,]\d+)?)\s*([+*\/-])\s*([A-D][0-9]{1,2}|[+-]?\d+(?:[.,]\d+)?)$/i.exec(
      raw,
    );
  if (!formula) throw Error("Use um número ou uma fórmula como =A1+B2.");
  const next = new Set(trail).add(key);
  const term = (value: string) =>
    number.test(value)
      ? Number(value.replace(",", "."))
      : sheetValue(cells, value.toUpperCase(), next);
  const a = term(formula[1]),
    b = term(formula[3]);
  const result =
    formula[2] === "+"
      ? a + b
      : formula[2] === "-"
        ? a - b
        : formula[2] === "*"
          ? a * b
          : a / b;
  if (!Number.isFinite(result))
    throw Error("Resultado fora do limite ou divisão por zero.");
  return result;
}
