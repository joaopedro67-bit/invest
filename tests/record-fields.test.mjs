import { test } from "node:test";
import assert from "node:assert/strict";
import { recordMeasures } from "../src/data/record-fields.ts";
test("ritmo, volume e custos usam unidades próprias e evitam dividir por zero", () => {
  assert.deepEqual(
    recordMeasures("Atividade aeróbica", { minutes: "30", distance: "5" }),
    ["Ritmo: 6:00 min/km"],
  );
  assert.deepEqual(
    recordMeasures("Série", { sets: "3", reps: "10", kg: "20" }),
    ["Carga total: 600 kg"],
  );
  assert.deepEqual(
    recordMeasures("Abastecimento", {
      distance: "450",
      liters: "30",
      price: "180",
    }).map((s) => s.replace(/\s/g, " ")),
    ["15 km/L", "R$ 0,40/km"],
  );
  assert.deepEqual(
    recordMeasures("Atividade aeróbica", { minutes: "30", distance: "0" }),
    [],
  );
});
