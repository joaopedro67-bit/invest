import { simulators, type Simulator } from "../data/simulators";
import { parseAmount } from "../lib/currency-conversion";
import { formatBRL } from "../lib/format-number";
import {
  comparePayments,
  planReserve,
  planSpending,
  planDebt,
  planFeed,
  planBudget,
} from "../lib/simulators";

const money = (cents: number) => formatBRL(cents / 100);
const percent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 2,
});

const results = {
  "orcamento-mensal": (data: Record<string, number>) => {
    const { expenses, balance, afterGoal, share } = planBudget(data);
    return {
      values: [
        ["Despesas totais", money(expenses)],
        ["Renda usada nas despesas", percent.format(share)],
        ["Saldo antes da meta", money(balance)],
        ["Saldo após reservar a meta", money(afterGoal)],
      ],
      tip:
        balance < 0
          ? "As despesas já superam a renda. Confira os lançamentos e identifique os gastos que podem ser reduzidos."
          : afterGoal < 0
            ? "A meta supera o saldo disponível em " +
              money(-afterGoal) +
              ". Teste outro valor para guardar."
            : "O orçamento fecha. Confira se você incluiu despesas ocasionais, como material escolar ou manutenção.",
    };
  },
  "quitacao-de-dividas": (data: Record<string, number>) => {
    const { payment, current, accelerated, savings, monthsSaved } =
      planDebt(data);
    return {
      values: [
        ["Parcela mensal sem extra", money(payment)],
        ["Prazo atual (meses)", String(current.months)],
        ["Juros sem extra", money(current.total)],
        ["Prazo com extra (meses)", String(accelerated.months)],
        ["Juros com extra", money(accelerated.total)],
        ["Economia total", money(savings)],
        ["Meses economizados", String(monthsSaved)],
      ],
      tip: "A simulação mantém a parcela e usa o extra para reduzir o prazo.",
    };
  },
  "custo-de-racao": (data: Record<string, number>) => {
    const r = planFeed(data);
    const quantity = (n: number) =>
      n < 0.000001
        ? "< 0,000001"
        : n.toLocaleString("pt-BR", { maximumFractionDigits: 6 });
    const cost = (n: number) => (n < 1 ? "< " + money(1) : money(n));
    return {
      values: [
        ["Consumo do lote", quantity(r.kg) + " kg"],
        [
          "Sacas consumidas",
          r.bags === undefined
            ? "Informe o peso da saca para converter"
            : quantity(r.bags),
        ],
        ["Custo diário do lote", cost(r.daily)],
        ["Custo total no período", cost(r.total)],
        ["Custo por animal", cost(r.perAnimal)],
        ["Conversão alimentar", quantity(r.ratio) + " kg de ração/kg de ganho"],
        ["Custo por kg de peso ganho", cost(r.perGain)],
      ],
      tip: "O custo inclui apenas a ração consumida. Considere também o frete e as perdas.",
    };
  },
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
  const mode = form.querySelector("select");
  function syncMode() {
    for (const group of form!.querySelectorAll<HTMLElement>("[data-mode]")) {
      group.hidden = group.dataset.mode !== mode?.value;
      group.querySelector("input")!.disabled = group.hidden;
    }
  }
  syncMode();
  mode?.addEventListener("change", syncMode);
  form.addEventListener("reset", () => {
    clear();
    queueMicrotask(syncMode);
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clear();
    const data: Record<string, number> = {};
    for (const field of fields) {
      const input = document.getElementById(field.id) as HTMLInputElement;
      if (input.disabled) continue;
      const raw = input.value.trim();
      if (
        !raw &&
        (field.id === "extra" ||
          (field.id === "weight" && mode?.value === "kg"))
      )
        continue;
      if (["intake", "weight", "gain"].includes(field.id)) {
        const n = Number(raw.replace(",", "."));
        if (!/^\d+(?:[.,]\d{1,6})?$/.test(raw) || n <= 0 || n > 1000000) {
          setError(
            input,
            "Informe um peso positivo até 1 milhão de kg, com até seis casas decimais.",
          );
          input.focus();
          return;
        }
        data[field.id] = n;
        continue;
      }
      if (field.id === "rate") {
        const rate = Number(raw.replace(",", "."));
        if (!/^\d+(?:[.,]\d{1,2})?$/.test(raw) || rate > 100) {
          setError(
            input,
            "Informe de 0 a 100% ao mês, com até duas casas decimais.",
          );
          input.focus();
          return;
        }
        data.rate = Math.round(rate * 100);
        continue;
      }
      const limit =
        field.id === "animals" ? 1000000 : field.id === "days" ? 36500 : 1200;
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
        normalized > (whole ? limit : 100_000_000_000)
      ) {
        setError(
          input,
          whole
            ? "Informe um número inteiro de 1 a " +
                limit.toLocaleString("pt-BR") +
                "."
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
    let output;
    try {
      output = results[slug](data);
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      const input = document.getElementById(
        slug === "custo-de-racao" ? "intake" : "payment",
      ) as HTMLInputElement;
      setError(input, error.message);
      input.focus();
      return;
    }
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
