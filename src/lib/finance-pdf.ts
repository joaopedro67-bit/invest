const encode = (line: string) =>
  [...line.normalize("NFC")]
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code >= 32 && code <= 126)
        return /[()\\]/.test(char) ? "\\" + char : char;
      if (code >= 160 && code <= 255)
        return "\\" + code.toString(8).padStart(3, "0");
      return char === "–" || char === "—" ? "-" : "?";
    })
    .join("");

// Built-in Helvetica keeps the report local and its text selectable.
export function financePdf(title: string, rows: string[]) {
  const lines = rows.flatMap(
    (line) => line.match(/.{1,86}(?:\s|$)|.{1,86}/gu) ?? [""],
  );
  const pageCount = Math.max(1, Math.ceil(lines.length / 42));
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Count ${pageCount} /Kids [${Array.from({ length: pageCount }, (_, index) => `${4 + index * 2} 0 R`).join(" ")}] >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  ];
  for (let index = 0; index < pageCount; index++) {
    const page = 4 + index * 2;
    const display = lines.slice(index * 42, index * 42 + 42);
    const stream = [
      "BT /F1 14 Tf 42 792 Td",
      `(${encode(title)}) Tj`,
      "/F1 10 Tf 0 -24 Td 16 TL",
      ...display.map((line) => `(${encode(line)}) Tj T*`),
      "ET",
    ].join("\n");
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${page + 1} 0 R >>`,
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    );
  }
  let file = "%PDF-1.4\n";
  const offsets = objects.map((object, index) => {
    const start = file.length;
    file += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return start;
  });
  const xref = file.length;
  return (
    file +
    `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n` +
    offsets
      .map((offset) => String(offset).padStart(10, "0") + " 00000 n \n")
      .join("") +
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  );
}
