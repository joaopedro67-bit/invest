export const favoriteLimit = 100;
const version = 1;
const idPattern = /^(?:conteudo|ferramenta):[a-z0-9]+(?:-[a-z0-9]+)*$/;
type StorageAccess = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type ReadFailure = "unavailable" | "invalid" | "unsupported";
export type FavoriteRead =
  { state: "ready"; ids: string[] } | { state: ReadFailure };
export type FavoriteWrite =
  { ok: true } | { ok: false; reason: ReadFailure | "limit" | "write" };

export function favoriteStorageKey(base: string) {
  return `investprofit:favoritos:${base}`;
}

function validId(id: unknown): id is string {
  return typeof id === "string" && id.length <= 128 && idPattern.test(id);
}

export function parseFavorites(raw: string | null): FavoriteRead {
  if (raw === null) return { state: "ready", ids: [] };
  if (raw.length > 16_000) return { state: "invalid" };
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null || !("version" in data)) {
      return { state: "invalid" };
    }
    if (data.version !== version) return { state: "unsupported" };
    if (!("ids" in data) || !Array.isArray(data.ids))
      return { state: "invalid" };
    const ids = data.ids as unknown[];
    if (ids.length > favoriteLimit || !ids.every(validId))
      return { state: "invalid" };
    return { state: "ready", ids: [...new Set(ids)] };
  } catch {
    return { state: "invalid" };
  }
}

export function createFavoriteStore(access: () => StorageAccess, key: string) {
  function read(): FavoriteRead {
    try {
      return parseFavorites(access().getItem(key));
    } catch {
      return { state: "unavailable" };
    }
  }

  function clear(): FavoriteWrite {
    try {
      access().removeItem(key);
      return { ok: true };
    } catch {
      return { ok: false, reason: "write" };
    }
  }

  function set(id: string, saved: boolean): FavoriteWrite {
    if (!validId(id)) return { ok: false, reason: "invalid" };
    const current = read();
    if (current.state !== "ready") return { ok: false, reason: current.state };
    if (current.ids.includes(id) === saved) return { ok: true };
    if (saved && current.ids.length >= favoriteLimit)
      return { ok: false, reason: "limit" };

    const ids = saved
      ? [id, ...current.ids]
      : current.ids.filter((item) => item !== id);
    if (ids.length === 0) return clear();
    try {
      access().setItem(key, JSON.stringify({ version, ids }));
      return { ok: true };
    } catch {
      return { ok: false, reason: "write" };
    }
  }

  return { read, set, clear };
}
