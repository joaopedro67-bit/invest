import { marketChange } from "../lib/market-series";
const catalog = document.querySelector<HTMLElement>("[data-investor-catalog]");
function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
if (catalog) {
  const cards = [...catalog.querySelectorAll<HTMLElement>("[data-asset]")];
  const favorites = new Set(load<string[]>("investor-favorites", []));
  const search = catalog.querySelector<HTMLInputElement>("[data-search]")!;
  const filters = [
    ...catalog.querySelectorAll<HTMLSelectElement>("[data-filter]"),
  ];
  const only = catalog.querySelector<HTMLInputElement>(
    "[data-favorites-only]",
  )!;
  const comparison = catalog.querySelector<HTMLElement>("[data-comparison]")!;
  function render() {
    let count = 0;
    for (const card of cards) {
      const ticker = card.dataset.asset!;
      card.hidden =
        !card
          .textContent!.toLowerCase()
          .includes(search.value.trim().toLowerCase()) ||
        filters.some(
          (f) => f.value && card.dataset[f.dataset.filter!] !== f.value,
        ) ||
        (only.checked && !favorites.has(ticker));
      if (!card.hidden) count++;
      card
        .querySelector("[data-favorite]")
        ?.setAttribute("aria-pressed", String(favorites.has(ticker)));
    }
    catalog!.querySelector("[data-count]")!.textContent = String(count);
    comparison.replaceChildren(
      ...cards
        .filter(
          (c) => c.querySelector<HTMLInputElement>("[data-compare]")?.checked,
        )
        .map((c) => {
          const item = document.createElement("p");
          item.textContent =
            c.querySelector("h2")!.textContent +
            " — " +
            c.querySelector("[data-metrics]")!.textContent;
          return item;
        }),
    );
  }
  for (const card of cards) {
    card.querySelector("[data-favorite]")?.addEventListener("click", () => {
      const ticker = card.dataset.asset!;
      if (favorites.has(ticker)) favorites.delete(ticker);
      else favorites.add(ticker);
      try {
        localStorage.setItem(
          "investor-favorites",
          JSON.stringify([...favorites]),
        );
      } catch {
        /* session only */
      }
      render();
    });
  }
  catalog.addEventListener("input", render);
  render();
}
const tool = document.querySelector<HTMLElement>("[data-price-tool]");
if (tool) {
  const key = "investor-prices-" + tool.dataset.ticker;
  const rows = load<Record<string, number>>(key, {});
  const form = tool.querySelector<HTMLFormElement>("form")!;
  const choice = tool.querySelector<HTMLSelectElement>("[data-observation]")!;
  const canvas = tool.querySelector<HTMLCanvasElement>("canvas")!;
  const output = tool.querySelector<HTMLElement>("[data-observation-value]")!;
  const list = tool.querySelector<HTMLElement>("[data-price-list]")!;
  function inspect() {
    const price = rows[choice.value];
    const ratios = tool!.querySelector<HTMLElement>("[data-local-ratios]")!;
    const eps = Number(tool!.dataset.eps);
    const book = Number(tool!.dataset.book);
    const dividend = Number(tool!.dataset.dividend);
    const format = (v: number) =>
      v.toLocaleString(document.documentElement.lang, {
        maximumFractionDigits: 2,
      });
    const en = document.documentElement.lang === "en-US";
    ratios.textContent = price
      ? [
          eps > 0 && choice.value >= (tool!.dataset.epsFiled || "9999")
            ? (en ? "P/E: " : "P/L: ") +
              format(price / eps) +
              "× (" +
              tool!.dataset.epsDate +
              ")"
            : "",
          book > 0 && choice.value >= (tool!.dataset.bookFiled || "9999")
            ? (en ? "P/B: " : "P/VP: ") +
              format(price / book) +
              "× (" +
              tool!.dataset.bookDate +
              ")"
            : "",
          Number.isFinite(dividend) &&
          dividend >= 0 &&
          choice.value >= (tool!.dataset.dividendFiled || "9999")
            ? "Dividend yield: " +
              format((dividend / price) * 100) +
              "% (" +
              tool!.dataset.dividendDate +
              ")"
            : "",
        ]
          .filter(Boolean)
          .join(" · ")
      : "";
    if (tool!.dataset.index === "true" && price) {
      const history = Object.entries(rows)
        .filter(
          ([date, value]) =>
            date <= choice.value && Number.isFinite(value) && value > 0,
        )
        .sort(([a], [b]) => a.localeCompare(b));
      const labels = en
        ? ["Daily", "Weekly", "Monthly", "Annual"]
        : ["Diária", "Semanal", "Mensal", "Anual"];
      ratios.textContent =
        (en ? "Local history: " : "Histórico pessoal: ") +
        [1, 7, 30, 365]
          .map((days, i) => {
            const change = marketChange(history, days);
            return (
              labels[i] +
              " " +
              (change === undefined ? "—" : format(change) + "%")
            );
          })
          .join(" · ");
    }
    output.textContent = choice.value
      ? choice.value +
        " — " +
        rows[choice.value].toLocaleString(document.documentElement.lang)
      : "";
  }
  function render() {
    const entries = Object.entries(rows)
      .filter(
        ([d, v]) =>
          /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(v) && v > 0,
      )
      .sort(([a], [b]) => a.localeCompare(b));
    choice.replaceChildren(...entries.map(([d]) => new Option(d, d)));
    list.replaceChildren(
      ...entries.map(([d, v]) => {
        const li = document.createElement("li");
        li.textContent =
          d + " — " + v.toLocaleString(document.documentElement.lang);
        return li;
      }),
    );
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 600, 220);
      if (entries.length) {
        const vals = entries.map(([, v]) => v);
        const min = Math.min(...vals),
          max = Math.max(...vals);
        ctx.strokeStyle = getComputedStyle(canvas).color;
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = 3;
        ctx.beginPath();
        entries.forEach(([, v], i) => {
          const x = 20 + (i * 560) / Math.max(1, entries.length - 1),
            y = 200 - ((v - min) / Math.max(max - min, 0.01)) * 180;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          ctx.fillRect(x - 3, y - 3, 6, 6);
        });
        ctx.stroke();
      }
    }
    inspect();
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(rows));
    } catch {
      /* session only */
    }
    render();
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const day = String(data.get("day")),
      price = Number(data.get("price"));
    if (
      /^\d{4}-\d{2}-\d{2}$/.test(day) &&
      Number.isFinite(price) &&
      price > 0
    ) {
      rows[day] = price;
      save();
      form.reset();
    }
  });
  choice.addEventListener("change", inspect);
  tool.querySelector("[data-delete-price]")?.addEventListener("click", () => {
    delete rows[choice.value];
    save();
  });
  render();
}
