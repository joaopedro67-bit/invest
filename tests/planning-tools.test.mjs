import assert from "node:assert/strict";
import { test } from "node:test";
import {
  convertUnits,
  parsePlanningNumber,
  projectAnimals,
  projectInflation,
  projectLoss,
} from "../src/lib/planning-tools.ts";

test("a entrada brasileira distingue milhar de casas decimais", () => {
  assert.equal(parsePlanningNumber("1.000"), 1000);
  assert.equal(parsePlanningNumber("1,000"), 1);
  assert.equal(parsePlanningNumber("1.250,50"), 1250.5);
  assert.equal(parsePlanningNumber("-0,42"), -0.42);
  assert.ok(Number.isNaN(parsePlanningNumber("1.25")));
  assert.ok(Number.isNaN(parsePlanningNumber("1,250.50")));
});

const batch = {
  count: 1,
  days: 30,
  initialWeight: 360,
  dailyOutput: 1.4,
  feed: 1,
  feedUnit: "month",
  bagKg: 50,
  feedPrice: 100,
  pricePerBag: true,
  wholeBags: false,
  salePrice: 10,
  saleUnit: "kg",
  extras: 30,
};

test("consumo mensal de 1 ou 15 kg em saco de 50 kg é proporcional", () => {
  const one = projectAnimals(batch);
  assert.equal(one.feedKg, 1);
  assert.equal(one.bags, 0.02);
  assert.equal(one.feedCost, 2);
  assert.equal(one.output, 402);
  assert.equal(one.balance, 3988);
  const fifteen = projectAnimals({ ...batch, feed: 15 });
  assert.equal(fifteen.bags, 0.3);
  assert.equal(fifteen.feedCost, 30);
  const whole = projectAnimals({
    ...batch,
    feed: 15,
    pricePerBag: false,
    feedPrice: 2,
    wholeBags: true,
  });
  assert.equal(whole.feedCost, 100);
  assert.equal(whole.fullBags, 1);
});

test("sacos no período são do lote inteiro e a venda de ovos usa a dúzia", () => {
  const eggs = projectAnimals({
    ...batch,
    days: 10,
    count: 12,
    saleUnit: "dozen",
    dailyOutput: 0.9,
    feedUnit: "bags",
    bagKg: 25,
    feed: 1.2,
  });
  assert.equal(eggs.feedKg, 30);
  assert.equal(eggs.fullBags, 2);
  assert.equal(eggs.output, 108);
  assert.equal(eggs.revenue, 90);
  assert.equal(eggs.balance, -60);
  assert.equal(eggs.perAnimal, -5);
  assert.equal(
    projectAnimals({ ...batch, feedUnit: "bags", feed: 0 }).fullBags,
    0,
  );
  assert.equal(
    projectAnimals({ ...batch, feedUnit: "day", days: 10, feed: 0.3, bagKg: 3 })
      .fullBags,
    1,
  );
});

test("conversor escala custo por peso e por quantidade de ovos separadamente", () => {
  for (const size of [25, 30, 50, 60]) {
    const mass = convertUnits(1, "saco", size, 30, size * 2);
    assert.equal(mass.base, size);
    assert.equal(mass.basePrice, 2);
    assert.equal(mass.packagePrice, size * 2);
  }
  assert.equal(convertUnits(1, "arroba", 50, 30, 30).packages, 0.3);
  const eggs = convertUnits(1, "caixa", 60, 30, 24);
  assert.equal(eggs.equivalent, 2.5);
  assert.ok(Math.abs(eggs.equivalentPrice - 9.6) < 1e-12);
});

test("perdas mantêm custo fixo e lidam com perda total e sem perda", () => {
  const loss = projectLoss(10, 25, 700, 100);
  assert.equal(loss.lost, 3);
  assert.equal(loss.remaining, 7);
  assert.equal(loss.finalUnitCost, 100);
  assert.equal(loss.before, 300);
  assert.equal(loss.after, 0);
  assert.equal(projectLoss(10, 100, 700, 100).finalUnitCost, null);
  assert.equal(projectLoss(10, 0, 700, 100).finalUnitCost, 70);
});

test("inflação mensal e anual equivalentes dão a mesma projeção e aceitam deflação", () => {
  const monthly = projectInflation(1000, 1, 12);
  const annual = projectInflation(1000, (1.01 ** 12 - 1) * 100, 1);
  assert.ok(Math.abs(monthly.needed - annual.needed) < 1e-10);
  assert.ok(Math.abs(monthly.purchasingPower - 1000 / 1.01 ** 12) < 1e-10);
  assert.ok(monthly.purchasingPowerLoss > 0);
  assert.ok(projectInflation(1000, -5, 1).purchasingPowerLoss < 0);
  assert.equal(projectInflation(1000, 0, 12).needed, 1000);
});
