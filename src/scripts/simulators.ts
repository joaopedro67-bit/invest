import { simulators, type Simulator } from "../data/simulators";
import { parseAmount } from "../lib/currency-conversion";
import { formatBRL } from "../lib/format-number";
import { comparePayments, planReserve, planSpending } from "../lib/simulators";

const money = (cents: number) => formatBRL(cents / 100);
const percent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 2,
});

const results = {
  "parcela-ou-a-vista": ({ cash, payment, count }: Record<string, number>) => {
    const { total, difference, relative, monthlyRate } = comparePayments(
      cash,
      payment,
      count,
    );
    return {
      values: [
        ["Total parcelado", money(total)],
        ["Preço à vista", money(cash)],
        [
          "Diferença do parcelado",
          `${money(difference)} (${percent.format(relative)})`,
        ],
        [
          "Juros mensais implícitos",
          monthlyRate === null
            ? "O parcelado ficou abaixo do valor à vista"
            : percent.format(monthlyRate),
        ],
      ],
      tip:
        difference > 0
          ? "Confira se pagar à vista cabe no orçamento sem comprometer as contas essenciais."
          : difference < 0
            ? "Confira se as parcelas incluem todas as cobranças e se cabem no orçamento dos próximos meses."
            : "Os totais são iguais. Compare vencimentos e custos que ainda não aparecem na oferta.",
    };
  },
  "reserva-de-emergencia": ({
    expenses,
    months,
    saved,
    deadline,
  }: Record<string, number>) => {
    const { goal, remaining, monthly } = planReserve(
      expenses,
      months,
      saved,
      deadline,
    );
    return {
      values: [
        ["Meta da reserva", money(goal)],
        ["Quanto falta", money(remaining)],
        ["Aporte mensal estimado", money(monthly)],
      ],
      tip:
        remaining > 0
          ? "Se o aporte não couber no orçamento, teste um prazo maior ou comece com uma meta intermediária."
          : "O saldo informado cobre a meta. Revise o valor se suas despesas essenciais mudarem.",
    };
  },
  "corte-de-gastos": ({ income, expenses, cut }: Record<string, number>) => {
    const { before, after, yearly } = planSpending(income, expenses, cut);
    return {
      values: [
        ["Saldo mensal atual", money(before)],
        ["Saldo mensal após o corte", money(after)],
        ["Redução acumulada em 12 meses", money(yearly)],
      ],
      tip:
        after < 0
          ? "As despesas ainda superam a renda. Revise primeiro os gastos flexíveis, preservando os essenciais."
          : cut === 0
            ? "Escolha uma despesa recorrente que possa reduzir e refaça a simulação."
            : "Experimente separar a redução no próximo mês e confira se ela se repetiu no orçamento real.",
    };
  },
};

const form = document.querySelector<HTMLFormElement>("[data-simulator]");
if (form) {
  const slug = form.dataset.simulator as Simulator;
  const fields = simulators[slug].fields;
  const result = document.querySelector<HTMLElement>(
    "[data-calculation-result]",
  )!;
  const status = document.querySelector<HTMLElement>(
    "[data-calculation-status]",
  )!;
  const list = result.querySelector("dl")!;
  const tip = result.querySelector("[data-calculation-tip]")!;

  function setError(input: HTMLInputElement, message: string) {
    const error = document.getElementById(`${input.id}-error`)!;
    error.textContent = message;
    error.hidden = !message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function clear() {
    for (const field of fields)
      setError(document.getElementById(field.id) as HTMLInputElement, "");
    result.hidden = true;
    status.textContent = "";
  }

  form.addEventListener("input", clear);
  form.addEventListener("reset", clear);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clear();
    const data: Record<string, number> = {};
    for (const field of fields) {
      const input = document.getElementById(field.id) as HTMLInputElement;
      const whole = "whole" in field;
      const value = whole
        ? /^\d+$/.test(input.value.trim())
          ? Number(input.value)
          : undefined
        : parseAmount(input.value);
      const normalized =
        value === undefined
          ? undefined
          : whole
            ? value
            : Math.round(value * 100);
      if (
        normalized === undefined ||
        normalized < field.min ||
        normalized > (whole ? 1200 : 100_000_000_000)
      ) {
        setError(
          input,
          whole
            ? "Informe um número inteiro de 1 a 1.200."
            : `Informe um valor de ${field.min === 0 ? "R$ 0,00" : "R$ 0,01"} a R$ 1 bilhão.`,
        );
        input.focus();
        return;
      }
      data[field.id] = normalized;
    }
    if (slug === "corte-de-gastos" && data.cut > data.expenses) {
      const input = document.getElementById("cut") as HTMLInputElement;
      setError(input, "O corte precisa ser menor ou igual às despesas atuais.");
      input.focus();
      return;
    }
    const output = results[slug](data);
    list.replaceChildren(
      ...output.values.flatMap(([label, value]) => {
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        return [dt, dd];
      }),
    );
    tip.textContent = output.tip;
    result.hidden = false;
    status.textContent = output.values
      .map(([label, value]) => `${label}: ${value}.`)
      .join(" ");
  });
  form.querySelector("fieldset")!.disabled = false;
}
