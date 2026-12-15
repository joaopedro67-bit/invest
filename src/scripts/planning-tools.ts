import {
  animalProfiles,
  planningTools,
  type PlanningSlug,
} from "../data/planning-tools";
import { formatBRL } from "../lib/format-number";
import {
  convertUnits,
  parsePlanningNumber,
  planningMoneyLimit,
  projectAnimals,
  projectInflation,
  projectLoss,
  type ConversionUnit,
  type FeedUnit,
} from "../lib/planning-tools";

const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 6 });
const measure = (value: number, unit: string) =>
  `${decimal.format(value)} ${unit}`;
function asMoney(value: number | null) {
  if (value === null) return "Não se aplica";
  if (!Number.isFinite(value) || Math.abs(value) > planningMoneyLimit)
    throw new RangeError("Resultado monetário fora da faixa suportada.");
  return formatBRL(value);
}
const eggUnits = ["ovo", "duzia", "caixa"];
type Result = { values: [string, string][]; tip: string };
type Inputs = { n: (id: string) => number; s: (id: string) => string };

function animalResult({ n, s }: Inputs, eggs: boolean): Result {
  const count = n("count");
  const saleUnit = (eggs ? s("eggSale") : s("weightSale")) as
    "kg" | "animal" | "egg" | "dozen";
  const result = projectAnimals({
    count,
    days: n("duration") * (s("durationUnit") === "month" ? 30 : 1),
    initialWeight: eggs ? 0 : n("initialWeight"),
    dailyOutput: n(eggs ? "eggs" : "gain"),
    feed: n("feed"),
    feedUnit: s("feedUnit") as FeedUnit,
    bagKg: n("bagKg"),
    feedPrice: n("feedPrice"),
    pricePerBag: s("feedPriceUnit") === "bag",
    wholeBags: s("purchase") === "whole",
    salePrice: n("salePrice"),
    saleUnit,
    extras: n("acquisition") + n("health") + n("management") + n("transport"),
  });
  const unit = eggs ? "ovos" : "kg";
  const values: Result["values"] = [
    [
      eggs
        ? "Produção média por animal no período"
        : "Peso vivo final por animal",
      measure(result.outputPerAnimal, unit),
    ],
    [
      eggs ? "Produção estimada do lote" : "Peso vivo final do lote",
      measure(result.output, unit),
    ],
    ["Consumo total", measure(result.feedKg, "kg")],
    ["Consumo equivalente", measure(result.bags, "saco(s)")],
    [
      "Sacos inteiros necessários se comprar sem fracionar",
      decimal.format(result.fullBags),
    ],
    ["Custo com alimentação", asMoney(result.feedCost)],
    ["Custo total do lote", asMoney(result.cost)],
    ["Receita estimada", asMoney(result.revenue)],
    ["Lucro ou saldo estimado", asMoney(result.balance)],
    [
      "Margem estimada sobre a receita",
      result.margin === null
        ? "Não se aplica sem receita"
        : measure(result.margin, "%"),
    ],
    ["Saldo por animal", asMoney(result.perAnimal)],
  ];
  if (s("profile") === "custom") values.unshift(["Animal", s("animalName")]);
  if (saleUnit !== "animal") {
    const labels = { kg: "kg de peso vivo", egg: "ovo", dozen: "dúzia" };
    values.push([`Saldo por ${labels[saleUnit]}`, asMoney(result.perSaleUnit)]);
  }
  const tip =
    result.revenue === 0
      ? "Confira o preço de venda e a produção esperada para comparar o custo com a receita."
      : result.balance < 0
        ? "Neste cenário a receita não cobre o custo. Teste o efeito de preços e despesas diferentes no saldo."
        : "Compare o saldo com cenários de ração mais cara, venda mais baixa ou perdas no lote.";
  return { values, tip };
}

function converterResult({ n, s }: Inputs): Result {
  const unit = s("unit") as ConversionUnit;
  const eggs = eggUnits.includes(unit);
  const result = convertUnits(
    n("quantity"),
    unit,
    eggs ? 1 : n("bagKg"),
    eggs ? n("boxEggs") : 1,
    n("price"),
  );
  const [base, equivalent, pack] = eggs
    ? ["ovo", "dúzia", "caixa"]
    : ["kg", "arroba", "saco"];
  return {
    values: [
      ["Quantidade na unidade-base", measure(result.base, base)],
      ["Quantidade equivalente", measure(result.equivalent, equivalent)],
      [
        "Embalagens equivalentes (inclui fração)",
        measure(result.packages, pack),
      ],
      [`Custo por ${base}`, asMoney(result.basePrice)],
      [`Custo por ${equivalent}`, asMoney(result.equivalentPrice)],
      [`Custo por ${pack}`, asMoney(result.packagePrice)],
    ],
    tip:
      result.packages < 1
        ? "A quantidade é menor que uma embalagem. Confira se o fornecedor vende a fração antes de usar seu custo proporcional."
        : "Ao comparar embalagens de tamanhos diferentes, use o custo por quilo ou por ovo.",
  };
}

