export interface SearchItem {
  title: string;
  description: string;
  terms: string;
  kind: string;
  category?: string;
  level?: string;
}

type Filters = Partial<Pick<SearchItem, "kind" | "category" | "level">>;

export const titleOrder = new Intl.Collator("pt-BR", { sensitivity: "base" });

const stopWords = new Set([
  "a",
  "as",
  "da",
  "das",
  "de",
  "do",
  "dos",
  "e",
  "em",
  "na",
  "nas",
  "no",
  "nos",
  "o",
  "os",
  "para",
  "por",
  "um",
  "uma",
]);

function normalize(value: string) {
  return value
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function createSearchIndex<T extends SearchItem>(items: T[]) {
  return items.map((item) => {
    const title = normalize(item.title);
    return {
      item,
      title,
      titleWords: title.split(" "),
      otherWords: normalize(`${item.description} ${item.terms}`).split(" "),
    };
  });
}

export function searchCatalog<T extends SearchItem>(
  index: ReturnType<typeof createSearchIndex<T>>,
  query: string,
  { kind, category, level }: Filters = {},
): T[] {
  const phrase = normalize(query);
  const tokens = [...new Set(phrase.split(" ").filter(Boolean))];
  const significant = tokens.filter((word) => !stopWords.has(word));
  const words = significant.length ? significant : tokens;

  const results = [];
  for (const record of index) {
    const { item, title, titleWords, otherWords } = record;
    if (
      (kind && item.kind !== kind) ||
      (category && item.category !== category) ||
      (level && item.level !== level)
    )
      continue;

    const weights = words.map((word) => {
      if (titleWords.includes(word)) return 4;
      if (titleWords.some((part) => part.startsWith(word))) return 3;
      if (otherWords.includes(word)) return 2;
      return otherWords.some((part) => part.startsWith(word)) ? 1 : 0;
    });
    if (weights.includes(0)) continue;

    const titleBonus = phrase && title === phrase ? 8 : 0;
    const score = weights.reduce((total, weight) => total + weight, titleBonus);
    results.push({ item, score });
  }

  return results
    .sort(
      (left, right) =>
        right.score - left.score ||
        titleOrder.compare(left.item.title, right.item.title),
    )
    .map(({ item }) => item);
}
