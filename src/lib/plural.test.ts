import { describe, expect, it } from "vitest";
import { plural } from "./plural";

describe("plural", () => {
  it("usa el singular solo cuando la cantidad es 1", () => {
    expect(plural(1, "seguidor", "seguidores")).toBe("1 seguidor");
    expect(plural(0, "seguidor", "seguidores")).toBe("0 seguidores");
    expect(plural(2, "perfume", "perfumes")).toBe("2 perfumes");
  });
});
