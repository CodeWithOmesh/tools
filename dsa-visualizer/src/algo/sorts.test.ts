import { describe, expect, it } from "vitest";
import { CODE, SORTS, makeList, parseNumbers, type SortId } from "./sorts";

const IDS = Object.keys(SORTS) as SortId[];
const CASES: number[][] = [
  [5, 1, 4, 2, 8],
  [1, 2, 3, 4, 5],
  [9, 7, 5, 3, 1],
  [3, 3, 1, 2, 3, 1],
  [2, 1],
  [42, 17, 88, 5, 63, 29, 71, 12, 50, 96, 34, 8, 77, 21, 59, 3, 91, 46, 14, 66],
];

describe.each(IDS)("%s sort", (id) => {
  it.each(CASES.map((c) => [c]))("sorts %j and ends with every bar marked sorted", (input) => {
    const frames = SORTS[id](input);
    const last = frames[frames.length - 1];
    expect(last.a).toEqual([...input].sort((x, y) => x - y));
    expect(last.sorted).toEqual(input.map((_, i) => i));
  });

  it("does not change the input array", () => {
    const input = [5, 1, 4, 2, 8];
    SORTS[id](input);
    expect(input).toEqual([5, 1, 4, 2, 8]);
  });

  it("only points at code lines that exist, and highlights valid positions", () => {
    for (const input of CASES) {
      for (const f of SORTS[id](input)) {
        expect(f.line).toBeGreaterThanOrEqual(1);
        expect(f.line).toBeLessThanOrEqual(CODE[id].length);
        for (const i of [...(f.compare ?? []), ...(f.swap ?? []), ...(f.pivot !== undefined ? [f.pivot] : [])]) {
          expect(i).toBeGreaterThanOrEqual(0);
          expect(i).toBeLessThan(input.length);
        }
        expect(f.a).toHaveLength(input.length);
      }
    }
  });

  it("counts comparisons that never go down", () => {
    const frames = SORTS[id](CASES[5]);
    for (let k = 1; k < frames.length; k++) expect(frames[k].comparisons).toBeGreaterThanOrEqual(frames[k - 1].comparisons);
  });
});

describe("comparison counts match the algorithms", () => {
  it("bubble sort stops after one pass on a sorted list (n - 1 comparisons)", () => {
    const frames = SORTS.bubble([1, 2, 3, 4, 5]);
    expect(frames[frames.length - 1].comparisons).toBe(4);
  });
  it("selection sort always makes n(n-1)/2 comparisons", () => {
    const frames = SORTS.selection([1, 2, 3, 4, 5]);
    expect(frames[frames.length - 1].comparisons).toBe(10);
  });
  it("insertion sort makes n - 1 comparisons on a sorted list", () => {
    const frames = SORTS.insertion([1, 2, 3, 4, 5]);
    expect(frames[frames.length - 1].comparisons).toBe(4);
  });
  it("quick sort places the pivot of [10, 80, 30, 90, 40, 50, 70] at position 4", () => {
    const frames = SORTS.quick([10, 80, 30, 90, 40, 50, 70]);
    const placed = frames.find((f) => f.line === 20)!;
    expect(placed.a).toEqual([10, 30, 40, 50, 70, 90, 80]);
    expect(placed.sorted).toContain(4);
  });
  it("merge sort matches the book's example output", () => {
    const frames = SORTS.merge([38, 27, 43, 3, 9, 82, 10]);
    expect(frames[frames.length - 1].a).toEqual([3, 9, 10, 27, 38, 43, 82]);
  });
});

describe("parseNumbers", () => {
  it("accepts commas or spaces", () => {
    expect(parseNumbers("5, 1 4,2")).toEqual({ values: [5, 1, 4, 2] });
  });
  it("rejects too few, too many and out-of-range values", () => {
    expect(parseNumbers("5")).toHaveProperty("error");
    expect(parseNumbers(Array(21).fill("3").join(" "))).toHaveProperty("error");
    expect(parseNumbers("5, 0, 3")).toHaveProperty("error");
    expect(parseNumbers("5, 2.5")).toHaveProperty("error");
    expect(parseNumbers("5, abc")).toHaveProperty("error");
  });
});

describe("makeList", () => {
  let seed = 1;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  it("makes lists of the right size and range", () => {
    for (const preset of ["random", "nearly", "reversed", "few"] as const) {
      const list = makeList(12, preset, rand);
      expect(list).toHaveLength(12);
      expect(list.every((v) => v >= 1 && v <= 99)).toBe(true);
    }
  });
  it("makes reversed lists in descending order", () => {
    const list = makeList(10, "reversed", rand);
    expect([...list].sort((x, y) => y - x)).toEqual(list);
  });
});
