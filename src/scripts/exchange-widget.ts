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

const timestamp = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  dateStyle: "short",
  timeStyle: "short",
});

const money = {
  BRL: new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }),
  USD: new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" }),
  EUR: new Intl.NumberFormat("pt-BR", { style: "currency", currency: "EUR" }),
};

const directions = {
  "USD:BRL": {
    pair: "USD",
    toBRL: true,
    unit: "US$",
    label: "Valor em dólares",
  },
  "BRL:USD": { pair: "USD", toBRL: false, unit: "R$", label: "Valor em reais" },
  "EUR:BRL": { pair: "EUR", toBRL: true, unit: "€", label: "Valor em euros" },
  "BRL:EUR": { pair: "EUR", toBRL: false, unit: "R$", label: "Valor em reais" },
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
      result.value = "A conversão está indisponível para esse par.";
    }
  }

  function renderQuote(currency: Currency, reading?: QuoteReading) {
    const card = section.querySelector(`[data-quote="${currency}"]`)!;
    const message = card.querySelector<HTMLParagraphElement>(
      "[data-quote-status]",
    )!;
    card.querySelector<HTMLElement>("[data-quote-reading]")!.hidden = !reading;
    message.hidden = Boolean(reading);
    message.textContent = reading ? "" : "Cotação indisponível";
    if (!reading) {
      readings.delete(currency);
      return;
    }
    readings.set(currency, reading);
    const { quote, stale } = reading;
    card.querySelector<HTMLElement>("[data-quote-stale]")!.hidden = !stale;
    card.querySelector("[data-quote-amount]")!.textContent = formatExchangeRate(
      quote.rate,
    );
    const change = card.querySelector("[data-quote-change]")!;
    const label = quoteChange(quote.change);
    change.textContent = label;
    change.classList.toggle("up", label.startsWith("Alta"));
    change.classList.toggle("down", label.startsWith("Queda"));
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
      )!.textContent = "Consultando cotação…";
    }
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
    status.textContent = "Consultando o Banco Central…";
    await Promise.all(currencies.map((currency) => loadQuote(currency, force)));
    refresh.removeAttribute("aria-disabled");
    loading = false;
    lastCheck = Date.now();
    const available = [...readings.values()];
    status.textContent = !available.length
      ? "Cotações indisponíveis. Tente atualizar novamente."
      : available.some((reading) => reading.stale)
        ? "Há cotações desatualizadas. Confira as datas dos boletins."
        : available.length < currencies.length
          ? "Uma das cotações está indisponível."
          : unconfirmed.size
            ? "Último fechamento salvo. Não foi possível confirmar se há novo boletim."
            : "Cotações PTAX disponíveis.";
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
      result.value =
        "Cotação indisponível. Atualize as cotações e tente de novo.";
      return;
    }
    const amount = parseAmount(input.value);
    if (amount === undefined) {
      error.textContent = "Digite um valor a partir de zero, como 1.234,56.";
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
      ? `Aproximadamente ${value} com cotação desatualizada`
      : `Aproximadamente ${value}`;
  });

  function checkVisible() {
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
