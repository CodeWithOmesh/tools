/**
 * Sorting algorithms recorded as a list of frames for the visualizer.
 * Each frame is a snapshot: the array, which bars to highlight, which code line is running
 * and a plain-English note. The code shown next to the bars is the same code as in the
 * book "Data Structures & Algorithms, Visually"; `line` numbers refer to it.
 */

export interface SortFrame {
  /** The array at this moment. */
  a: number[];
  /** 1-based line in the algorithm's code that is running. */
  line: number;
  note: string;
  /** Indices being compared. */
  compare?: number[];
  /** Indices being swapped or written. */
  swap?: number[];
  /** Indices already in their final place. */
  sorted: number[];
  /** Index of the pivot (quick sort) or current minimum (selection sort). */
  pivot?: number;
  /** Part of the array being worked on: [from, to] inclusive. */
  range?: [number, number];
  /** Value lifted out of the array (insertion sort) and the gap it will drop into. */
  held?: { value: number; gap: number };
  comparisons: number;
  writes: number;
}

export type SortId = "bubble" | "selection" | "insertion" | "merge" | "quick";

class Recorder {
  frames: SortFrame[] = [];
  comparisons = 0;
  writes = 0;
  sorted = new Set<number>();
  constructor(public a: number[]) {}
  push(line: number, note: string, extra: Partial<SortFrame> = {}) {
    this.frames.push({
      a: [...this.a],
      line,
      note,
      sorted: [...this.sorted].sort((x, y) => x - y),
      comparisons: this.comparisons,
      writes: this.writes,
      ...extra,
    });
  }
  swap(i: number, j: number) {
    [this.a[i], this.a[j]] = [this.a[j], this.a[i]];
    this.writes += 2;
  }
  markAll() {
    this.a.forEach((_, i) => this.sorted.add(i));
  }
}

export const CODE: Record<SortId, string[]> = {
  bubble: [
    "function bubbleSort(a) {",
    "  for (let end = a.length - 1; end > 0; end--) {",
    "    let swapped = false;",
    "    for (let i = 0; i < end; i++) {",
    "      if (a[i] > a[i + 1]) {",
    "        [a[i], a[i + 1]] = [a[i + 1], a[i]];   // biggest bubbles to the end",
    "        swapped = true;",
    "      }",
    "    }",
    "    if (!swapped) break;                       // no swaps: already sorted",
    "  }",
    "  return a;",
    "}",
  ],
  selection: [
    "function selectionSort(a) {",
    "  for (let i = 0; i < a.length - 1; i++) {",
    "    let min = i;",
    "    for (let j = i + 1; j < a.length; j++) {   // find the smallest of the rest",
    "      if (a[j] < a[min]) min = j;",
    "    }",
    "    if (min !== i) [a[i], a[min]] = [a[min], a[i]];  // put it in place",
    "  }",
    "  return a;",
    "}",
  ],
  insertion: [
    "function insertionSort(a) {",
    "  for (let i = 1; i < a.length; i++) {",
    "    const x = a[i];",
    "    let j = i - 1;",
    "    while (j >= 0 && a[j] > x) {   // shift bigger items one to the right",
    "      a[j + 1] = a[j];",
    "      j--;",
    "    }",
    "    a[j + 1] = x;                  // drop x into the gap",
    "  }",
    "  return a;",
    "}",
  ],
  merge: [
    "function mergeSort(arr) {",
    "  if (arr.length <= 1) return arr;               // one item is sorted",
    "  const mid = Math.floor(arr.length / 2);",
    "  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));",
    "}",
    "",
    "function merge(a, b) {                           // two sorted lists -> one",
    "  const out = [];",
    "  let i = 0, j = 0;",
    "  while (i < a.length && j < b.length) {",
    "    out.push(a[i] <= b[j] ? a[i++] : b[j++]);    // <= keeps it stable",
    "  }",
    "  while (i < a.length) out.push(a[i++]);",
    "  while (j < b.length) out.push(b[j++]);",
    "  return out;",
    "}",
  ],
  quick: [
    "function quickSort(a, lo = 0, hi = a.length - 1) {",
    "  if (lo >= hi) return a;",
    "  const p = partition(a, lo, hi);",
    "  quickSort(a, lo, p - 1);",
    "  quickSort(a, p + 1, hi);",
    "  return a;",
    "}",
    "",
    "// Lomuto partition: the last item is the pivot.",
    "// Smaller items move to its left, bigger to its right.",
    "function partition(a, lo, hi) {",
    "  const pivot = a[hi];",
    "  let i = lo;",
    "  for (let j = lo; j < hi; j++) {",
    "    if (a[j] < pivot) {",
    "      [a[i], a[j]] = [a[j], a[i]];",
    "      i++;",
    "    }",
    "  }",
    "  [a[i], a[hi]] = [a[hi], a[i]];",
    "  return i;                          // the pivot's final position",
    "}",
  ],
};

