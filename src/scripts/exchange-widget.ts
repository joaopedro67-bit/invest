import { convertAmount, parseAmount } from "../lib/currency-conversion";
import { formatExchangeRate, quoteChange } from "../lib/format-number";
import {
  currencies,
  historicalQuoteReading,
  type Currency,
  type QuoteReading,
} from "../lib/ptax";

const english = document.documentElement.lang === "en-US";
const t = (pt: string, en: string) => (english ? en : pt);
const locale = english ? "en-US" : "pt-BR";
const rateFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});
const percentFormat = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  signDisplay: "exceptZero",
});

const timestamp = new Intl.DateTimeFormat(locale, {
  timeZone: "America/Sao_Paulo",
  dateStyle: "short",
  timeStyle: "short",
});

const money = {
  BRL: new Intl.NumberFormat(locale, { style: "currency", currency: "BRL" }),
  USD: new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }),
  EUR: new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }),
};

const directions = {
  "USD:BRL": {
    pair: "USD",
    toBRL: true,
    unit: t("US$", "$"),
    label: t("Valor em dólares", "Amount in U.S. dollars"),
  },
  "BRL:USD": {
    pair: "USD",
    toBRL: false,
    unit: "R$",
    label: t("Valor em reais", "Amount in Brazilian reais"),
  },
  "EUR:BRL": {
    pair: "EUR",
    toBRL: true,
    unit: "€",
    label: t("Valor em euros", "Amount in euros"),
  },
  "BRL:EUR": {
    pair: "EUR",
    toBRL: false,
    unit: "R$",
    label: t("Valor em reais", "Amount in Brazilian reais"),
  },
} as const;

function showTime(element: HTMLTimeElement, value: number) {
  element.dateTime = new Date(value).toISOString();
  element.textContent = timestamp.format(value);
}

function mount(section: HTMLElement) {
  const refresh = section.querySelector<HTMLButtonElement>(
    "[data-exchange-refresh]",
  )!;
  const status = section.querySelector("[data-exchange-status]")!;
  const form = section.querySelector<HTMLFormElement>("[data-converter]")!;
  const fieldset = form.querySelector("fieldset")!;
  const direction = form.querySelector("select")!;
  const input = form.querySelector("input")!;
  const inputLabel = input.labels![0];
  const unit = form.querySelector("[data-money-unit]")!;
  const submit = form.querySelector("button")!;
  const error = form.querySelector<HTMLParagraphElement>("#conversor-erro")!;
  const result = form.querySelector<HTMLOutputElement>("output")!;
  const readings = new Map<Currency, QuoteReading>();
  const snapshot = JSON.parse(section.dataset.ptax!);

  function currentDirection() {
    return directions[direction.value as keyof typeof directions];
  }

  function selectedReading() {
    const reading = readings.get(currentDirection().pair);
    return reading;
  }

  function clearConversion() {
    result.value = "";
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    error.hidden = true;
  }

  function syncConverter() {
    const option = currentDirection();
    const available = Boolean(selectedReading());
    inputLabel.textContent = option.label;
    unit.textContent = option.unit;
    input.disabled = !available;
    submit.disabled = !available;
    clearConversion();
    if (!available && !fieldset.disabled) {
      result.value = t(
        "A conversão está indisponível para esse par.",
        "Conversion is unavailable for this currency pair.",
      );
    }
  }

  function renderQuote(currency: Currency, reading?: QuoteReading) {
    const card = section.querySelector(`[data-quote="${currency}"]`)!;
    const message = card.querySelector<HTMLParagraphElement>(
      "[data-quote-status]",
    )!;
    card.querySelector<HTMLElement>("[data-quote-reading]")!.hidden = !reading;
    message.hidden = Boolean(reading);
    message.textContent = reading
      ? ""
      : t("Cotação indisponível", "Rate unavailable");
    if (!reading) {
      readings.delete(currency);
      return;
    }
    readings.set(currency, reading);
    const { quote, stale } = reading;
    card.querySelector<HTMLElement>("[data-quote-stale]")!.hidden = !stale;
    card.querySelector("[data-quote-amount]")!.textContent = english
      ? rateFormat.format(quote.rate)
      : formatExchangeRate(quote.rate);
    const change = card.querySelector("[data-quote-change]")!;
    const label = !english
      ? quoteChange(quote.change)
      : quote.change === null
        ? "Change unavailable"
        : `${quote.change > 0 ? "Up" : quote.change < 0 ? "Down" : "Unchanged"} · ${percentFormat.format(quote.change)}`;
    change.textContent = label;
    change.classList.toggle("up", quote.change !== null && quote.change > 0);
    change.classList.toggle("down", quote.change !== null && quote.change < 0);
    showTime(card.querySelector("[data-quote-observed]")!, quote.observedAt);
    showTime(card.querySelector("[data-quote-fetched]")!, quote.fetchedAt);
  }

  function update() {
    for (const currency of currencies) {
      const reading = historicalQuoteReading(snapshot[currency], Date.now());
      renderQuote(currency, reading);
    }
    const available = [...readings.values()];
    fieldset.disabled = !available.length;
    status.textContent = t(
      "Último registro local. Atualização manual; não é cotação em tempo real.",
      "Latest local snapshot. Updated manually; not real-time.",
    );
    syncConverter();
  }
  refresh.disabled = false;
  refresh.addEventListener("click", update);
  input.addEventListener("input", clearConversion);
  direction.addEventListener("change", () => {
    input.value = "";
    syncConverter();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearConversion();
    const reading = selectedReading();
    if (!reading) {
      result.value = t(
        "Cotação indisponível. Atualize as cotações e tente de novo.",
        "Rate unavailable. Refresh the rates and try again.",
      );
      return;
    }
    const amount = parseAmount(input.value, english);
    if (amount === undefined) {
      error.textContent = t(
        "Digite um valor a partir de zero, como 1.234,56.",
        "Enter an amount of zero or more, such as 1,234.56.",
      );
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", error.id);
      input.focus();
      return;
    }
    const { pair, toBRL } = currentDirection();
    const converted = convertAmount(amount, reading.quote.rate, toBRL);
    if (!Number.isFinite(converted)) return;
    const value = money[toBRL ? "BRL" : pair].format(converted);
    result.value = reading.stale
      ? t(
          `Aproximadamente ${value} com cotação desatualizada`,
          `About ${value} at an outdated rate`,
        )
      : t(`Aproximadamente ${value}`, `About ${value}`);
  });

  update();
}

const widget = document.querySelector<HTMLElement>("[data-exchange]");
if (widget) mount(widget);
