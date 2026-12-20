/** Growth functions for the Big-O page. Values are "steps" for an input of size n. */
export interface Growth {
  id: string;
  label: string;
  name: string;
  /** 1 = O(1) … 5 = O(n²), used for colours. */
  level: 1 | 2 | 3 | 4 | 5;
  steps: (n: number) => number;
  example: string;
}

export const GROWTHS: Growth[] = [
  { id: "1", label: "O(1)", name: "Constant", level: 1, steps: () => 1, example: "read arr[0]" },
  { id: "logn", label: "O(log n)", name: "Logarithmic", level: 2, steps: (n) => (n <= 1 ? 1 : Math.log2(n)), example: "binary search" },
  { id: "n", label: "O(n)", name: "Linear", level: 3, steps: (n) => n, example: "add up a list" },
  { id: "nlogn", label: "O(n log n)", name: "n log n", level: 4, steps: (n) => (n <= 1 ? 1 : n * Math.log2(n)), example: "merge sort" },
  { id: "n2", label: "O(n²)", name: "Quadratic", level: 5, steps: (n) => n * n, example: "compare every pair" },
];

/** Rounds a step count for display: whole numbers, with thousands separators. */
export function formatSteps(x: number): string {
  return Math.round(x).toLocaleString("en-US");
}