function bubble(input: number[]): SortFrame[] {
  const r = new Recorder([...input]);
  const a = r.a;
  r.push(1, "Start: walk through the list swapping neighbours that are in the wrong order.");
  for (let end = a.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      r.comparisons++;
      r.push(5, `Compare ${a[i]} and ${a[i + 1]}.`, { compare: [i, i + 1], range: [0, end] });
      if (a[i] > a[i + 1]) {
        r.swap(i, i + 1);
        swapped = true;
        r.push(6, `${a[i + 1]} is bigger, so swap them.`, { swap: [i, i + 1], range: [0, end] });
      }
    }
    r.sorted.add(end);
    if (!swapped) {
      r.markAll();
      r.push(10, "A whole pass with no swaps: the list is already sorted, so stop early.");
      break;
    }
    r.push(2, `End of the pass: ${a[end]} has bubbled to its final place.`);
  }
  r.markAll();
  r.push(12, "Done! The list is sorted.");
  return r.frames;
}

function selection(input: number[]): SortFrame[] {
  const r = new Recorder([...input]);
  const a = r.a;
  r.push(1, "Start: find the smallest item and put it in front, then repeat for the rest.");
  for (let i = 0; i < a.length - 1; i++) {
    let min = i;
    r.push(3, `Assume ${a[i]} (position ${i}) is the smallest of the rest.`, { pivot: min, range: [i, a.length - 1] });
    for (let j = i + 1; j < a.length; j++) {
      r.comparisons++;
      const smaller = a[j] < a[min];
      r.push(5, `Compare ${a[j]} with the smallest so far, ${a[min]}.`, { compare: [j, min], pivot: min, range: [i, a.length - 1] });
      if (smaller) {
        min = j;
        r.push(5, `${a[j]} is smaller: it is the new smallest.`, { pivot: min, range: [i, a.length - 1] });
      }
    }
    if (min !== i) {
      r.swap(i, min);
      r.sorted.add(i);
      r.push(7, `Swap the smallest, ${a[i]}, into position ${i}.`, { swap: [i, min] });
    } else {
      r.sorted.add(i);
      r.push(7, `${a[i]} is already in the right place.`);
    }
  }
  r.markAll();
  r.push(9, "Done! The list is sorted.");
  return r.frames;
}

function insertion(input: number[]): SortFrame[] {
  const r = new Recorder([...input]);
  const a = r.a;
  r.sorted.add(0);
  r.push(1, "Start: the first item on its own is a sorted hand. Insert each next item into it.");
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    let j = i - 1;
    r.push(3, `Pick up ${x}.`, { held: { value: x, gap: i }, range: [0, i] });
    while (j >= 0) {
      r.comparisons++;
      r.push(5, `Is ${a[j]} bigger than ${x}?`, { compare: [j], held: { value: x, gap: j + 1 }, range: [0, i] });
      if (!(a[j] > x)) break;
      a[j + 1] = a[j];
      r.writes++;
      r.push(6, `Yes: shift ${a[j]} one place to the right.`, { swap: [j + 1], held: { value: x, gap: j }, range: [0, i] });
      j--;
    }
    a[j + 1] = x;
    r.writes++;
    for (let k = 0; k <= i; k++) r.sorted.add(k);
    r.push(9, `Drop ${x} into the gap at position ${j + 1}.`, { swap: [j + 1], range: [0, i] });
  }
  r.markAll();
  r.push(11, "Done! The list is sorted.");
  return r.frames;
}

