import { centers } from "../data/centers";
export type Snapshot = {
  title: string;
  path: string;
  rows: [string, string][];
};
export type RecordItem = {
  id: string;
  center: string;
  kind: string;
  name: string;
  date: string;
  value: number | null;
  snapshot?: Snapshot;
  deleted?: boolean;
  done?: boolean;
  details?: Record<string, string>;
};
export type Workspace = {
  active: string;
  profiles: { name: string; records: RecordItem[] }[];
};
function workspaceKey() {
  return typeof document !== "undefined" &&
    document.documentElement.lang === "en-US"
    ? "sep:workspace:v1:USD"
    : "sep:workspace:v1";
}
const clean = (): Workspace => ({
  active: workspaceKey().endsWith(":USD") ? "Personal" : "Pessoal",
  profiles: [
    {
      name: workspaceKey().endsWith(":USD") ? "Personal" : "Pessoal",
      records: [],
    },
  ],
});
const short = (x: unknown, max: number): x is string =>
  typeof x === "string" && x.trim().length > 0 && x.length <= max;
function validRecord(item: RecordItem) {
  if (
    !item ||
    (item.deleted !== undefined && typeof item.deleted !== "boolean") ||
    (item.done !== undefined && typeof item.done !== "boolean") ||
    !short(item.id, 100) ||
    (item.details !== undefined &&
      (!item.details ||
        Array.isArray(item.details) ||
        typeof item.details !== "object" ||
        Object.entries(item.details).length > 16 ||
        Object.entries(item.details).some(
          ([k, v]) =>
            !/^[-a-z]+$/.test(k) || typeof v !== "string" || v.length > 1600,
        ))) ||
    !centers.some((center) => center.id === item.center) ||
    !short(item.kind, 60) ||
    !short(item.name, 120) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
    !Number.isFinite(Date.parse(item.date)) ||
    (item.value !== null &&
      (!Number.isFinite(item.value) || item.value < 0 || item.value > 1e9))
  )
    return false;
  if (!item.snapshot) return item.kind !== "Simulação";
  const { title, path, rows } = item.snapshot;
  return (
    item.kind === "Simulação" &&
    short(title, 120) &&
    short(path, 240) &&
    (/^\/(?:[\w-]+\/)*ferramentas\/(?:[\w-]+\/)+$/.test(path) ||
      /^\/(?:[\w-]+\/)*en\/[\w-]+-calculator\/$/.test(path)) &&
    Array.isArray(rows) &&
    rows.length > 0 &&
    rows.length <= 60 &&
    rows.every(
      (row) =>
        Array.isArray(row) &&
        row.length === 2 &&
        row.every((x) => short(x, 300)),
    )
  );
}
export function validate(data: Workspace): Workspace {
  if (
    !data ||
    !Array.isArray(data.profiles) ||
    data.profiles.length < 1 ||
    data.profiles.length > 20 ||
    !data.profiles.every(
      (p) =>
        p &&
        short(p.name, 40) &&
        Array.isArray(p.records) &&
        p.records.length <= 2000 &&
        p.records.every(validRecord) &&
        new Set(p.records.map((r) => r.id)).size === p.records.length,
    ) ||
    new Set(data.profiles.map((p) => p.name)).size !== data.profiles.length ||
    !data.profiles.some((p) => p.name === data.active)
  )
    throw Error("Dados de espaços inválidos.");
  return data;
}
export function readWorkspace(): Workspace {
  const raw = localStorage.getItem(workspaceKey());
  return raw ? validate(JSON.parse(raw)) : clean();
}
export function saveWorkspace(data: Workspace) {
  localStorage.setItem(workspaceKey(), JSON.stringify(validate(data)));
}
export function profile(data: Workspace) {
  return data.profiles.find((p) => p.name === data.active)!;
}
export function addRecord(item: Omit<RecordItem, "id">) {
  const data = readWorkspace();
  profile(data).records.unshift({ ...item, id: crypto.randomUUID() });
  saveWorkspace(data);
}
export function localDay() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
export function compatible(a: Snapshot, b: Snapshot) {
  return (
    a.path === b.path &&
    a.rows.length === b.rows.length &&
    a.rows.every(([name], i) => name === b.rows[i][0])
  );
}
export function download(name: string, body: string, type: string) {
  const a = document.createElement("a");
  const url = URL.createObjectURL(new Blob([body], { type }));
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
