import { readFile, writeFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
export default {
  name: "simula-offline",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true })).map((path) =>
        path.replaceAll("\\", "/"),
      );
      const prohibited = files.filter((path) =>
        /\.(?:xlsx|xlsm|xlsb|xls|ods|zip|7z|rar)$/i.test(path),
      );
      if (prohibited.length)
        throw new Error(
          "Arquivos de planilha ou pacotes no build público: " +
            prohibited.join(", "),
        );
      const paths = files
        .filter((path) =>
          /^(_astro\/.*\.(css|js|webp)|styles\/.*|(?:.*\/)?index\.html|app\.webmanifest|.*\.png|favicon\.ico)$/.test(
            path,
          ),
        )
        .sort();
      const hash = createHash("sha256");
      for (const path of paths)
        hash.update(path).update(await readFile(join(root, path)));
      const worker = await readFile(
        new URL("./worker.txt", import.meta.url),
        "utf8",
      );
      await writeFile(
        join(root, "sw.js"),
        "const version=" +
          JSON.stringify(hash.update(worker).digest("hex").slice(0, 16)) +
          ",assets=" +
          JSON.stringify(
            paths.map((path) => "./" + path.replace(/index\.html$/, "")),
          ) +
          ";\n" +
          worker,
      );
    },
  },
};