function merge(input: number[]): SortFrame[] {
  const r = new Recorder([...input]);
  const a = r.a;
  r.push(1, "Start: split the list in half, sort each half, then merge the two sorted halves.");
  const sort = (lo: number, hi: number) => {
    // hi is exclusive here; frames show inclusive ranges
    if (hi - lo <= 1) {
      return;
    }
    const mid = lo + Math.floor((hi - lo) / 2);
    r.push(3, `Split positions ${lo}–${hi - 1} into ${lo}–${mid - 1} and ${mid}–${hi - 1}.`, { range: [lo, hi - 1] });
    sort(lo, mid);
    sort(mid, hi);
    const left = a.slice(lo, mid);
    const right = a.slice(mid, hi);
    let i = 0;
    let j = 0;
    let k = lo;
    while (i < left.length && j < right.length) {
      r.comparisons++;
      r.push(11, `Merge: compare ${left[i]} (front of the left half) with ${right[j]} (front of the right half).`, { compare: [k], range: [lo, hi - 1] });
      a[k] = left[i] <= right[j] ? left[i++] : right[j++];
      r.writes++;
      r.push(11, `Take the smaller one, ${a[k]}.`, { swap: [k], range: [lo, hi - 1] });
      k++;
    }
    while (i < left.length) {
      a[k] = left[i++];
      r.writes++;
      r.push(13, `Copy the rest of the left half: ${a[k]}.`, { swap: [k], range: [lo, hi - 1] });
      k++;
    }
    while (j < right.length) {
      a[k] = right[j++];
      r.writes++;
      r.push(14, `Copy the rest of the right half: ${a[k]}.`, { swap: [k], range: [lo, hi - 1] });
      k++;
    }
    if (lo === 0 && hi === a.length) r.markAll();
    r.push(15, `Positions ${lo}–${hi - 1} are now sorted.`, { range: [lo, hi - 1] });
  };
  sort(0, a.length);
  r.markAll();
  r.push(4, "Done! The list is sorted.");
  return r.frames;
}

function quick(input: number[]): SortFrame[] {
  const r = new Recorder([...input]);
  const a = r.a;
  r.push(1, "Start: pick a pivot, move smaller items to its left and bigger to its right, then sort each side.");
  const sort = (lo: number, hi: number) => {
    if (lo >= hi) {
      if (lo === hi) {
        r.sorted.add(lo);
        r.push(2, `One item (${a[lo]}) on its own is already in place.`, { range: [lo, hi] });
      }
      return;
    }
    const pivot = a[hi];
    let i = lo;
    r.push(12, `Pivot: the last item, ${pivot}.`, { pivot: hi, range: [lo, hi] });
    for (let j = lo; j < hi; j++) {
      r.comparisons++;
      r.push(15, `Is ${a[j]} smaller than the pivot ${pivot}?`, { compare: [j], pivot: hi, range: [lo, hi] });
      if (a[j] < pivot) {
        if (i !== j) {
          r.swap(i, j);
          r.push(16, `Yes: swap it to the left side (position ${i}).`, { swap: [i, j], pivot: hi, range: [lo, hi] });
        } else {
          r.push(16, "Yes: it is already on the left side.", { pivot: hi, range: [lo, hi] });
        }
        i++;
      }
    }
    if (i !== hi) r.swap(i, hi);
    r.sorted.add(i);
    r.push(20, `Put the pivot ${pivot} between the two sides: position ${i} is final.`, { swap: i !== hi ? [i, hi] : [i], range: [lo, hi] });
    sort(lo, i - 1);
    sort(i + 1, hi);
  };
  sort(0, a.length - 1);
  r.markAll();
  r.push(6, "Done! The list is sorted.");
  return r.frames;
}

export const SORTS: Record<SortId, (input: number[]) => SortFrame[]> = { bubble, selection, insertion, merge, quick };

/** Parses "5, 1, 4" or "5 1 4" into numbers. Returns an error message for bad input. */
export function parseNumbers(text: string, min = 2, max = 20): { values: number[] } | { error: string } {
  const parts = text.split(/[\s,]+/).filter(Boolean);
  if (parts.length < min) return { error: `Enter at least ${min} numbers.` };
  if (parts.length > max) return { error: `Use at most ${max} numbers so the bars stay readable.` };
  const values = parts.map(Number);
  if (values.some((v) => !Number.isInteger(v) || v < 1 || v > 99)) return { error: "Use whole numbers from 1 to 99." };
  return { values };
}

export type Preset = "random" | "nearly" | "reversed" | "few";

/** Makes a list of n numbers (1–99) in the chosen shape. `rand` is injectable for tests. */
export function makeList(n: number, preset: Preset, rand: () => number = Math.random): number[] {
  const pick = () => 5 + Math.floor(rand() * 95);
  if (preset === "few") {
    const choices = [15, 40, 65, 90];
    return Array.from({ length: n }, () => choices[Math.floor(rand() * choices.length)]);
  }
  const base = Array.from({ length: n }, pick);
  if (preset === "random") return base;
  base.sort((x, y) => x - y);
  if (preset === "reversed") return base.reverse();
  // nearly sorted: swap a couple of neighbours
  for (let s = 0; s < Math.max(1, Math.floor(n / 6)); s++) {
    const i = Math.floor(rand() * (n - 1));
    [base[i], base[i + 1]] = [base[i + 1], base[i]];
  }
  return base;
}
