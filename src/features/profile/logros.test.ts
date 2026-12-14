import { describe, expect, it } from "vitest";
import { logrosDestacados } from "./logros";

const logro = (code: string, family: string, extra = {}) => ({
  code,
  family,
  target: 7,
  unlocked: true,
  earnedOn: null,
  ...extra,
});

describe("logrosDestacados", () => {
  it("respeta el orden destacado y arma el título y la fecha", () => {
    const resultado = logrosDestacados({
      featuredCodes: ["b", "a"],
      items: [logro("a", "streak"), logro("b", "first_use", { earnedOn: "2026-11-04" })],
    });

    expect(resultado.map((l) => l.titulo)).toEqual(["Primer aroma", "Racha · 7 días"]);
    expect(resultado[0].obtenido).toBe("Obtenido 4 de noviembre de 2026");
  });

  it("omite los bloqueados y las familias sin ilustración", () => {
    const resultado = logrosDestacados({
      featuredCodes: ["a", "b"],
      items: [logro("a", "streak", { unlocked: false }), logro("b", "nueva")],
    });

    expect(resultado).toEqual([]);
  });
});
