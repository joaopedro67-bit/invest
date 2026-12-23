import { convertAmount, parseAmount } from "../lib/currency-conversion";
import { formatExchangeRate, quoteChange } from "../lib/format-number";
import {
  cacheDuration,
  currencies,
  fetchClosingQuote,
  quoteReading,
  type ClosingQuote,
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

function readCache(key: string): QuoteReading | undefined {
  try {
    const saved = sessionStorage.getItem(key);
    const data: unknown = saved ? JSON.parse(saved) : undefined;
    return quoteReading(data, Date.now());
  } catch {
    return undefined;
  }
}

function saveCache(key: string, quote: ClosingQuote) {
  try {
    sessionStorage.setItem(key, JSON.stringify(quote));
  } catch {
    // A consulta funciona sem acesso ao armazenamento.
  }
}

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
    return quoteReading(reading?.quote, Date.now(), reading?.stale);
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

  const unconfirmed = new Set<Currency>();
  async function loadQuote(currency: Currency, force: boolean) {
    const key = `investprofit:ptax:v1:${currency}`;
    const cached = readCache(key);
    unconfirmed.delete(currency);
    const backup = [
      cached,
      readings.get(currency),
      quoteReading(snapshot[currency], Date.now()),
    ]
      .filter((item): item is QuoteReading => Boolean(item))
      .sort(
        (a, b) =>
          b.quote.observedAt - a.quote.observedAt ||
          b.quote.fetchedAt - a.quote.fetchedAt,
      )[0];
    if (
      !force &&
      cached &&
      backup === cached &&
      Date.now() - cached.quote.fetchedAt < cacheDuration
    ) {
      renderQuote(currency, cached);
      return;
    }
    if (backup) {
      renderQuote(currency, quoteReading(backup.quote, Date.now()));
    } else {
      section.querySelector(
        `[data-quote="${currency}"] [data-quote-status]`,
      )!.textContent = t("Consultando cotação…", "Checking rate…");
    }
    if (section.dataset.manualOnly === "true" && !force) return;
    try {
      const quote = await fetchClosingQuote(currency);
      if (backup && quote.observedAt < backup.quote.observedAt) {
        unconfirmed.add(currency);
        return;
      }
      saveCache(key, quote);
      renderQuote(currency, quoteReading(quote, Date.now()));
    } catch {
      unconfirmed.add(currency);
      renderQuote(currency, quoteReading(backup?.quote, Date.now()));
    }
  }

  let loading = false;
  let started = false;
  let lastCheck = 0;
  async function update(force: boolean) {
    if (loading || (started && !force)) return;
    started = true;
    loading = true;
    refresh.setAttribute("aria-disabled", "true");
    status.textContent = t(
      "Consultando o Banco Central…",
      "Checking rates from the Central Bank of Brazil…",
    );
    await Promise.all(currencies.map((currency) => loadQuote(currency, force)));
    refresh.removeAttribute("aria-disabled");
    loading = false;
    lastCheck = Date.now();
    const available = [...readings.values()];
    status.textContent = !available.length
      ? t(
          "Cotações indisponíveis. Tente atualizar novamente.",
          "No rates are available. Try refreshing.",
        )
      : available.some((reading) => reading.stale)
        ? t(
            "Há cotações desatualizadas. Confira as datas dos boletins.",
            "Some rates are outdated. Check their closing dates.",
          )
        : available.length < currencies.length
          ? t(
              "Uma das cotações está indisponível.",
              "One currency rate is unavailable.",
            )
          : unconfirmed.size
            ? t(
                "Último fechamento salvo. Não foi possível confirmar se há novo boletim.",
                "Showing the saved closing rate. A new release could not be confirmed.",
              )
            : t(
                "Cotações PTAX disponíveis.",
                "PTAX closing rates are available.",
              );
    const recalculate = Boolean(result.value && input.value);
    fieldset.disabled = !available.length;
    syncConverter();
    if (recalculate && !input.disabled) form.requestSubmit();
  }

  refresh.disabled = false;
  refresh.addEventListener("click", () => void update(true));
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

  function checkVisible() {
    if (section.dataset.manualOnly === "true") return;
    if (!started || document.hidden || Date.now() - lastCheck < cacheDuration)
      return;
    const rect = section.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) void update(true);
  }
  window.setInterval(checkVisible, 60000);
  document.addEventListener("visibilitychange", checkVisible);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (started) {
        checkVisible();
        return;
      }
      void update(false);
    });
    observer.observe(section);
  } else {
    void update(false);
  }
}

const widget = document.querySelector<HTMLElement>("[data-exchange]");
if (widget) mount(widget);
