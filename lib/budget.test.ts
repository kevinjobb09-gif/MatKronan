import { test } from "node:test";
import assert from "node:assert/strict";
import { foreslagenFriHandling, veckoplan } from "./budget.ts";
import { kontrollera } from "./waitlist.ts";

test("förslag till fri handling", () => {
  assert.equal(foreslagenFriHandling(3000), 450);
  assert.equal(foreslagenFriHandling(400), 100);
  assert.equal(foreslagenFriHandling(10000), 800);
  assert.equal(foreslagenFriHandling(150), 75);
  assert.equal(foreslagenFriHandling(0), 0);
});

test("veckorna summerar alltid till matbudgeten", () => {
  for (const budget of [0, 999, 2400, 3001, 4567]) {
    for (const upplagg of ["basvaror-vecka-1", "jamnt"] as const) {
      const p = veckoplan(budget, 600, upplagg);
      assert.equal(p.veckor.reduce((a, b) => a + b, 0), p.matbudget);
      assert.equal(p.matbudget + p.friHandling, budget);
    }
  }
});

test("vecka 1 är dyrare med basvaror", () => {
  const p = veckoplan(3000, 600, "basvaror-vecka-1");
  assert.deepEqual(p.veckor, [800, 533, 533, 534]);
});

test("formuläret", () => {
  assert.equal(kontrollera({ email: "a@b.se" }).ok, false); // samtycke saknas
  const r = kontrollera({ email: " A@B.se ", samtycke: true, kedja: "Lidl", manadsbudget: "2500" });
  assert.ok(r.ok && r.rad.email === "a@b.se" && r.rad.kedja === "Lidl" && r.rad.manadsbudget === 2500);
  assert.equal(kontrollera({ email: "x", samtycke: true }).ok, false);
  assert.equal(kontrollera({ email: "a@b.se", samtycke: true, kedja: "Fejk" }).ok && true, true);
  const k = kontrollera({ email: "a@b.se", samtycke: true, kost: "Vegan" });
  assert.ok(k.ok && k.rad.kost === "Vegan");
  const f = kontrollera({ email: "a@b.se", samtycke: true, kost: "Pizza" });
  assert.ok(f.ok && f.rad.kost === null);
});
