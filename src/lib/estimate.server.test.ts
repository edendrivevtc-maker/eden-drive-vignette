import { describe, expect, it } from "vitest";
import { computePrice, isNightRate } from "./estimate.server";

// Mercredi 21/10/2026 (jour ouvré, non férié)
const at = (hhmm: string) => `2026-10-21T${hhmm}`;

describe("plage de nuit 20h–6h, heure de Paris", () => {
  it("19h59 jour", () => expect(isNightRate(at("19:59"))).toBe(false));
  it("20h00 nuit", () => expect(isNightRate(at("20:00"))).toBe(true));
  it("05h59 nuit", () => expect(isNightRate(at("05:59"))).toBe(true));
  it("06h00 jour", () => expect(isNightRate(at("06:00"))).toBe(false));
  it("07h59 jour", () => expect(isNightRate(at("07:59"))).toBe(false));
});

describe("exemples de prix pour 20 km, sans péage et avec 4 passagers", () => {
  it("19h30 → 45 €", () => expect(computePrice(20, at("19:30"), 0, 4).total).toBe(45));
  it("20h30 → 60 €", () => expect(computePrice(20, at("20:30"), 0, 4).total).toBe(60));
  it("05h30 → 60 €", () => expect(computePrice(20, at("05:30"), 0, 4).total).toBe(60));
  it("06h30 → 45 €", () => expect(computePrice(20, at("06:30"), 0, 4).total).toBe(45));
});

describe("minimum de course", () => {
  it("nuit : 5 km → 30 €", () => expect(computePrice(5, at("22:00"), 0).total).toBe(30));
  it("nuit : 05h59 2 km → 30 €", () => expect(computePrice(2, at("05:59"), 0).total).toBe(30));
  it("jour : 07h59 2 km → 20 €", () => expect(computePrice(2, at("07:59"), 0).total).toBe(20));
  it("nuit : 20 km → 60 € (calcul conservé)", () => expect(computePrice(20, at("20:00"), 0).total).toBe(60));
  it("jour : 5 km → 20 €", () => expect(computePrice(5, at("08:00"), 0).total).toBe(20));
  it("jour 18h59 : 5 km → 20 €", () => expect(computePrice(5, at("18:59"), 0).total).toBe(20));
  it("nuit + 5 passagers : 5 km → 50 €", () => expect(computePrice(5, at("23:00"), 0, 5).total).toBe(50));
});

describe("minimum de jour selon la distance", () => {
  const day = at("10:00");
  it("2 km → 20 €", () => expect(computePrice(2, day, 0).total).toBe(20));
  it("5 km → 20 €", () => expect(computePrice(5, day, 0).total).toBe(20));
  it("5,01 km → 25 €", () => expect(computePrice(5.01, day, 0).total).toBe(25));
  it("7 km → 25 €", () => expect(computePrice(7, day, 0).total).toBe(25));
  it("10 km → 25 €", () => expect(computePrice(10, day, 0).total).toBe(25));
  it("15 km → 35 € (calcul conservé)", () => expect(computePrice(15, day, 0).total).toBe(35));
  it("nuit 10 km reste 30 €", () => expect(computePrice(10, at("20:00"), 0).total).toBe(30));
});

describe("dimanche et jour férié = tarif nuit toute la journée", () => {
  // Dimanche 25/10/2026 ; vendredi 25/12/2026 (Noël, férié)
  const sunday = (hhmm: string) => `2026-10-25T${hhmm}`;
  const holiday = (hhmm: string) => `2026-12-25T${hhmm}`;
  it("dimanche 10h : tarif nuit", () => expect(isNightRate(sunday("10:00"))).toBe(true));
  it("férié 14h : tarif nuit", () => expect(isNightRate(holiday("14:00"))).toBe(true));
  it("dimanche 10h : 2 km → 30 €", () => expect(computePrice(2, sunday("10:00"), 0).total).toBe(30));
  it("dimanche 14h : 5 km → 30 €", () => expect(computePrice(5, sunday("14:00"), 0).total).toBe(30));
  it("férié 09h : 5 km → 30 €", () => expect(computePrice(5, holiday("09:00"), 0).total).toBe(30));
  it("férié 16h : 3 km → 30 €", () => expect(computePrice(3, holiday("16:00"), 0).total).toBe(30));
  it("dimanche 20 km → 60 € (3 €/km)", () => expect(computePrice(20, sunday("12:00"), 0).total).toBe(60));
  it("férié 20 km → 60 € (3 €/km)", () => expect(computePrice(20, holiday("12:00"), 0).total).toBe(60));
});

describe("longs trajets : à partir de 50 km, 2,20 €/km sans tarif de nuit", () => {
  const day = "2026-07-15T10:00";
  const night = "2026-07-15T23:00";
  const sunday = "2026-07-19T12:00";
  const holiday = "2026-07-14T03:00";
  it("49 km de jour → 107,80 € → 110 €", () => {
    const p = computePrice(49, day, 0);
    expect(p.ridePrice).toBe(107.8);
    expect(p.total).toBe(110);
  });
  it("49 km de nuit → 147 € → 150 € (tarif de nuit conservé)", () => {
    const p = computePrice(49, night, 0);
    expect(p.ridePrice).toBe(147);
    expect(p.total).toBe(150);
  });
  it("49,9 km de nuit reste au tarif de nuit", () => expect(computePrice(49.9, night, 0).total).toBe(150));
  it("50 km de nuit → 110 € → 110 €", () => {
    const p = computePrice(50, night, 0);
    expect(p.ridePrice).toBe(110);
    expect(p.total).toBe(110);
  });
  it("87 km de jour → 191,40 € → 195 €", () => {
    const p = computePrice(87, day, 0);
    expect(p.ridePrice).toBe(191.4);
    expect(p.total).toBe(195);
  });
  it("120 km de nuit → 264 € → 265 €", () => {
    const p = computePrice(120, night, 0);
    expect(p.ridePrice).toBe(264);
    expect(p.total).toBe(265);
  });
  it("même prix de jour, de nuit, le dimanche et un jour férié", () => {
    for (const km of [50, 87, 120, 250.5]) {
      const ref = computePrice(km, day, 0).total;
      for (const dt of [night, sunday, holiday]) expect(computePrice(km, dt, 0).total).toBe(ref);
    }
  });
  it("arrondi : 182 → 185, 185 → 185, 189 → 190, 190 → 190", () => {
    expect(computePrice(82.7, night, 0).total).toBe(185); // 181,94 €
    expect(computePrice(84, night, 0).total).toBe(185); // 184,80 €
    expect(computePrice(86, night, 0).total).toBe(190); // 189,20 €
    expect(computePrice(86.3, night, 0).total).toBe(190); // 189,86 €
  });
});
