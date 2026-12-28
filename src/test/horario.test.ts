import { describe, expect, it } from "vitest";

import { isOpenAt } from "@/lib/horario";

// Brasília is UTC-3 all year.
const brt = (iso: string) => new Date(`${iso}-03:00`);

describe("horário de funcionamento (segunda a sábado, 11:15–14:30)", () => {
  it("abre às 11:15 e não antes", () => {
    expect(isOpenAt(brt("2026-12-28T11:14:00"))).toBe(false);
    expect(isOpenAt(brt("2026-12-28T11:15:00"))).toBe(true);
  });
  it("fecha às 14:30", () => {
    expect(isOpenAt(brt("2026-12-28T14:29:00"))).toBe(true);
    expect(isOpenAt(brt("2026-12-28T14:30:00"))).toBe(false);
  });
  it("abre no sábado e fecha no domingo", () => {
    expect(isOpenAt(brt("2027-01-02T12:00:00"))).toBe(true);
    expect(isOpenAt(brt("2027-01-03T12:00:00"))).toBe(false);
  });
});
