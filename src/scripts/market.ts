import {
  marketGroups,
  marketHistory,
  marketTtl,
  marketMaxCacheAge,
  parseMarket,
  feeds,
  feedKeys,
  readMarketCache,
  getJson,
  mergeQuotes,
  assetCount,
  money,
  changeText,
  tone,
  quoteTime,
  type MarketGroup,
  type QuoteSet,
  type Feed,
} from "../lib/market";

const panel = document.querySelector<HTMLElement>("[data-market]");
if (panel) setupMarket(panel);

function setupMarket(panel: HTMLElement) {
  const all = <T extends HTMLElement>(selector: string) => [
    ...panel.querySelectorAll<T>(selector),
  ];
  const one = <T extends HTMLElement>(selector: string) =>
    panel.querySelector<T>(selector)!;
  const cards = all<HTMLButtonElement>("[data-asset]");
  const filter = one<HTMLInputElement>("#busca-mercado");
  const refresh = one<HTMLButtonElement>("[data-market-refresh]");
  const auto = one<HTMLInputElement>("[data-market-auto]");
  const status = one("[data-market-status]");
  const detail = one("#detalhes-do-ativo");
  const heading = one("#mercado-ativo");
  const slider = one<HTMLInputElement>("#mercado-ponto");
  const graph = one("[data-market-graph]");
  const graphHint = one("[data-market-history-message]");
  const snapshot: QuoteSet = JSON.parse(panel.dataset.market!);
  const quotes: QuoteSet = { ...snapshot };
  const saved: QuoteSet = {};
  const nextRequest = new Map<Feed, number>();
  const historyCache = new Map<
    string,
    { saved: number; values: Promise<number[]> }
  >();
  const fresh = new Set<string>();
  const key = (feed: Feed) => "simula-e-poupa:mercado:v2:" + feed;
  let active = cards[0];
  let running = false;
  let plotted: number[] = [];
  let coordinates: number[][] = [];
  let detailVersion = 0;
  let groupFilter = "destaques";

  for (const feed of feedKeys) {
    try {
      const cache = readMarketCache(
        feed,
        localStorage.getItem(key(feed)),
        Date.now(),
      );
      if (!cache) continue;
      mergeQuotes(saved, cache.quotes);
      mergeQuotes(quotes, cache.quotes);
      if (
        cache.saved + marketTtl > Date.now() &&
        feeds[feed].ids.every(
          (id) => cache.quotes[id] && quotes[id] === cache.quotes[id],
        )
      ) {
        nextRequest.set(feed, cache.saved + marketTtl);
        for (const id of feeds[feed].ids)
          if (quotes[id] === cache.quotes[id]) fresh.add(id);
      }
    } catch {
      /* O painel também funciona sem armazenamento. */
    }
  }

  const normalized = (value: string) =>
    value.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/\p{M}/gu, "");
  function applyFilter() {
    const query = normalized(filter.value.trim());
    for (const card of cards) {
      const inGroup =
        groupFilter === "destaques"
          ? query !== "" || card.hasAttribute("data-highlight")
          : groupFilter === card.dataset.group;
      card.hidden = !(
        inGroup && normalized(card.dataset.label!).includes(query)
      );
    }
    const first = cards.find((card) => !card.hidden);
    one("[data-market-empty]").hidden = !!first;
    detail.hidden = !first;
    if (first && active.hidden) void showDetail(first, false);
  }

  function paint() {
    for (const card of cards) {
      const group = card.dataset.group as MarketGroup;
      const id = card.dataset.asset!;
      const q = quotes[id];
      const price = money(q.price, group);
      const change = changeText(q.change);
      const color = tone(q.change);
      const ticker = panel.querySelector<HTMLElement>(
        '[data-ticker="' + id + '"]',
      );
      for (const node of [card, ticker]) {
        if (!node) continue;
        node.querySelector("[data-quote-price]")!.textContent = price;
        const badge = node.querySelector("[data-quote-change]")!;
        badge.textContent = change;
        badge.className = color;
        node.querySelector("[data-quote-state]")!.textContent =
          (fresh.has(id) ? "" : "Arquivo · ") + quoteTime(group, q.at);
      }
    }
  }

  async function loadFeed(feed: Feed) {
    const now = Date.now();
    if (now < (nextRequest.get(feed) ?? 0)) return;
    const ids = feeds[feed].ids;
    for (const id of ids) fresh.delete(id);
    try {
      const received = parseMarket(feed, await getJson(feeds[feed].url));
      mergeQuotes(saved, received);
      mergeQuotes(quotes, received);
      for (const id of ids)
        if (
          received[id] === quotes[id] &&
          now - received[id].at <= marketMaxCacheAge
        )
          fresh.add(id);
      if (ids.every((id) => fresh.has(id))) {
        nextRequest.set(feed, now + marketTtl);
      }
      if (Object.keys(received).length) {
        localStorage.setItem(
          key(feed),
          JSON.stringify({
            saved: ids.every((id) => fresh.has(id)) ? now : now - marketTtl,
            quotes: Object.fromEntries(ids.map((id) => [id, saved[id]])),
          }),
        );
      }
    } catch {
      /* Preservar o último preço datado mesmo em falha parcial. */
    }
    for (const id of ids) {
      if (!fresh.has(id) && now - quotes[id].at > marketMaxCacheAge)
        quotes[id] = snapshot[id];
    }
    paint();
    if (ids.includes(active.dataset.asset!)) void showDetail(active, false);
  }

  async function load() {
    if (running) return;
    const cached = feedKeys.every(
      (feed) => Date.now() < (nextRequest.get(feed) ?? 0),
    );
    running = true;
    refresh.disabled = true;
    status.textContent = "Conferindo os preços nas fontes…";
    await Promise.all(feedKeys.map(loadFeed));
    running = false;
    refresh.disabled = false;
    status.textContent =
      fresh.size === assetCount
        ? (cached
            ? "Preços salvos há menos de 2 min"
            : assetCount + " ativos") + " · Horários de Brasília"
        : assetCount -
          fresh.size +
          " de " +
          assetCount +
          " preços em arquivo. Confira as datas.";
  }

  function loadHistory(group: MarketGroup, id: string) {
    const existing = historyCache.get(id);
    if (existing && Date.now() - existing.saved < marketTtl)
      return existing.values;
    const url =
      group === "moedas"
        ? "https://economia.awesomeapi.com.br/json/daily/" +
          id.slice(0, 3) +
          "-BRL/30"
        : marketGroups.cripto.url +
          "/klines?interval=1d&limit=30&symbol=" +
          marketGroups.cripto.assets[
            id as keyof typeof marketGroups.cripto.assets
          ][0] +
          "BRL";
    const values = getJson(url)
      .then((data) => marketHistory(group, data))
      .catch(() => []);
    historyCache.set(id, { saved: Date.now(), values });
    return values;
  }

  function movePoint() {
    const index = Number(slider.value);
    const [x, y] = coordinates[index];
    const line = graph.querySelector("line")!;
    const marker = graph.querySelector("circle")!;
    line.setAttribute("x1", String(x));
    line.setAttribute("x2", String(x));
    marker.setAttribute("cx", String(x));
    marker.setAttribute("cy", String(y));
    const description =
      "Ponto " +
      (index + 1) +
      " de " +
      plotted.length +
      " · " +
      money(plotted[index], active.dataset.group as MarketGroup);
    slider.setAttribute("aria-valuetext", description);
    one("[data-market-point]").textContent = description;
  }

  function draw(values: number[], id: string) {
    if (values.length < 2) {
      graphHint.textContent =
        "Histórico indisponível na fonte para este ativo.";
      return;
    }
    plotted = values;
    const min = Math.min(...values);
    const amplitude = Math.max(...values) - min;
    coordinates = values.map((value, index) => [
      8 + (index * 304) / (values.length - 1),
      amplitude ? 102 - (94 * (value - min)) / amplitude : 55,
    ]);
    const points = coordinates.map((point) => point.join(",")).join(" ");
    graph.querySelector("polyline")!.setAttribute("points", points);
    graph
      .querySelector("polygon")!
      .setAttribute("points", "8,110 " + points + " 312,110");
    one("[data-market-period]").textContent =
      id === "polkadot"
        ? "Amostras de 24 h"
        : values.length + " registros diários";
    slider.max = String(values.length - 1);
    slider.value = slider.max;
    graphHint.textContent = "";
    graph.hidden = false;
    movePoint();
  }

  async function showDetail(card: HTMLButtonElement, focus: boolean) {
    const version = ++detailVersion;
    active.removeAttribute("aria-current");
    active = card;
    card.setAttribute("aria-current", "true");
    const group = card.dataset.group as MarketGroup;
    const id = card.dataset.asset!;
    const q = quotes[id];
    heading.textContent = card.dataset.label!;
    if (focus) {
      detail.hidden = false;
      heading.focus({ preventScroll: true });
      detail.scrollIntoView({ block: "nearest" });
    }
    one("[data-market-source]").textContent =
      (id === "polkadot" ? "Coinbase" : marketGroups[group].source) +
      " · " +
      quoteTime(group, q.at) +
      (fresh.has(id) ? "" : " · Arquivo");
    one("[data-market-price]").textContent = money(q.price, group);
    const badge = one("[data-market-change]");
    badge.textContent = changeText(q.change);
    badge.className = tone(q.change);
    one("[data-market-window]").textContent =
      group === "cripto"
        ? "24 h"
        : group === "b3"
          ? "Entre fechamentos"
          : "No dia";
    one("[data-market-high]").textContent = q.high ? money(q.high, group) : "—";
    one("[data-market-low]").textContent = q.low ? money(q.low, group) : "—";
    graph.hidden = true;
    graphHint.textContent = "Buscando histórico…";
    const values =
      group === "b3" || id === "polkadot"
        ? q.history
        : await loadHistory(group, id);
    if (detailVersion === version) draw(values, id);
  }

  filter.addEventListener("input", applyFilter);
  all<HTMLInputElement>('input[name="grupo-mercado"]').forEach((radio) =>
    radio.addEventListener("change", () => {
      groupFilter = radio.value;
      filter.value = "";
      applyFilter();
    }),
  );
  cards.forEach((card) =>
    card.addEventListener("click", () => void showDetail(card, true)),
  );
  all<HTMLAnchorElement>("[data-ticker]").forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const card = cards.find(
        (item) => item.dataset.asset === link.dataset.ticker,
      )!;
      if (card.hidden)
        one<HTMLInputElement>('input[value="destaques"]').click();
      filter.value = "";
      applyFilter();
      void showDetail(card, true);
    }),
  );
  refresh.addEventListener("click", () => void load());
  auto.addEventListener("change", () => {
    if (auto.checked) void load();
  });
  window.setInterval(() => {
    if (auto.checked && !document.hidden) void load();
  }, marketTtl);
  slider.addEventListener("input", movePoint);
  paint();
  applyFilter();
  void showDetail(active, false);
  void load();
}
