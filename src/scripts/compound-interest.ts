import {
  maxAmount,
  maxMonths,
  simulateCompoundInterest,
} from "../lib/compound-interest";
import { parseAmount } from "../lib/currency-conversion";
import { formatBRL } from "../lib/format-number";
import {
  formatSimulationInput,
  mountSimulationHistory,
} from "./simulation-history";

const form = document.querySelector<HTMLFormElement>("[data-compound-form]");
const rateFormat = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumSignificantDigits: 7,
});

if (form) {
  const initial = form.querySelector<HTMLInputElement>("#juros-inicial")!;
  const contribution = form.querySelector<HTMLInputElement>("#juros-aporte")!;
  const rate = form.querySelector<HTMLInputElement>("#juros-taxa")!;
  const period = form.querySelector<HTMLSelectElement>("#juros-periodo")!;
  const duration = form.querySelector<HTMLInputElement>("#juros-prazo")!;
  const durationUnit = form.querySelector<HTMLSelectElement>("#juros-unidade")!;
  const timing = form.querySelector<HTMLSelectElement>("#juros-momento")!;
  const result = document.querySelector<HTMLElement>("[data-compound-result]")!;
  const status = document.querySelector<HTMLElement>("[data-compound-status]")!;
  const limitError = form.querySelector<HTMLElement>("[data-compound-limit]")!;
  const inputs = [initial, contribution, rate, duration];
  const history = mountSimulationHistory(
    "juros-compostos",
    (input) => {
      const unit = input.durationUnit === "year" ? "ano" : "mês";
      const span =
        input.durationUnit === "year" ? input.months / 12 : input.months;
      const ratePeriod = input.ratePeriod === "year" ? "ao ano" : "ao mês";
      const timing =
        input.timing === "end" ? "no fim do mês" : "no início do mês";
      return `Inicial ${formatBRL(input.initial)} · aporte ${formatBRL(input.contribution)} ${timing} · ${formatSimulationInput(input.ratePercent)}% ${ratePeriod} · prazo de ${span} ${span === 1 ? unit : unit === "ano" ? "anos" : "meses"}`;
    },
    (input) => {
      initial.value = formatSimulationInput(input.initial);
      contribution.value = formatSimulationInput(input.contribution);
      rate.value = formatSimulationInput(input.ratePercent);
      period.value = input.ratePeriod;
      durationUnit.value = input.durationUnit;
      duration.value = String(
        input.durationUnit === "year" ? input.months / 12 : input.months,
      );
      timing.value = input.timing;
      form.requestSubmit();
      if (!result.hidden) result.querySelector("h2")!.focus();
    },
  );

  function setFieldError(input: HTMLInputElement, message: string) {
    const error = form!.querySelector<HTMLElement>(`#${input.id}-error`)!;
    error.textContent = message;
    error.hidden = message === "";
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function clearResult() {
    result.hidden = true;
    history.setInput();
    status.textContent = "";
    limitError.hidden = true;
    for (const input of inputs) setFieldError(input, "");
  }

  function markResultOutdated(event: Event) {
    if (
      event.target instanceof HTMLInputElement &&
      inputs.includes(event.target)
    ) {
      setFieldError(event.target, "");
    }
    if (event.target === durationUnit) setFieldError(duration, "");
    if (!result.hidden) {
      result.hidden = true;
      history.setInput();
      status.textContent =
        "Dados alterados. Simule novamente para atualizar o resultado.";
    }
    limitError.hidden = true;
  }

  form.addEventListener("input", markResultOutdated);
  form.addEventListener("change", markResultOutdated);
  form.addEventListener("reset", clearResult);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearResult();
    const first = parseAmount(initial.value.trim() || "0");
    const monthly = parseAmount(contribution.value.trim() || "0");
    const rawRate = rate.value.trim().replace("−", "-");
    const ratePercent = /^[+-]?\d+(?:,\d{1,6})?$/.test(rawRate)
      ? Number(rawRate.replace(",", "."))
      : Number.NaN;
    const span = /^\d+$/.test(duration.value.trim())
      ? Number(duration.value.trim())
      : Number.NaN;
    const months = span * (durationUnit.value === "year" ? 12 : 1);
    const amountError = `Digite um valor de zero a ${formatBRL(maxAmount)}, como 1.234,56.`;
    if (first === undefined || first > maxAmount)
      setFieldError(initial, amountError);
    if (monthly === undefined || monthly > maxAmount)
      setFieldError(contribution, amountError);
    if (!Number.isFinite(ratePercent) || ratePercent <= -100) {
      setFieldError(
        rate,
        "Digite uma taxa maior que −100%, com até seis casas decimais. Exemplo: 0,5.",
      );
    }
    if (!Number.isInteger(months) || months < 0 || months > maxMonths) {
      const max = durationUnit.value === "year" ? maxMonths / 12 : maxMonths;
      setFieldError(duration, `Digite um número inteiro de zero a ${max}.`);
    }
    const invalid = inputs.find(
      (input) => input.getAttribute("aria-invalid") === "true",
    );
    if (invalid || first === undefined || monthly === undefined) {
      invalid?.focus();
      return;
    }

    const scenario = {
      initial: first,
      contribution: monthly,
      ratePercent,
      ratePeriod: period.value === "year" ? "year" : "month",
      months,
      timing: timing.value === "end" ? "end" : "start",
      durationUnit: durationUnit.value === "year" ? "year" : "month",
    } as const;
    const amount = simulateCompoundInterest(scenario);
    if (!amount) {
      limitError.hidden = false;
      return;
    }

    const balance = formatBRL(amount.balance);
    const contributed = formatBRL(amount.contributed);
    const interest = formatBRL(amount.interest);
    result.querySelector("[data-balance]")!.textContent = balance;
    result.querySelector("[data-contributed]")!.textContent = contributed;
    result.querySelector("[data-interest]")!.textContent = interest;
    const timingLabel = timing.value === "end" ? "fim" : "início";
    const durationLabel = months === 1 ? "1 mês" : `${months} meses`;
    const contributionLabel =
      monthly === 0 || months === 0
        ? "sem aportes mensais"
        : `com aportes no ${timingLabel} de cada mês`;
    result.querySelector("[data-scenario]")!.textContent =
      `${durationLabel} ${contributionLabel}, à taxa equivalente de ${rateFormat.format(amount.monthlyRate)} ao mês.`;
    result.hidden = false;
    history.setInput(scenario);
    status.textContent = `Saldo estimado de ${balance}. Total investido de ${contributed}. Juros de ${interest}.`;
  });

  form.querySelector("fieldset")!.disabled = false;
}
