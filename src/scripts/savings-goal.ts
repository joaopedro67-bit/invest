import { parseAmount } from "../lib/currency-conversion";
import { formatBRL } from "../lib/format-number";
import {
  goalHistoryMonthly,
  goalHistoryMonths,
} from "../lib/simulation-history";
import {
  calculateSavingsGoal,
  maxGoalAmount,
  maxGoalMonths,
  type SavingsGoalResult,
} from "../lib/savings-goal";
import {
  formatSimulationInput,
  mountSimulationHistory,
} from "./simulation-history";

const form = document.querySelector<HTMLFormElement>("[data-goal-form]");
const numberFormat = new Intl.NumberFormat("pt-BR");

function monthLabel(months: number) {
  return `${numberFormat.format(months)} ${months === 1 ? "mês" : "meses"}`;
}

function mount(form: HTMLFormElement) {
  const mode = form.querySelector<HTMLSelectElement>("#meta-modo")!;
  const target = form.querySelector<HTMLInputElement>("#meta-valor")!;
  const saved = form.querySelector<HTMLInputElement>("#meta-guardado")!;
  const months = form.querySelector<HTMLInputElement>("#meta-prazo")!;
  const monthly = form.querySelector<HTMLInputElement>("#meta-aporte")!;
  const monthsGroup = form.querySelector<HTMLElement>("[data-goal-months]")!;
  const monthlyGroup = form.querySelector<HTMLElement>("[data-goal-monthly]")!;
  const result = document.querySelector<HTMLElement>("[data-goal-result]")!;
  const status = document.querySelector<HTMLElement>("[data-goal-status]")!;
  const inputs = [target, saved, months, monthly];
  const history = mountSimulationHistory(
    "meta-financeira",
    (input) => {
      const detail =
        input.mode === "contribution"
          ? input.months === null
            ? "sem prazo informado"
            : `prazo de ${monthLabel(input.months)}`
          : input.monthly === null
            ? "sem aporte informado"
            : `aporte mensal de ${formatBRL(input.monthly)}`;
      return `Meta ${formatBRL(input.target)} · guardado ${formatBRL(input.saved)} · ${detail}`;
    },
    (input) => {
      mode.value = input.mode;
      target.value = formatSimulationInput(input.target);
      saved.value = formatSimulationInput(input.saved);
      months.value = formatSimulationInput(
        input.mode === "contribution" ? input.months : null,
      );
      monthly.value = formatSimulationInput(
        input.mode === "duration" ? input.monthly : null,
      );
      updateMode();
      form.requestSubmit();
      if (!result.hidden) result.querySelector("h2")!.focus();
    },
  );

  function setError(input: HTMLInputElement, message: string) {
    const error = form.querySelector<HTMLElement>(`#${input.id}-error`)!;
    error.textContent = message;
    error.hidden = !message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function clearResult() {
    result.hidden = true;
    history.setInput();
    status.textContent = "";
  }

  function updateMode() {
    const planByMonths = mode.value === "contribution";
    monthlyGroup.hidden = planByMonths;
    monthly.disabled = planByMonths;
    monthsGroup.hidden = !planByMonths;
    months.disabled = !planByMonths;
    setError(monthly, "");
    setError(months, "");
  }

  function render(
    plan: SavingsGoalResult,
    duration: number,
    monthlyValue: number,
  ) {
    let title: string;
    let primary: string;
    let detail: string;
    if (plan.kind === "reached") {
      title = "Situação da meta";
      primary = "Meta atingida";
      detail = "O valor que você já guardou cobre a meta informada.";
    } else if (plan.kind === "contribution") {
      title = "Aporte mensal mínimo";
      primary = formatBRL(plan.monthly);
      detail = `Guardando esse valor a cada mês, você cobre o que falta em ${monthLabel(duration)}.`;
    } else {
      title = "Prazo estimado";
      primary =
        plan.months === null
          ? "Sem previsão de prazo"
          : monthLabel(plan.months);
      detail =
        plan.months === null
          ? "Com aporte mensal de R$ 0,00, o saldo permanece igual."
          : `Prazo para chegar à meta guardando ${formatBRL(monthlyValue)} por mês.`;
    }

    const remaining = formatBRL(plan.remaining);
    result.querySelector("[data-goal-primary-label]")!.textContent = title;
    result.querySelector("[data-goal-primary]")!.textContent = primary;
    result.querySelector("[data-goal-remaining]")!.textContent = remaining;
    result.querySelector("[data-goal-note]")!.textContent = detail;
    result.hidden = false;
    status.textContent = `${title}. ${primary}. Falta para a meta: ${remaining}.`;
  }

  form.addEventListener("input", (event) => {
    if (
      event.target instanceof HTMLInputElement &&
      inputs.includes(event.target)
    ) {
      setError(event.target, "");
    }
    if (!result.hidden) {
      clearResult();
      status.textContent =
        "Dados alterados. Calcule novamente para atualizar o resultado.";
    }
  });
  mode.addEventListener("change", () => {
    updateMode();
    clearResult();
  });
  form.querySelector("[data-goal-reset]")!.addEventListener("click", () => {
    form.reset();
    for (const input of inputs) setError(input, "");
    updateMode();
    clearResult();
    target.focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearResult();
    for (const input of inputs) setError(input, "");

    const targetValue = parseAmount(target.value);
    const savedValue = parseAmount(saved.value.trim() || "0");
    const duration = /^\d+$/.test(months.value.trim())
      ? Number(months.value)
      : Number.NaN;
    const monthlyValue = parseAmount(monthly.value.trim() || "0");
    const amountLimit = formatBRL(maxGoalAmount);
    if (
      targetValue === undefined ||
      targetValue <= 0 ||
      targetValue > maxGoalAmount
    ) {
      setError(
        target,
        `Digite um valor de meta maior que zero e de até ${amountLimit}.`,
      );
      target.focus();
      return;
    }
    if (savedValue === undefined || savedValue > maxGoalAmount) {
      setError(
        saved,
        `Digite um valor a partir de zero e de até ${amountLimit}.`,
      );
      saved.focus();
      return;
    }

    const values = { target: targetValue, saved: savedValue };
    const byMonths = mode.value === "contribution";
    const plan = byMonths
      ? calculateSavingsGoal({
          ...values,
          mode: "contribution",
          months: duration,
        })
      : calculateSavingsGoal({
          ...values,
          mode: "duration",
          monthly: monthlyValue ?? Number.NaN,
        });
    if (!plan) {
      if (byMonths) {
        setError(
          months,
          `Digite um prazo inteiro de 1 a ${numberFormat.format(maxGoalMonths)} meses.`,
        );
        months.focus();
      } else {
        setError(
          monthly,
          `Digite um valor a partir de zero e de até ${amountLimit}.`,
        );
        monthly.focus();
      }
      return;
    }
    render(plan, duration, monthlyValue ?? 0);
    history.setInput(
      byMonths
        ? {
            ...values,
            mode: "contribution",
            months: goalHistoryMonths(duration),
          }
        : {
            ...values,
            mode: "duration",
            monthly: goalHistoryMonthly(monthlyValue ?? Number.NaN),
          },
    );
  });

  updateMode();
  form.querySelector("fieldset")!.disabled = false;
}

if (form) mount(form);
