import {
  simulateCompoundInterest,
  type CompoundInput,
} from "./compound-interest.ts";
import {
  calculateSavingsGoal,
  maxGoalAmount,
  maxGoalMonths,
} from "./savings-goal.ts";

export const simulationHistoryLimit = 20;
export const simulationRetentionDays = 30;
const retention = simulationRetentionDays * 86_400_000;
const version = 1;
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

type Period = "month" | "year";
export type CompoundHistoryInput = CompoundInput & { durationUnit: Period };
export type GoalHistoryInput = { target: number; saved: number } & (
  | { mode: "contribution"; months: number | null }
  | { mode: "duration"; monthly: number | null }
);
type Inputs = {
  "juros-compostos": CompoundHistoryInput;
  "meta-financeira": GoalHistoryInput;
};
export type HistoryTool = keyof Inputs;
export type HistoryInput<T extends HistoryTool> = Inputs[T];
type Entry<T extends HistoryTool> = {
  id: string;
  savedAt: number;
  input: Inputs[T];
};
type StorageAccess = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type ReadFailure = "unavailable" | "invalid" | "unsupported";
type Snapshot<T extends HistoryTool> =
  | { state: "ready"; entries: Entry<T>[]; expired: boolean }
  | { state: ReadFailure };
export type HistoryWrite =
  { ok: true } | { ok: false; reason: ReadFailure | "limit" | "write" };

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPeriod(value: unknown): value is Period {
  return value === "month" || value === "year";
}

export function goalHistoryMonths(value: number): number | null {
  return Number.isInteger(value) && value >= 1 && value <= maxGoalMonths
    ? value
    : null;
}

export function goalHistoryMonthly(value: number): number | null {
  return value >= 0 &&
    value <= maxGoalAmount &&
    Math.round(value * 100) / 100 === value
    ? value
    : null;
}

const validate: {
  [T in HistoryTool]: (value: unknown) => Inputs[T] | undefined;
} = {
  "juros-compostos"(value) {
    if (!record(value)) return;
    const {
      initial,
      contribution,
      ratePercent,
      ratePeriod,
      months,
      timing,
      durationUnit,
    } = value;
    if (
      typeof initial !== "number" ||
      typeof contribution !== "number" ||
      typeof ratePercent !== "number" ||
      Number(ratePercent.toFixed(6)) !== ratePercent ||
      !isPeriod(ratePeriod) ||
      typeof months !== "number" ||
      (timing !== "start" && timing !== "end") ||
      !isPeriod(durationUnit) ||
      (durationUnit === "year" && months % 12 !== 0)
    )
      return;
    const input = {
      initial,
      contribution,
      ratePercent,
      ratePeriod,
      months,
      timing,
      durationUnit,
    } as const;
    if (simulateCompoundInterest(input)) return input;
  },
  "meta-financeira"(value) {
    if (!record(value)) return;
    const { target, saved, mode, months, monthly } = value;
    if (typeof target !== "number" || typeof saved !== "number") return;
    if (
      mode === "contribution" &&
      (months === null ||
        (typeof months === "number" && goalHistoryMonths(months) !== null))
    ) {
      if (
        calculateSavingsGoal({
          target,
          saved,
          mode,
          months: months ?? Number.NaN,
        })
      ) {
        return { target, saved, mode, months };
      }
    }
    if (
      mode === "duration" &&
      (monthly === null ||
        (typeof monthly === "number" && goalHistoryMonthly(monthly) !== null))
    ) {
      if (
        calculateSavingsGoal({
          target,
          saved,
          mode,
          monthly: monthly ?? Number.NaN,
        })
      ) {
        return { target, saved, mode, monthly };
      }
    }
  },
};

export function simulationHistoryKey(base: string, tool: HistoryTool) {
  return `investprofit:simulacoes:${base}:${tool}`;
}

function readEntry<T extends HistoryTool>(
  tool: T,
  value: unknown,
): Entry<T> | undefined {
  if (!record(value)) return;
  const { id, savedAt } = value;
  if (
    typeof id !== "string" ||
    !uuid.test(id) ||
    typeof savedAt !== "number" ||
    !Number.isSafeInteger(savedAt) ||
    savedAt <= 0 ||
    savedAt > 8_640_000_000_000_000
  )
    return;
  const input = validate[tool](value.input);
  if (input) return { id, savedAt, input };
}

export function parseSimulationHistory<T extends HistoryTool>(
  tool: T,
  raw: string | null,
  now: number,
): Snapshot<T> {
  if (raw === null) return { state: "ready", entries: [], expired: false };
  if (raw.length > 20_000) return { state: "invalid" };
  try {
    const data: unknown = JSON.parse(raw);
    if (!record(data) || typeof data.version !== "number")
      return { state: "invalid" };
    if (data.version !== version) return { state: "unsupported" };
    if (
      !Array.isArray(data.entries) ||
      data.entries.length > simulationHistoryLimit
    )
      return { state: "invalid" };
    const entries: Entry<T>[] = [];
    const ids = new Set<string>();
    for (const value of data.entries as unknown[]) {
      const entry = readEntry(tool, value);
      if (!entry || ids.has(entry.id)) return { state: "invalid" };
      ids.add(entry.id);
      if (entry.savedAt + retention > now) entries.push(entry);
    }
    return { state: "ready", entries, expired: entries.length < ids.size };
  } catch {
    return { state: "invalid" };
  }
}

export function createSimulationHistory<T extends HistoryTool>(
  access: () => StorageAccess,
  base: string,
  tool: T,
  now: () => number = Date.now,
) {
  const key = simulationHistoryKey(base, tool);
  function read() {
    try {
      return parseSimulationHistory(tool, access().getItem(key), now());
    } catch {
      return { state: "unavailable" } as const;
    }
  }

  function clear(): HistoryWrite {
    try {
      access().removeItem(key);
      return { ok: true };
    } catch {
      return { ok: false, reason: "write" };
    }
  }

  function write(entries: Entry<T>[]): HistoryWrite {
    if (!entries.length) return clear();
    try {
      access().setItem(key, JSON.stringify({ version, entries }));
      return { ok: true };
    } catch {
      return { ok: false, reason: "write" };
    }
  }

  function save(id: string, input: Inputs[T]): HistoryWrite {
    const entry = readEntry(tool, { id, input, savedAt: now() });
    if (!entry) return { ok: false, reason: "invalid" };
    const current = read();
    if (current.state !== "ready") return { ok: false, reason: current.state };
    if (current.entries.some((item) => item.id === id)) return { ok: true };
    if (current.entries.length >= simulationHistoryLimit)
      return { ok: false, reason: "limit" };
    return write([entry, ...current.entries]);
  }

  function remove(id: string): HistoryWrite {
    const current = read();
    if (current.state !== "ready") return { ok: false, reason: current.state };
    const entries = current.entries.filter((entry) => entry.id !== id);
    if (!current.expired && entries.length === current.entries.length)
      return { ok: true };
    return write(entries);
  }

  function prune(): HistoryWrite {
    const current = read();
    return current.state === "ready" && current.expired
      ? write(current.entries)
      : { ok: true };
  }

  return { key, read, save, remove, clear, prune };
}
