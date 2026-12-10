import { test } from "node:test";
import assert from "node:assert/strict";
import { kontrollera } from "./waitlist.ts";

test("nya testets val sparas, okända värden och allergier ignoreras", () => {
  const r = kontrollera({
    email: "A@Exempel.se",
    samtycke: true,
    ata: "vegan",
    viktigast: ["proteinmaxxare", "hack", "proteinmaxxare"],
    stil: ["trendigt"],
    antal_ratter: 4,
    allergier: ["gluten"],
  });
  assert.ok(r.ok);
  if (!r.ok) return;
  assert.equal(r.rad.email, "a@exempel.se");
  assert.equal(r.rad.ata, "vegan");
  assert.deepEqual(r.rad.viktigast, ["proteinmaxxare"]);
  assert.deepEqual(r.rad.stil, ["trendigt"]);
  assert.equal(r.rad.antal_ratter, 4);
  assert.equal("allergier" in r.rad, false);
});

test("utan nya val skickas inga nya fält", () => {
  const r = kontrollera({ email: "b@exempel.se", samtycke: true, antal_ratter: 12 });
  assert.ok(r.ok);
  if (r.ok) assert.deepEqual(Object.keys(r.rad).sort(), ["email", "kedja", "kost", "manadsbudget", "profil"]);
});

test("nyhetsbrev bara med eget ja", () => {
  const ja = kontrollera({ email: "c@exempel.se", samtycke: true, nyhetsbrev: true });
  const nej = kontrollera({ email: "d@exempel.se", samtycke: true, nyhetsbrev: "on" });
  assert.ok(ja.ok && typeof ja.rad.nyhetsbrev_at === "string");
  assert.ok(nej.ok && !("nyhetsbrev_at" in nej.rad));
});
