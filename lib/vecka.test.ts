import { test } from "node:test";
import assert from "node:assert/strict";
import { ALLA_RECEPT } from "./recept/index.ts";
import { kontrollera } from "./recept/kontroll.ts";
import { arProteinmaxxare, receptAllergener, receptKost } from "./naring.ts";
import { STANDARDVAL, bytesForslag, gorVecka, sokUndvik, type Val } from "./vecka.ts";
import { VAROR } from "./varor.ts";

const val = (v: Partial<Val>): Val => ({ ...STANDARDVAL, ...v });

test("alla recept klarar kontrollen", () => {
  const fel = ALLA_RECEPT.flatMap((r) => kontrollera(r).map((f) => `${r.id}: ${f}`));
  assert.deepEqual(fel, []);
  const ids = ALLA_RECEPT.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length, "dubbla id");
});

test("samma val och frö ger samma vecka", () => {
  const a = gorVecka(ALLA_RECEPT, val({ frO: 5 }), true);
  const b = gorVecka(ALLA_RECEPT, val({ frO: 5 }), true);
  assert.deepEqual(a.rader.map((r) => r.recept.id), b.rader.map((r) => r.recept.id));
});

test("antal rätter följs och portionerna räcker högst 4 måltider", () => {
  const v = gorVecka(ALLA_RECEPT, val({ antalRatter: 4 }), true);
  assert.equal(v.rader.length, Math.min(4, v.antalMojliga));
  for (const r of v.rader) assert.ok(r.portioner >= 1 && r.portioner <= 4 && r.portioner <= r.recept.matlador);
  const maltider = v.rader.reduce((s, r) => s + r.portioner, 0);
  assert.equal(maltider + v.fria, 14);
  assert.ok(v.fria <= 2);
});

test("vegan och vegetariskt ger bara rätt kost", () => {
  for (let f = 1; f <= 5; f++) {
    const v = gorVecka(ALLA_RECEPT, val({ ata: "vegan", frO: f }), true);
    for (const r of v.rader) assert.equal(receptKost(r.recept), "vegan");
    const w = gorVecka(ALLA_RECEPT, val({ ata: "pescetarian", frO: f }), true);
    for (const r of w.rader) assert.notEqual(receptKost(r.recept), "kott");
  }
});

test("allergier tas bort och proteinmaxxare är hårt krav", () => {
  for (let f = 1; f <= 5; f++) {
    const v = gorVecka(ALLA_RECEPT, val({ allergier: ["gluten", "mjolk"], viktigast: ["proteinmaxxare"], frO: f }), true);
    for (const r of v.rader) {
      assert.ok(!receptAllergener(r.recept).some((a) => a === "gluten" || a === "mjolk"), r.recept.id);
      assert.ok(arProteinmaxxare(r.recept), r.recept.id);
    }
  }
});

test("låsta recept står kvar", () => {
  const forst = gorVecka(ALLA_RECEPT, val({ frO: 3 }), true);
  const las = forst.rader[0].recept.id;
  const sen = gorVecka(ALLA_RECEPT, val({ frO: 99, behall: [las] }), true);
  assert.ok(sen.rader.some((r) => r.recept.id === las));
});

test("utan airfryer används inga airfryer-recept utan alternativ", () => {
  const v = gorVecka(ALLA_RECEPT, val({ utrustning: ["spis"], antalRatter: 7 }), true);
  for (const r of v.rader) {
    for (const u of r.recept.utrustning) {
      if (u === "spis") continue;
      assert.ok((r.recept.alternativ ?? []).some((a) => a.saknas === u), `${r.recept.id} kräver ${u}`);
    }
  }
});

test("frukost och lunch samma dag går, och dagar utan lunch får ingen lunch", () => {
  const dagar = [
    { frukost: true, lunch: true },
    { frukost: true, lunch: false },
    { frukost: false, lunch: true },
    { frukost: false, lunch: true },
    { frukost: false, lunch: false },
    { frukost: false, lunch: true },
    { frukost: false, lunch: true },
  ];
  const v = gorVecka(ALLA_RECEPT, val({ dagar }), true);
  assert.equal(v.schema[0].frukost?.typ, "frukost");
  assert.notEqual(v.schema[0].lunch.typ, "ingen");
  assert.equal(v.schema[1].frukost?.typ, "frukost");
  assert.equal(v.schema[1].lunch.typ, "ingen");
  assert.equal(v.schema[2].frukost, null);
  assert.equal(v.schema[4].lunch.typ, "ingen");
});

