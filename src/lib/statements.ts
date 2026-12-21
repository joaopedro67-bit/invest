type Transaction = { name: string; date: string; amount: number };
function transaction(name: string, date: string, raw: string): Transaction {
  const amount = Number(raw);
  const parsed = new Date(date + "T00:00:00Z");
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(+parsed) ||
    parsed.toISOString().slice(0, 10) !== date ||
    !Number.isFinite(amount) ||
    amount === 0 ||
    Math.abs(amount) > 1e9
  )
    throw Error("Data ou valor inválido no extrato.");
  return {
    name: name.trim().slice(0, 120) || "Movimentação do extrato",
    date,
    amount,
  };
}
export function parseStatement(
  text: string,
  format: "csv" | "ofx",
  currency: "BRL" | "USD" = "BRL",
) {
  if (text.length > 2_000_000) throw Error("O arquivo excede o limite.");
  const entries: Transaction[] = [];
  if (format === "csv") {
    const rows = text
      .replace(/^\uFEFF/, "")
      .trim()
      .split(/\r?\n/);
    if (
      rows.shift()?.trim().toLowerCase() !==
      (currency === "USD" ? "date;description;amount" : "data;descricao;valor")
    )
      throw Error(
        currency === "USD"
          ? "Use the header date;description;amount."
          : "Use o cabeçalho data;descricao;valor.",
      );
    for (const row of rows) {
      const match =
        /^(\d{4}-\d{2}-\d{2});(?:"((?:[^"]|"")*)"|([^;]*));([+-]?\d+(?:[,.]\d{1,2})?)$/.exec(
          row.trim(),
        );
      if (!match)
        throw Error("Linha CSV inválida. Confira o formato do extrato.");
      entries.push(
        transaction(
          (match[2] ?? match[3]).replaceAll('""', '"'),
          match[1],
          match[4].replace(",", "."),
        ),
      );
    }
  } else {
    const currencies = Array.from(
      text.matchAll(/<CURDEF>([A-Z]{3})/gi),
      (match) => match[1].toUpperCase(),
    );
    if (!currencies.length || currencies.some((value) => value !== currency))
      throw Error(
        currency === "USD"
          ? "Use an OFX file marked USD."
          : "Use um arquivo OFX identificado em reais (BRL).",
      );
    const blocks = Array.from(
      text.matchAll(/<STMTTRN\s*>([\s\S]*?)<\/STMTTRN\s*>/gi),
    );
    if (!blocks.length) throw Error("Nenhuma transação OFX encontrada.");
    for (const [, block] of blocks) {
      const field = (tag: string) =>
        new RegExp("<" + tag + ">([^<\r\n]*)", "i").exec(block)?.[1].trim() ??
        "";
      const date = field("DTPOSTED")
        .slice(0, 8)
        .replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
      const raw = field("TRNAMT");
      if (!/^[+-]?\d+(?:\.\d{1,2})?$/.test(raw))
        throw Error("Valor OFX inválido.");
      entries.push(transaction(field("MEMO") || field("NAME"), date, raw));
    }
  }
  if (!entries.length || entries.length > 1000)
    throw Error("Importe entre 1 e 1.000 movimentações por vez.");
  return entries;
}
