import { test } from "node:test";
import assert from "node:assert/strict";
import { ALLA_RECEPT } from "./recept/index.ts";
import { veckansTips, veckoNyckel } from "./veckanstips.ts";

test("veckonummer", () => {
  assert.equal(veckoNyckel(new Date(2026, 11, 10)), 202650);
  assert.equal(veckoNyckel(new Date(2027, 0, 1)), 202653);
});

test("veckans tips: 5 olika, samma hela veckan, byts nästa vecka", () => {
  const man = veckansTips(ALLA_RECEPT, new Date(2026, 11, 7));
  const son = veckansTips(ALLA_RECEPT, new Date(2026, 11, 13));
  const nasta = veckansTips(ALLA_RECEPT, new Date(2026, 11, 14));
  assert.equal(man.length, 5);
  assert.equal(new Set(man.map((r) => r.id)).size, 5);
  assert.deepEqual(man.map((r) => r.id), son.map((r) => r.id));
  assert.notDeepEqual(man.map((r) => r.id), nasta.map((r) => r.id));
});
