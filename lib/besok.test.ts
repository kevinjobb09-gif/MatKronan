import { test } from "node:test";
import assert from "node:assert/strict";
import { arBot, kontrolleraBesok, rensaHanvisning, rensaSida, rensaTagg } from "./besok.ts";

const MOBIL = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148";
const DATOR = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0";

test("taggar rensas", () => {
  assert.equal(rensaTagg("TikTok"), "tiktok");
  assert.equal(rensaTagg(" b-vegan "), "b-vegan");
  assert.equal(rensaTagg("<script>"), "script");
  assert.equal(rensaTagg("x".repeat(80))?.length, 40);
  assert.equal(rensaTagg(""), null);
  assert.equal(rensaTagg(123), null);
});

test("hänvisning blir bara domännamn, egen sajt räknas inte", () => {
  assert.equal(rensaHanvisning("https://l.instagram.com/?u=abc&e=123"), "l.instagram.com");
  assert.equal(rensaHanvisning("https://www.google.com/search?q=matbudget"), "google.com");
  assert.equal(rensaHanvisning("https://matkronan.se/integritet"), null);
  assert.equal(rensaHanvisning("https://www.matkronan.se/"), null);
  assert.equal(rensaHanvisning("inte en adress"), null);
  assert.equal(rensaHanvisning(""), null);
});

test("botar räknas inte", () => {
  assert.equal(arBot("Googlebot/2.1"), true);
  assert.equal(arBot("facebookexternalhit/1.1"), true);
  assert.equal(arBot(null), true);
  assert.equal(arBot(MOBIL), false);
});

test("besök kontrolleras", () => {
  assert.deepEqual(kontrolleraBesok({ h: "visning", k: "TikTok", m: "bio", r: "" }, MOBIL), {
    handelse: "visning",
    kalla: "tiktok",
    medium: "bio",
    kampanj: null,
    hanvisning: null,
    enhet: "mobil",
    sida: null,
  });
  assert.equal(kontrolleraBesok({ h: "anmalan_test" }, DATOR)?.enhet, "dator");
  assert.equal(kontrolleraBesok({ h: "hack" }, DATOR), null);
  assert.equal(kontrolleraBesok(null, DATOR), null);
});

test("allergi sparas bara som dag + allergen", () => {
  assert.deepEqual(kontrolleraBesok({ h: "allergi", v: "gluten", k: "tiktok", r: "https://tiktok.com" }, MOBIL), {
    handelse: "allergi",
    varde: "gluten",
    kalla: null,
    medium: null,
    kampanj: null,
    hanvisning: null,
    enhet: null,
    sida: null,
    timme: null,
  });
  assert.equal(kontrolleraBesok({ h: "allergi", v: "nagot-annat" }, MOBIL), null);
  assert.equal(kontrolleraBesok({ h: "allergi" }, MOBIL), null);
});

test("landningssidan: bara sökvägen och bara för visning", () => {
  assert.equal(rensaSida("/recept/pasta-tonfisk?utm_source=x#topp"), "/recept/pasta-tonfisk");
  assert.equal(rensaSida("/Recept//Kyckling"), "/recept/kyckling");
  assert.equal(rensaSida("https://ond.example/"), null);
  assert.equal(rensaSida("/" + "a".repeat(200))?.length, 100);
  assert.equal(kontrolleraBesok({ h: "visning", s: "/recept/x" }, MOBIL)?.sida, "/recept/x");
  assert.equal(kontrolleraBesok({ h: "anmalan_test", s: "/recept/x" }, MOBIL)?.sida, null);
  assert.equal(kontrolleraBesok({ h: "allergi", v: "gluten", s: "/recept/x" }, MOBIL)?.sida, null);
});
