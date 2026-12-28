import { describe, expect, it } from "vitest";

import { CARDAPIO_SEMANAL, diaEspecialAt } from "@/lib/cardapio";

describe("cardápio semanal de Brasília", () => {
  it("seleciona os cinco dias úteis na ordem correta", () => {
    CARDAPIO_SEMANAL.forEach((item, index) => {
      const day = new Date(Date.UTC(2026, 11, 28 + index, 15));
      expect(diaEspecialAt(day)).toEqual(item);
    });
  });

  it("usa o dia em Brasília mesmo após a meia-noite UTC", () => {
    expect(diaEspecialAt(new Date("2026-12-29T01:00:00Z"))?.weekday).toBe("Mon");
    expect(diaEspecialAt(new Date("2026-12-29T03:00:00Z"))?.weekday).toBe("Tue");
  });

  it("não anuncia prato especial no sábado ou no domingo sem informação", () => {
    expect(diaEspecialAt(new Date("2027-01-02T15:00:00Z"))).toBeUndefined();
    expect(diaEspecialAt(new Date("2027-01-03T15:00:00Z"))).toBeUndefined();
  });
});
