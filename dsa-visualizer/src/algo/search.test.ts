import { describe, expect, it } from "vitest";
import { SEARCH_CODE, binarySearchFrames, linearSearchFrames, makeSortedList } from "./search";

const BOOK = [3, 7, 19, 42, 56, 88, 91];
const last = <T,>(a: T[]) => a[a.length - 1];

describe("binary search", () => {
  it("matches the book: 42 at 3, 3 at 0, 91 at 6, 50 missing", () => {
    expect(last(binarySearchFrames(BOOK, 42)).found).toBe(3);
    expect(last(binarySearchFrames(BOOK, 3)).found).toBe(0);
    expect(last(binarySearchFrames(BOOK, 91)).found).toBe(6);
    expect(last(binarySearchFrames(BOOK, 50)).missing).toBe(true);
  });
  it("finds every item and never needs more than floor(log2 n) + 1 looks", () => {
    const arr = Array.from({ length: 100 }, (_, i) => i * 2 + 1);
    for (let i = 0; i < arr.length; i++) {
      const f = last(binarySearchFrames(arr, arr[i]));
      expect(f.found).toBe(i);
      expect(f.looks).toBeLessThanOrEqual(Math.floor(Math.log2(arr.length)) + 1);
    }
  });
  it("keeps the window inside the list and only points at code that exists", () => {
    for (const t of [0, 3, 50, 91, 100]) {
      for (const f of binarySearchFrames(BOOK, t)) {
        expect(f.line).toBeGreaterThanOrEqual(1);
        expect(f.line).toBeLessThanOrEqual(SEARCH_CODE.binary.length);
        if (f.mid !== undefined) expect(f.mid).toBeGreaterThanOrEqual(f.lo!), expect(f.mid).toBeLessThanOrEqual(f.hi!);
      }
    }
  });
});

describe("linear search", () => {
  it("matches the book: 19 at 2, 42 at 0, 100 missing", () => {
    const ids = [42, 7, 19, 88, 3];
    expect(last(linearSearchFrames(ids, 19)).found).toBe(2);
    expect(last(linearSearchFrames(ids, 42)).found).toBe(0);
    const miss = last(linearSearchFrames(ids, 100));
    expect(miss.missing).toBe(true);
    expect(miss.looks).toBe(5);
  });
  it("looks at items in order", () => {
    const seen = linearSearchFrames([5, 6, 7, 8], 8).filter((f) => f.i !== undefined && f.found === undefined).map((f) => f.i);
    expect(seen).toEqual([0, 1, 2, 3]);
  });
});

describe("makeSortedList", () => {
  it("makes sorted, distinct numbers in range", () => {
    const list = makeSortedList(15);
    expect(list).toHaveLength(15);
    expect(new Set(list).size).toBe(15);
    expect([...list].sort((a, b) => a - b)).toEqual(list);
    expect(list.every((v) => v >= 1 && v <= 99)).toBe(true);
  });
});
