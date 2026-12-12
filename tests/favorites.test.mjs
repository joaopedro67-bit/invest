import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createFavoriteStore,
  favoriteLimit,
  favoriteStorageKey,
  parseFavorites,
} from "../src/lib/favorites.ts";

const compound = "ferramenta:juros-compostos";
const guide = "conteudo:guia-teste";
const key = favoriteStorageKey("/invest/");

function memory() {
  const records = new Map();
  return {
    records,
    getItem: (name) => records.get(name) ?? null,
    setItem: (name, value) => records.set(name, value),
    removeItem: (name) => records.delete(name),
  };
}

test("grava apenas identificadores após uma ação e restaura a lista em uma nova leitura", () => {
  const storage = memory();
  const list = createFavoriteStore(() => storage, key);
  assert.deepEqual(list.read(), { state: "ready", ids: [] });
  assert.equal(storage.records.size, 0);
  assert.deepEqual(list.set(compound, true), { ok: true });
  assert.deepEqual(list.set(compound, true), { ok: true });
  assert.deepEqual(list.set(guide, true), { ok: true });
  assert.deepEqual(JSON.parse(storage.getItem(key)), {
    version: 1,
    ids: [guide, compound],
  });
  const reloaded = createFavoriteStore(() => storage, key);
  assert.deepEqual(reloaded.read(), { state: "ready", ids: [guide, compound] });
});

test("remove um favorito ou toda a lista preservando outras chaves e caminhos base", () => {
  const storage = memory();
  const first = createFavoriteStore(() => storage, key);
  const second = createFavoriteStore(() => storage, key);
  const root = createFavoriteStore(() => storage, favoriteStorageKey("/"));
  storage.setItem("outra-chave", "valor");
  root.set(compound, true);
  first.set(guide, true);
  second.set(compound, true);
  first.set(guide, false);
  assert.deepEqual(second.read(), { state: "ready", ids: [compound] });
  assert.deepEqual(second.clear(), { ok: true });
  assert.equal(storage.getItem(key), null);
  assert.equal(storage.getItem("outra-chave"), "valor");
  assert.deepEqual(root.read(), { state: "ready", ids: [compound] });
  root.set(compound, false);
  assert.equal(storage.getItem(favoriteStorageKey("/")), null);
});

test("recusa formatos desconhecidos, elimina duplicatas válidas e bloqueia URLs persistidas", () => {
  assert.deepEqual(
    parseFavorites('{"version":1,"ids":["https://example.invalid"]}'),
    { state: "invalid" },
  );
  assert.deepEqual(
    parseFavorites('{"version":1,"ids":["conteudo:guia","conteudo:guia"]}'),
    {
      state: "ready",
      ids: ["conteudo:guia"],
    },
  );
  for (const raw of [
    "{",
    "{}",
    '{"version":1,"ids":null}',
    "x".repeat(16_001),
  ]) {
    assert.deepEqual(parseFavorites(raw), { state: "invalid" });
  }
  const storage = memory();
  const list = createFavoriteStore(() => storage, key);
  storage.setItem(key, '{"version":2,"ids":["conteudo:guia"]}');
  assert.deepEqual(list.read(), { state: "unsupported" });
  assert.deepEqual(list.set(compound, true), {
    ok: false,
    reason: "unsupported",
  });
  assert.equal(storage.getItem(key), '{"version":2,"ids":["conteudo:guia"]}');
  assert.deepEqual(list.clear(), { ok: true });
  assert.equal(storage.getItem(key), null);
});

test("mantém a lista anterior diante de quota, bloqueio e limite de itens", () => {
  const blocked = createFavoriteStore(() => {
    throw new Error("Armazenamento bloqueado");
  }, key);
  assert.deepEqual(blocked.read(), { state: "unavailable" });
  assert.deepEqual(blocked.set(compound, true), {
    ok: false,
    reason: "unavailable",
  });
  assert.deepEqual(blocked.clear(), { ok: false, reason: "write" });

  const storage = memory();
  const full = Array.from(
    { length: favoriteLimit },
    (_, index) => `conteudo:guia-${index}`,
  );
  storage.setItem(key, JSON.stringify({ version: 1, ids: full }));
  const list = createFavoriteStore(() => storage, key);
  assert.deepEqual(list.set(compound, true), { ok: false, reason: "limit" });
  assert.deepEqual(list.read(), { state: "ready", ids: full });
  list.set(full[0], false);
  const quota = createFavoriteStore(
    () => ({
      ...storage,
      setItem() {
        throw new Error("Quota esgotada");
      },
    }),
    key,
  );
  assert.deepEqual(quota.set(compound, true), { ok: false, reason: "write" });
  assert.deepEqual(list.read(), { state: "ready", ids: full.slice(1) });
});
