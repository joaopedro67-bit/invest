import { test } from "node:test";
import assert from "node:assert/strict";
import { esTools, esCategories, calculateEs } from "../src/data/es-tools.ts";
import { esCurrencies, formatEsResult } from "../src/lib/es-number.ts";

const expected = {
  "calculadora-interes-compuesto": [2292.65, 2200, 92.65],
  "calculadora-interes-simple": [40, 1040],
  "calculadora-ahorro": [350, 4200],
  "calculadora-rentabilidad": [110, 11],
  "calculadora-inflacion": [1124.864, 888.9963586709149, 12.4864],
  "calculadora-rentabilidad-real": [
    2.857142857142857, 1080, 1028.5714285714287,
  ],
  "calculadora-prestamos": [
    564.8816666791765, 1557.160000300236, 13557.160000300236,
  ],
  "calculadora-hipotecas": [
    144000, 841.8096595773093, 961.8096595773093, 108542.897931447,
  ],
  "calculadora-financiacion-auto": [
    15000, 380.4387513637483, 3261.06007301798, 21261.06007301798,
  ],
  "calculadora-contado-o-cuotas": [1000, 50, 5.263157894736842],
  "calculadora-presupuesto-personal": [1450, 550, 250],
  "calculadora-gastos-mensuales": [1040, 12480],
  "calculadora-fondo-emergencia": [5400, 4200, 350],
  "calculadora-recorte-gastos": [300, 375, 900],
  "calculadora-costo-construccion": [36000, 3800, 41800, 522.5],
  "calculadora-pisos-metro-cuadrado": [20, 22, 62, 16],
  "calculadora-descuentos": [30, 90],
  "calculadora-porcentajes": [36, 276, 204],
  "calculadora-margen-beneficio": [10, 40, 66.66666666666667],
  "calculadora-punto-equilibrio": [8, 150, 3000],
  "calculadora-precio-venta": [26.67, 1.3335, 5.3365],
  "calculadora-costo-produccion-unitario": [450, 5],
  "calculadora-consumo-combustible": [12.5, 8, 0.12],
  "calculadora-costo-viaje": [45, 67.5, 92.5, 30.833333333333333],
  "conversor-hectareas-acres": [24.71053814671653, 100000],
  "calculadora-produccion-leche": [450, 13500, 6750, 0.35555555555555557, 1950],
  "calculadora-rentabilidad-ganadera": [190, 5700, 860, 3345],
  "calculadora-costo-alimentacion-ganado": [9000, 225, 5400, 5400, 3],
  "calculadora-rendimiento-agricola": [47040, 3920, 3.92],
  "calculadora-costos-hectarea": [325, 8875, 355],
  "calculadora-fertilizantes": [200, 2000, 80, 1440],
  "calculadora-conversion-alimenticia": [6, 720, 2.4],
  "calculadora-materia-seca": [35, 35, 57.142857142857146],
  "calculadora-rentabilidad-hectarea": [1500, 500, 7500, 0.2],
  "calculadora-perdidas-ganado": [96, 10000, 8000, 2000],
  "calculadora-semillas-hectarea": [70589, 19.76492, 197.6492],
};

test("Spanish calculators each have a unique slug, distinct editorial copy, and valid defaults", () => {
  assert.equal(esTools.length, Object.keys(expected).length);
  for (const key of ["slug", "title", "description", "formula", "example"]) {
    assert.equal(
      new Set(esTools.map((tool) => tool[key])).size,
      esTools.length,
    );
  }
  for (const calculator of esTools) {
    assert.match(calculator.slug, /^[a-z]+(?:-[a-z]+)*$/);
    assert(Object.hasOwn(esCategories, calculator.category));
    assert(Object.hasOwn(expected, calculator.slug));
    const actual = calculateEs(
      calculator.slug,
      calculator.fields.map((field) => field.value),
    );
    assert.equal(actual.length, calculator.outputs.length);
    assert.equal(actual.length, expected[calculator.slug].length);
    actual.forEach((value, index) => {
      const target = expected[calculator.slug][index];
      assert(
        Math.abs(value - target) < 0.00001,
        `${calculator.slug} [${index}]: ${value} !== ${target}`,
      );
    });
  }
});

test("Spanish calculators handle zero interest and invalid scenarios", () => {
  assert.deepEqual(
    calculateEs("calculadora-prestamos", [12000, 0, 24, 100]),
    [500, 0, 12100],
  );
  assert.deepEqual(
    calculateEs("calculadora-interes-compuesto", [1000, 100, 0, 12]),
    [2200, 2200, 0],
  );
  assert.deepEqual(calculateEs("calculadora-ahorro", [1200, 1200, 12]), [0, 0]);
  assert.deepEqual(
    calculateEs("calculadora-costo-alimentacion-ganado", [3, 1.1, 1, 1.1, 10]),
    [3.3000000000000003, 3, 30, 30, 10],
  );
  assert.throws(
    () => calculateEs("calculadora-punto-equilibrio", [2000, 10, 10]),
    RangeError,
  );
  assert.throws(
    () => calculateEs("calculadora-precio-venta", [25, 85, 15]),
    RangeError,
  );
  assert.throws(
    () => calculateEs("calculadora-hipotecas", [100, 101, 3, 1, 0]),
    RangeError,
  );
  assert.throws(
    () => calculateEs("calculadora-parcela-falsa", [1]),
    RangeError,
  );
  for (const invalid of [NaN, Infinity, 0, -1, 1.001]) {
    assert.throws(
      () => calculateEs("calculadora-prestamos", [invalid, 0, 24, 0]),
      RangeError,
    );
  }
});

test("Spanish currency formatting localizes values without converting them", () => {
  for (const code of esCurrencies) {
    assert.match(formatEsResult(1, "money", code), new RegExp(code));
    assert.match(formatEsResult(1, "money", code), /1(?:,00)?/);
  }
  assert.match(formatEsResult(4.5, "%", "USD"), /^4,5\s*%$/);
  assert.equal(formatEsResult(4.5, "kg/ha", "USD"), "4,5 kg/ha");
});