function lossResult({ n, s }: Inputs): Result {
  const result = projectLoss(n("count"), n("lossRate"), n("cost"), n("price"));
  return {
    values: [
      [
        "Período simulado",
        measure(
          n("duration"),
          s("durationUnit") === "month" ? "mês(es) de 30 dias" : "dia(s)",
        ),
      ],
      ["Unidades perdidas estimadas", decimal.format(result.lost)],
      ["Unidades restantes", decimal.format(result.remaining)],
      ["Custo mantido no lote", asMoney(n("cost"))],
      ["Custo por unidade sem perdas", asMoney(result.initialUnitCost)],
      ["Custo por unidade restante", asMoney(result.finalUnitCost)],
      [
        "Aumento do custo por unidade",
        asMoney(
          result.finalUnitCost === null
            ? null
            : result.finalUnitCost - result.initialUnitCost,
        ),
      ],
      ["Lucro ou saldo sem perdas", asMoney(result.before)],
      ["Lucro ou saldo com perdas", asMoney(result.after)],
      ["Redução da receita e do saldo", asMoney(result.revenueLoss)],
    ],
    tip:
      result.remaining === 0
        ? "Sem unidades restantes, o lote gera custo, mas não tem custo por unidade vendável."
        : "Compare diferentes perdas para medir o impacto no saldo e no custo por unidade vendável.",
  };
}

function inflationResult({ n, s }: Inputs): Result {
  const months = n("duration") * (s("durationUnit") === "year" ? 12 : 1);
  const periods = s("rateUnit") === "year" ? months / 12 : months;
  const result = projectInflation(n("value"), n("rate"), periods);
  return {
    values: [
      ["Variação acumulada de preços", measure(result.inflation, "%")],
      ["Valor futuro para manter o poder de compra", asMoney(result.needed)],
      [
        "Poder de compra sem rendimento (em reais de hoje)",
        asMoney(result.purchasingPower),
      ],
      [
        result.purchasingPowerLoss < 0
          ? "Ganho estimado de poder de compra"
          : "Perda estimada de poder de compra",
        asMoney(Math.abs(result.purchasingPowerLoss)),
      ],
      [
        "Rendimento nominal acumulado para acompanhar os preços",
        asMoney(Math.max(0, result.nominalIncrease)),
      ],
      [
        "Taxa acumulada necessária para acompanhar a inflação",
        measure(Math.max(0, result.inflation), "%"),
      ],
    ],
    tip:
      result.inflation > 0
        ? "Compare o rendimento líquido acumulado com a inflação do mesmo período. Sua cesta de gastos pode variar de forma diferente."
        : "Neste cenário, manter o mesmo valor nominal preserva o poder de compra. Experimente outra taxa para comparar.",
  };
}

