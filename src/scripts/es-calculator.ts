import { calculateEs } from "../data/es-tools";
import {
  esCurrencies,
  formatEsResult,
  type EsCurrency,
} from "../lib/es-number";
import { track } from "./analytics";

for (const calculator of document.querySelectorAll<HTMLElement>(
  "[data-es-calculator]",
)) {
  const slug = calculator.dataset.esCalculator;
  const form = calculator.querySelector<HTMLFormElement>("[data-es-form]");
  const fieldset = form?.querySelector("fieldset");
  const fields =
    calculator.querySelectorAll<HTMLInputElement>("[data-es-field]");
  const currency =
    calculator.querySelector<HTMLSelectElement>("[data-es-currency]");
  const title = calculator.querySelector<HTMLElement>("[data-es-result-title]");
  const status = calculator.querySelector<HTMLElement>("[data-es-status]");
  const output = calculator.querySelector<HTMLElement>("[data-es-output]");
  const values = calculator.querySelectorAll<HTMLElement>("[data-es-value]");
  const error = calculator.querySelector<HTMLElement>("[data-es-error]");
  if (!slug || !form || !fieldset || !title || !status || !output || !error)
    continue;

  const read = () => Array.from(fields, (field) => field.valueAsNumber);
  let lastResult = calculateEs(slug, read());
  const render = () => {
    const selected =
      esCurrencies.find((code) => code === currency?.value) ??
      ("USD" satisfies EsCurrency);
    values.forEach((element, index) => {
      element.textContent = formatEsResult(
        lastResult[index],
        element.dataset.esValue ?? "",
        selected,
      );
    });
  };
  currency?.addEventListener("change", render);
  fieldset.disabled = false;
  form.addEventListener("input", (event) => {
    if (event.target instanceof HTMLInputElement) {
      status.textContent = "Selecciona Calcular para actualizar el resultado.";
      error.hidden = true;
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      lastResult = calculateEs(slug, read());
      render();
      title.textContent = "Resultado de tu cálculo";
      status.textContent = "Resultado actualizado.";
      output.hidden = false;
      error.hidden = true;
      track("calculator_use");
      track("simulation_complete");
    } catch (cause) {
      error.textContent =
        cause instanceof RangeError
          ? cause.message
          : "No se pudo calcular. Revisa los valores.";
      error.hidden = false;
      title.textContent = "Resultado pendiente";
      output.hidden = true;
      status.textContent = "";
    }
  });
}
