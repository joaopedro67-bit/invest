import {
  marketGroups,
  marketHistory,
  marketKeys,
  marketMaxCacheAge,
  marketTtl,
  parseMarket,
  parsePublicCrypto,
  publicCrypto,
  publicCryptoUrl,
  readMarketCache,
  type MarketGroup,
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
  const preview = panel.dataset.restricted === "true";
  const allowed = marketKeys.filter((group) => group !== "b3" || preview);
  const usePublicCrypto = (group: MarketGroup) =>
    group === "cripto" && !preview;
  const filter = one<HTMLInputElement>("#busca-mercado");
  const refresh = one<HTMLButtonElement>("[data-market-refresh]");
  const auto = one<HTMLInputElement>("[data-market-auto]");
  const status = one("[data-market-status]");
  const detail = one("#detalhes-do-ativo");
  const heading = one("#mercado-ativo");
  const slider = one<HTMLInputElement>("#mercado-ponto");
  const graph = one("[data-market-graph]");
  const graphHint = one("[data-market-history-message]");
  const money = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 8,
  });
  const pct = new Intl.NumberFormat("pt-BR", {
    style: "percent",
    signDisplay: "exceptZero",
    maximumFractionDigits: 2,
  });
  const dates = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });
  const cache = new Map<
    MarketGroup,
    NonNullable<ReturnType<typeof readMarketCache>>
  >();
  const nextRequest = new Map<MarketGroup, number>();
  const historyCache = new Map<string, { values: number[]; saved: number }>();
  const pendingHistory = new Map<string, Promise<number[]>>();
  const cachedOnly = new Set<MarketGroup>();
  let groupFilter = "destaques";
  let active: HTMLButtonElement | undefined;
  let running = false;
  let started = false;
  let plotted: number[] = [];
  let relativeChart = false;
  let coordinates: number[][] = [];
  let detailVersion = 0;

  function scopedKey(group: MarketGroup) {
    const feed = usePublicCrypto(group) ? "cripto-awesome" : group;
    return `simula-e-poupa:mercado:v1:${feed}`;
  }

  for (const group of allowed) {
    try {
      const saved = readMarketCache(
        group,
        localStorage.getItem(scopedKey(group)),
        Date.now(),
      );
      if (saved) {
        cache.set(group, saved);
        cachedOnly.add(group);
      }
    } catch {
      /* Storage can be disabled. */
    }
  }

  const normalized = (value: string) =>
    value.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/\p{M}/gu, "");
  function applyFilter() {
    const query = normalized(filter.value.trim());
    let visible = 0;
    for (const card of cards) {
      const id = card.dataset.asset!;
      const name =
        card.querySelector("strong")!.textContent +
        " " +
        card.querySelector("strong + span")!.textContent;
      const fitsGroup =
        groupFilter === "destaques"
          ? query !== "" ||
            all("[data-ticker]").some((link) => link.dataset.ticker === id)
          : groupFilter === card.dataset.group;
      card.hidden = !(fitsGroup && normalized(name).includes(query));
      if (!card.hidden) visible++;
    }
    one("[data-market-empty]").hidden = visible !== 0;
  }

  function paint() {
    for (const [group, data] of cache) {
      if (Date.now() - data.saved > marketMaxCacheAge) cache.delete(group);
    }
    for (const card of cards) {
      const group = card.dataset.group as MarketGroup;
      const id = card.dataset.asset!;
      const record = cache.get(group);
      const quote = record?.quotes[id];
      const price = card.querySelector("[data-quote-price]")!;
      const change = card.querySelector("[data-quote-change]")!;
      const state = card.querySelector("[data-quote-state]")!;
      const ticker = panel.querySelector<HTMLElement>(
        `[data-ticker="${id}"] span`,
      );
      const changeText =
        quote?.change === undefined ? "" : pct.format(quote.change / 100);
      const color = !quote?.change ? "" : quote.change > 0 ? "gain" : "loss";
      price.textContent = quote ? money.format(quote.price) : "—";
      change.textContent = changeText;
      change.className = color;
      if (ticker) {
        ticker.textContent = quote ? `${price.textContent} ${changeText}` : "—";
        ticker.className = color;
      }
      state.textContent = quote
        ? cachedOnly.has(group) || Date.now() - record!.saved >= marketTtl
          ? "Última consulta salva"
          : group === "b3"
            ? "Fechamento"
            : "Cotação de referência"
        : !allowed.includes(group)
          ? "Consulte em detalhes"
          : started
            ? "Cotação indisponível"
            : "Aguardando consulta";
    }
  }

  async function getJson(url: string) {
    const response = await fetch(url, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json() as Promise<unknown>;
  }

  async function loadGroup(group: MarketGroup) {
    const now = Date.now();
    const previous = cache.get(group);
    if (previous && now - previous.saved < marketTtl) return;
    if (now < (nextRequest.get(group) ?? 0)) return;
    nextRequest.set(group, now + marketTtl);
    try {
      const payload = await getJson(
        usePublicCrypto(group) ? publicCryptoUrl : marketGroups[group].url,
      );
      const received = usePublicCrypto(group)
        ? parsePublicCrypto(payload)
        : parseMarket(group, payload);
      if (!Object.keys(received).length)
        throw new Error("Sem cotações válidas");
      const data = { saved: Date.now(), quotes: received };
      cache.set(group, data);
      cachedOnly.delete(group);
      try {
        localStorage.setItem(scopedKey(group), JSON.stringify(data));
      } catch {
        /* In-memory cache remains available. */
      }
    } catch {
      if (previous) cachedOnly.add(group);
    }
  }

  async function load() {
    if (running) return;
    running = true;
    started = true;
    refresh.disabled = true;
    status.textContent = "Consultando os provedores disponíveis…";
    await Promise.all(allowed.map(loadGroup));
    running = false;
    refresh.disabled = false;
    refresh.textContent = "Atualizar cotações";
    paint();
    const unavailable = allowed.filter(
      (group) => !cache.has(group) || cachedOnly.has(group),
    );
    status.textContent = unavailable.length
      ? `Sem resposta atualizada para ${unavailable.map((group) => marketGroups[group].title).join(", ")}. Mostramos os últimos dados salvos quando disponíveis.`
      : "Cotações disponíveis. Confira o horário dos dados nos detalhes do ativo.";
    if (active) void showDetail(active, false);
  }

  async function loadHistory(group: MarketGroup, id: string) {
    const existing = historyCache.get(id);
    if (existing && Date.now() - existing.saved < marketTtl)
      return existing.values;
    const pending = pendingHistory.get(id);
    if (pending) return pending;
    const historyGroup = usePublicCrypto(group) ? "moedas" : group;
    const symbol = usePublicCrypto(group)
      ? publicCrypto[id as keyof typeof publicCrypto]
      : id.slice(0, 3);
    const url =
      historyGroup === "moedas"
        ? `https://economia.awesomeapi.com.br/json/daily/${symbol}-BRL/30`
        : group === "cripto"
          ? `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=brl&days=7`
          : `https://brapi.dev/api/quote/${id}?range=1mo&interval=1d`;
    const task = getJson(url)
      .then((data) => marketHistory(historyGroup, data, id))
      .catch(() => [])
      .then((values) => {
        historyCache.set(id, { saved: Date.now(), values });
        pendingHistory.delete(id);
        return values;
      });
    pendingHistory.set(id, task);
    return task;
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
    const value = relativeChart
      ? pct.format(plotted[index] / 100 - 1)
      : money.format(plotted[index]);
    const description = `Ponto ${index + 1} de ${plotted.length}: ${value}`;
    slider.setAttribute("aria-valuetext", description);
    one("[data-market-point]").textContent = description;
  }

  function draw(values: number[], group: MarketGroup, relative = false) {
    if (values.length < 2) {
      graphHint.textContent =
        "Histórico indisponível na fonte para este ativo.";
      return;
    }
    plotted = values;
    relativeChart = relative;
    const min = Math.min(...values);
    const amplitude = Math.max(...values) - min;
    coordinates = values.map((value, index) => [
      8 + (index * 304) / (values.length - 1),
      amplitude ? 102 - (94 * (value - min)) / amplitude : 55,
    ]);
    graph
      .querySelector("polyline")!
      .setAttribute(
        "points",
        coordinates.map((point) => point.join(",")).join(" "),
      );
    one("[data-market-period]").textContent = relative
      ? "Variação no sparkline de 7 dias a partir do primeiro ponto. A série em reais está indisponível."
      : group === "cripto"
        ? "Preços em reais dos últimos 7 dias disponíveis"
        : "Até 30 registros diários";
    slider.max = String(values.length - 1);
    slider.value = slider.max;
    graphHint.textContent = "";
    graph.hidden = false;
    movePoint();
  }

  async function showDetail(card: HTMLButtonElement, focus: boolean) {
    const version = ++detailVersion;
    active?.removeAttribute("aria-current");
    active = card;
    card.setAttribute("aria-current", "true");
    const group = card.dataset.group as MarketGroup;
    const id = card.dataset.asset!;
    const record = cache.get(group);
    const quote = record?.quotes[id];
    const ttlCrypto = group === "cripto" && preview;
    const source = usePublicCrypto(group)
      ? "AwesomeAPI"
      : marketGroups[group].source;
    heading.textContent = card.querySelector("strong")!.textContent;
    detail.hidden = false;
    if (focus) heading.focus();
    one("[data-market-source]").textContent = quote
      ? `${source} · ${quote.at ? dates.format(quote.at) + " (Brasília)" : "Horário da cotação não informado"} · ${card.querySelector("[data-quote-state]")!.textContent}`
      : allowed.includes(group)
        ? "Carregue as cotações para consultar este ativo."
        : "Para consultar o fechamento, abra a fonte oficial da B3 no link abaixo.";
    one("[data-market-b3-link]").hidden =
      group !== "b3" || allowed.includes(group);
    const lines = quote
      ? [
          ["Preço em reais", money.format(quote.price)],
          [
            ttlCrypto ? "Máxima em 24 horas" : "Máxima na sessão informada",
            quote.high === undefined
              ? "Indisponível"
              : money.format(quote.high),
          ],
          [
            ttlCrypto ? "Mínima em 24 horas" : "Mínima na sessão informada",
            quote.low === undefined ? "Indisponível" : money.format(quote.low),
          ],
          [
            ttlCrypto ? "Variação em 24 horas" : "Variação informada",
            quote.change === undefined
              ? "Indisponível"
              : pct.format(quote.change / 100),
          ],
          ["Consulta salva", dates.format(record!.saved) + " (Brasília)"],
        ]
      : [];
    one("[data-market-values]").replaceChildren(
      ...lines.flatMap(([label, value]) => {
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        return [dt, dd];
      }),
    );
    graph.hidden = true;
    graphHint.textContent = "";
    if (!quote) return;
    graphHint.textContent = "Buscando histórico…";
    const values = await loadHistory(group, id);
    if (detailVersion !== version) return;
    if (group === "cripto" && values.length < 2 && quote.history.length >= 2) {
      const first = quote.history[0];
      draw(
        quote.history.map((value) => 100 * (value / first)),
        group,
        true,
      );
    } else {
      draw(values, usePublicCrypto(group) ? "moedas" : group);
    }
  }

  filter.addEventListener("input", applyFilter);
  all<HTMLInputElement>('input[name="grupo-mercado"]').forEach((radio) =>
    radio.addEventListener("change", () => {
      groupFilter = radio.value;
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
      );
      if (card) void showDetail(card, true);
    }),
  );
  refresh.addEventListener("click", () => void load());
  auto.addEventListener("change", () => {
    if (auto.checked) void load();
  });
  window.setInterval(() => {
    paint();
    if (auto.checked && !document.hidden) void load();
  }, marketTtl);
  slider.addEventListener("input", movePoint);
  paint();
  applyFilter();
  if (cache.size)
    status.textContent = "Mostrando cotações salvas neste navegador.";
  void load();
}