test("brunch ger 1 ½ portion per gång", () => {
  const dagar = Array.from({ length: 7 }, () => ({ frukost: true, lunch: false }));
  const v = gorVecka(ALLA_RECEPT, val({ dagar, frukostStorlek: "brunch" }), true);
  assert.ok(v.frukostar.length > 0);
  for (const f of v.frukostar) assert.equal(f.perGang, 1.5);
});

test("samma rätt högst en gång per dag", () => {
  for (let f = 1; f <= 8; f++) {
    for (const antalRatter of [1, 2, 3, 4]) {
      const v = gorVecka(ALLA_RECEPT, val({ frO: f, antalRatter, enGangPerDag: true }), true);
      for (const d of v.schema) {
        if (d.lunch.typ === "ratt" && d.middag.typ === "ratt") assert.notEqual(d.lunch.id, d.middag.id);
      }
      // Portionerna stämmer med schemat.
      for (const r of v.rader) {
        const ggr = v.schema.flatMap((d) => [d.lunch, d.middag]).filter((c) => c.typ === "ratt" && c.id === r.recept.id).length;
        assert.equal(ggr, r.portioner);
      }
    }
  }
});

test("egen ordning följs", () => {
  const forst = gorVecka(ALLA_RECEPT, val({ frO: 4 }), true);
  const ids = forst.rader.map((r) => r.recept.id);
  const omvand = [...ids].reverse();
  const sen = gorVecka(ALLA_RECEPT, val({ frO: 4, ordning: omvand }), true);
  assert.deepEqual(sen.rader.map((r) => r.recept.id), omvand);
  const c = sen.schema[0].lunch;
  assert.ok(c.typ === "ratt" && c.id === omvand[0]);
});

test("Annat: det man skriver blir varor att ta bort", () => {
  assert.ok(sokUndvik("fläsk", VAROR).some((g) => g.ids.includes("bacon")));
  assert.ok(sokUndvik("champ", VAROR).some((g) => g.ids.includes("champinjoner")));
  assert.deepEqual(sokUndvik("x", VAROR), []);
});

test("inköpslistan har minst en förpackning per vara", () => {
  const v = gorVecka(ALLA_RECEPT, val({}), true);
  assert.ok(v.inkop.varor.length > 0);
  for (const r of [...v.inkop.varor, ...v.inkop.basvaror]) assert.ok(r.forpackningar >= 1);
});

test("i produktion visas bara godkända recept", () => {
  const v = gorVecka(ALLA_RECEPT, val({}), false);
  for (const r of v.rader) assert.notEqual(r.recept.status, "utkast");
});

test("byten respekterar vegan", () => {
  for (const b of bytesForslag("notfars", { ata: "vegan", allergier: [], undvik: [] })) assert.equal(b.kost, "vegan");
});

import { mangdText, talText } from "./vecka.ts";
test("mängder skrivs snyggt", () => {
  assert.equal(talText(1.5), "1 ½");
  assert.equal(talText(0.25), "¼");
  assert.equal(mangdText(150, "g", 3), "450 g");
  assert.equal(mangdText(1, "msk", 2), "2 msk");
  assert.equal(mangdText(0.5, "st", 1), "½ st");
  assert.equal(mangdText(400, "ml", 3), "1 ¼ l");
});

import { inkopslista } from "./vecka.ts";
test("vitlöksklyftor blir hela vitlökar i inköpslistan", () => {
  const r = ALLA_RECEPT.find((x) => x.maltid === "huvud" && x.ingredienser.some((i) => i.vara === "vitlok"))!;
  const k = gorVecka([r], val({ antalRatter: 1, utrustning: ["spis", "ugn", "mikro", "vattenkokare", "airfryer", "mixer"] }), true).rader[0];
  const rad = inkopslista([{ ...k, portioner: 4 }]).varor.find((x) => x.vara.id === "vitlok");
  assert.ok(rad && rad.forpackningar <= 2);
});

test("Annat räknas som allt möjligt (kött är tillåtet)", () => {
  const v = gorVecka(ALLA_RECEPT, val({ ata: "annat", antalRatter: 7, undvik: ["bacon", "blandfars"] }), true);
  assert.ok(v.antalMojliga > 40);
  for (const r of v.rader) assert.ok(!r.recept.ingredienser.some((i) => i.vara === "bacon" || i.vara === "blandfars"));
});