const form = document.querySelector<HTMLFormElement>("[data-planning-tool]");
if (form) {
  const useIndex = form.querySelector<HTMLButtonElement>("[data-use-index]");
  if (useIndex) {
    const index = form.querySelector<HTMLSelectElement>("#serie-mensal")!;
    const rate = form.querySelector<HTMLInputElement>("#rate")!;
    const period = form.querySelector<HTMLSelectElement>("#rateUnit")!;
    const note = form.querySelector<HTMLElement>("[data-index-status]")!;
    useIndex.onclick = async () => {
      const before = rate.value;
      useIndex.disabled = true;
      try {
        const { getIndicator } = await import("../lib/series");
        const id = index.value;
        const item = await getIndicator(Number(id));
        if (before !== rate.value || id !== index.value) return;
        if (!item) throw Error();
        period.value = "month";
        rate.value = item.value.toLocaleString("pt-BR", {
          maximumFractionDigits: 4,
        });
        rate.dispatchEvent(new Event("input", { bubbles: true }));
        note.textContent =
          "BCB · " +
          index.selectedOptions[0].text +
          " · " +
          item.date +
          (item.offline ? " · Dado salvo" : "") +
          " · Repetição mensal hipotética.";
      } catch {
        note.textContent = "Índice indisponível. Informe a taxa manualmente.";
      } finally {
        useIndex.disabled = false;
      }
    };
    form.addEventListener("input", () => {
      note.textContent = "";
    });
  }
  const slug = form.dataset.planningTool as PlanningSlug;
  const fields = planningTools[slug].fields;
  const control = (id: string) =>
    document.getElementById(id) as HTMLInputElement | HTMLSelectElement;
  const s = (id: string) => control(id).value;
  const result = document.querySelector<HTMLElement>("[data-planning-result]")!;
  const status = document.querySelector<HTMLElement>("[data-planning-status]")!;
  const calculationError = form.querySelector<HTMLElement>(
    "[data-planning-error]",
  )!;
  const copyStatus = result.querySelector<HTMLElement>("[data-copy-status]")!;
  const fallback = result.querySelector<HTMLElement>("[data-copy-fallback]")!;
  const textarea = fallback.querySelector("textarea")!;
  const groups = form.querySelectorAll<HTMLElement>("[data-when]");
  let summary = "";

  const eggsMode = () =>
    s("profile") === "layer" ||
    (s("profile") === "custom" && s("mode") === "eggs");

  function syncGroups() {
    const active = new Set<string>();
    if (slug === "criacao-e-engorda") {
      active.add(eggsMode() ? "eggs" : "weight");
      if (s("profile") === "custom") active.add("custom");
    }
    if (slug === "conversor-de-unidades")
      active.add(eggUnits.includes(s("unit")) ? "eggs" : "mass");
    for (const group of groups) {
      const disabled = !active.has(group.dataset.when!);
      group.hidden = disabled;
      group.querySelector<HTMLInputElement | HTMLSelectElement>(
        "input, select",
      )!.disabled = disabled;
    }
  }

  function applyProfile() {
    const profile = animalProfiles[s("profile") as keyof typeof animalProfiles];
    control("durationUnit").value = "day";
    control("feedUnit").value = "day";
    for (const id of [
      "duration",
      "initialWeight",
      "gain",
      "eggs",
      "feed",
    ] as const) {
      control(id).value = profile[id];
      fieldError(control(id), "");
    }
    const note = form!.querySelector("[data-profile-note]")!;
    note.replaceChildren(document.createTextNode(profile.note));
    if ("url" in profile) {
      const link = document.createElement("a");
      link.href = profile.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = profile.source;
      note.append(" ", link);
    }
  }

  function fieldError(
    input: HTMLInputElement | HTMLSelectElement,
    message: string,
  ) {
    const error = document.getElementById(`${input.id}-error`)!;
    error.textContent = message;
    error.hidden = !message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  form.addEventListener("input", (event) => {
    if (event.target instanceof HTMLInputElement) fieldError(event.target, "");
    result.hidden = true;
    summary = "";
    status.textContent = "";
    calculationError.hidden = true;
  });
  form.addEventListener("change", (event) => {
    if (!(event.target instanceof HTMLSelectElement)) return;
    if (event.target.id === "profile") applyProfile();
    syncGroups();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const numbers: Record<string, number> = {};
    let firstInvalid: HTMLInputElement | HTMLSelectElement | undefined;
    for (const field of fields) {
      const input = control(field.id);
      if (input.disabled || field.options) continue;
      const raw = input.value.trim();
      const optional = [
        "acquisition",
        "health",
        "management",
        "transport",
      ].includes(field.id);
      const value = optional && raw === "" ? 0 : parsePlanningNumber(raw);
      const valid =
        field.kind === "text"
          ? raw.length > 0
          : Number.isFinite(value) &&
            value >= field.min! &&
            value <= field.max! &&
            (field.kind !== "integer" || Number.isInteger(value));
      const message =
        field.kind === "text"
          ? "Informe o nome do animal."
          : `Informe ${field.kind === "integer" ? "um número inteiro" : "um número"} de ${decimal.format(field.min!)} a ${decimal.format(field.max!)}.`;
      fieldError(input, valid ? "" : message);
      if (!valid) firstInvalid ??= input;
      numbers[field.id] = value;
    }
    if (firstInvalid) {
      result.hidden = true;
      status.textContent = "Revise os campos indicados.";
      firstInvalid.focus();
      return;
    }

    const inputs = {
      n: (id: string) => numbers[id],
      s: (id: string) => s(id).trim(),
    };
    const calculators = {
      "criacao-e-engorda": () => animalResult(inputs, eggsMode()),
      "conversor-de-unidades": () => converterResult(inputs),
      "perdas-na-criacao": () => lossResult(inputs),
      "inflacao-e-poder-de-compra": () => inflationResult(inputs),
    };
    let calculation: Result;
    try {
      calculation = calculators[slug]();
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      result.hidden = true;
      calculationError.hidden = false;
      calculationError.focus();
      return;
    }
    const { values, tip } = calculation;
    result.querySelector("dl")!.replaceChildren(
      ...values.flatMap(([label, value]) => {
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        term.textContent = label;
        detail.textContent = value;
        return [term, detail];
      }),
    );
    result.querySelector("[data-tip]")!.textContent = tip;
    summary = [
      planningTools[slug].title,
      ...values.map(([label, value]) => `${label}: ${value}`),
      tip,
      "Estimativa educacional baseada nos valores informados. Sem promessa de resultado ou orientação profissional.",
      "© 2026 Simula e Poupa · simulaepoupa@gmail.com",
    ].join("\n");
    fallback.hidden = true;
    copyStatus.textContent = "";
    result.hidden = false;
    result.querySelector("h2")!.focus();
  });

  result.querySelector("[data-copy]")!.addEventListener("click", async () => {
    const content = summary;
    try {
      await navigator.clipboard.writeText(content);
      if (summary === content) copyStatus.textContent = "Resultado copiado.";
    } catch {
      if (summary !== content) return;
      fallback.hidden = false;
      textarea.value = content;
      textarea.focus();
      textarea.select();
      copyStatus.textContent = "Copie o texto selecionado.";
    }
  });
  syncGroups();
  form.querySelector("fieldset")!.disabled = false;
}
