import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (name) =>
  readFileSync(new URL("../" + name, import.meta.url), "utf8");
const topic = process.argv.slice(2).join(" ").trim().toLocaleLowerCase("pt-BR");
for (const name of ["AGENTS.md", "MEMORY.md", "STATUS.md", "HANDOFF.md"])
  process.stdout.write("\n" + name + "\n" + read(name));
if (topic)
  for (const name of ["ROADMAP.md", "DECISIONS.md"]) {
    const matches = read(name)
      .split(/\r?\n/)
      .flatMap((line, index) =>
        line.toLocaleLowerCase("pt-BR").includes(topic)
          ? [index + 1 + ": " + line]
          : [],
      );
    process.stdout.write(
      "\n" +
        name +
        " — " +
        matches.length +
        " correspondências\n" +
        matches
          .slice(0, 12)
          .map((line) => line.slice(0, 1000))
          .join("\n") +
        "\n",
    );
    if (matches.length > 12)
      process.stdout.write("Resultado limitado. Refine o tema.\n");
  }
for (const args of [
  ["status", "--short", "--branch"],
  ["log", "-5", "--oneline"],
]) {
  try {
    process.stdout.write(
      execFileSync("git", args, { cwd: root, encoding: "utf8" }),
    );
  } catch {
    process.stderr.write("Consulta do Git indisponível.\n");
    process.exitCode = 1;
  }
}
