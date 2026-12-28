import { describe, expect, it } from "vitest";
import { movimentaEstoquePadrao } from "../estoqueAutomatico";

describe("movimentaEstoquePadrao", () => {
  it("liga só para notas emitidas a partir de 01/01/2027", () => {
    expect(movimentaEstoquePadrao("2026-12-31")).toBe(false);
    expect(movimentaEstoquePadrao("2027-01-01")).toBe(true);
    expect(movimentaEstoquePadrao("2027-01-05T10:00:00-03:00")).toBe(true);
    expect(movimentaEstoquePadrao("")).toBe(false);
    expect(movimentaEstoquePadrao(null)).toBe(false);
  });
});
