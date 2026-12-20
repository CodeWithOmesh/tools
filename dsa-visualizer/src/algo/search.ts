/** Binary and linear search recorded as frames. Code and line numbers match the book. */

export interface SearchFrame {
  line: number;
  note: string;
  /** Binary search window (inclusive) and the middle it is looking at. */
  lo?: number;
  hi?: number;
  mid?: number;
  /** Linear search: the item being checked. */
  i?: number;
  /** Indices already ruled out. */
  out: number[];
  /** Index where the target was found. */
  found?: number;
  /** True once the search has finished without finding the target. */
  missing?: boolean;
  looks: number;
}

export const SEARCH_CODE = {
  binary: [
    "// The array MUST be sorted.",
    "function binarySearch(arr, target) {",
    "  let lo = 0, hi = arr.length - 1;",
    "  while (lo <= hi) {",
    "    const mid = Math.floor((lo + hi) / 2);",
    "    if (arr[mid] === target) return mid;",
    "    if (arr[mid] < target) lo = mid + 1;   // target is in the right half",
    "    else hi = mid - 1;                     // target is in the left half",
    "  }",
    "  return -1;",
    "}",
  ],
  linear: [
    "function linearSearch(arr, target) {",
    "  for (let i = 0; i < arr.length; i++) {",
    "    if (arr[i] === target) return i;    // found: stop early",
    "  }",
    "  return -1;                            // checked everything",
    "}",
  ],
};

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, k) => from + k);

export function binarySearchFrames(arr: number[], target: number): SearchFrame[] {
  const frames: SearchFrame[] = [];
  let lo = 0;
  let hi = arr.length - 1;
  let looks = 0;
  const outside = () => arr.map((_, k) => k).filter((k) => k < lo || k > hi);
  frames.push({ line: 3, note: `Search the whole sorted list for ${target}: lo = 0, hi = ${hi}.`, lo, hi, out: [], looks });
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    looks++;
    frames.push({ line: 5, note: `Look at the middle: position ${mid}, value ${arr[mid]}.`, lo, hi, mid, out: outside(), looks });
    if (arr[mid] === target) {
      frames.push({ line: 6, note: `${arr[mid]} is the target. Found at position ${mid} after ${looks} ${looks === 1 ? "look" : "looks"}!`, lo, hi, mid, found: mid, out: outside(), looks });
      return frames;
    }
    if (arr[mid] < target) {
      lo = mid + 1;
      frames.push({ line: 7, note: `${arr[mid]} < ${target}: the target must be to the right. Throw away the left half.`, lo, hi, out: outside(), looks });
    } else {
      hi = mid - 1;
      frames.push({ line: 8, note: `${arr[mid]} > ${target}: the target must be to the left. Throw away the right half.`, lo, hi, out: outside(), looks });
    }
  }
  frames.push({ line: 10, note: `Nothing left to search: ${target} is not in the list (${looks} looks).`, out: range(0, arr.length - 1), missing: true, looks });
  return frames;
}

export function linearSearchFrames(arr: number[], target: number): SearchFrame[] {
  const frames: SearchFrame[] = [];
  frames.push({ line: 1, note: `Check the items one by one, from the start, until we find ${target}.`, out: [], looks: 0 });
  for (let i = 0; i < arr.length; i++) {
    frames.push({ line: 3, note: `Is item ${i} (${arr[i]}) the target?`, i, out: range(0, i - 1), looks: i + 1 });
    if (arr[i] === target) {
      frames.push({ line: 3, note: `Yes! Found ${target} at position ${i} after ${i + 1} ${i === 0 ? "look" : "looks"}.`, i, found: i, out: range(0, i - 1), looks: i + 1 });
      return frames;
    }
  }
  frames.push({ line: 5, note: `Checked all ${arr.length} items: ${target} is not in the list.`, out: range(0, arr.length - 1), missing: true, looks: arr.length });
  return frames;
}

/** A sorted list of n distinct numbers from 1–99 (binary search needs sorted input). */
export function makeSortedList(n: number, rand: () => number = Math.random): number[] {
  const set = new Set<number>();
  while (set.size < n) set.add(1 + Math.floor(rand() * 99));
  return [...set].sort((a, b) => a - b);
}
