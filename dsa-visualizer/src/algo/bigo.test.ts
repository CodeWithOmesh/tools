import { describe, expect, it } from "vitest";
import { GROWTHS, formatSteps } from "./bigo";

const at = (id: string, n: number) => GROWTHS.find((g) => g.id === id)!.steps(n);

describe("growth functions", () => {
  it("match the textbook values", () => {
    expect(at("1", 1000)).toBe(1);
    expect(at("logn", 1024)).toBe(10);
    expect(at("n", 1000)).toBe(1000);
    expect(at("nlogn", 1024)).toBe(10240);
    expect(at("n2", 1000)).toBe(1_000_000);
  });
  it("are listed from slowest-growing to fastest-growing", () => {
    for (const n of [16, 100, 1000]) {
      const values = GROWTHS.map((g) => g.steps(n));
      expect([...values].sort((a, b) => a - b)).toEqual(values);
    }
  });
  it("formats step counts", () => {
    expect(formatSteps(1234567.4)).toBe("1,234,567");
    expect(formatSteps(3.6)).toBe("4");
  });
});
