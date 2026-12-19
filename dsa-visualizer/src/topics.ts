import type { SortId } from "./algo/sorts";

export const SITE_URL = "https://codewithomesh.com/tools/dsa-visualizer";
export const BOOK_URL = "https://codewithomesh.gumroad.com/l/dsa-visually";
export const SAMPLE_URL = "https://codewithomesh.gumroad.com/l/dsa-visually-free";
export const SHORTS_URL = "https://www.youtube.com/@CodeWithOmesh/shorts";

export interface BigORow {
  label: string;
  value: string;
  /** 1 = O(1) … 5 = O(n²), used for the badge colour. */
  level: 1 | 2 | 3 | 4 | 5;
  note?: string;
}

export interface Topic {
  /** Route path, relative to /tools/dsa-visualizer/. */
  path: string;
  name: string;
  group: "Basics" | "Sorting" | "Searching" | "Data structures" | "Graphs";
  /** "DSA in 20 seconds" Short number and the book page it matches. */
  short: number;
  bookPage: number;
  tagline: string;
  /** Short plain-English explanation, from the book. */
  what: string;
  bigO: BigORow[];
  trap?: string;
  sort?: SortId;
  live: boolean;
  title: string;
  description: string;
}

export const HOME_META = {
  title: "DSA Visualizer – See How Algorithms Work, Step by Step | Code with Omesh",
  description:
    "Free interactive DSA visualizer: watch bubble, selection, insertion, merge and quick sort step by step, with the code highlighted and Big-O explained. Use your own numbers.",
};

export const TOPICS: Topic[] = [
  {
    path: "big-o",
    name: "Big-O",
    group: "Basics",
    short: 1,
    bookPage: 2,
    tagline: "How the work grows when the input grows",
    what: "Big-O describes how the number of steps grows as the input size n grows. It ignores the exact speed of your computer and small constant costs: it's about the shape of the growth.",
    bigO: [],
    live: true,
    title: "Big-O Notation Visualized – Interactive Growth Chart | Code with Omesh",
    description: "See how O(1), O(log n), O(n), O(n log n) and O(n²) grow as n grows. Move the slider and compare the number of steps. Free and interactive.",
  },
  {
    path: "bubble-sort",
    name: "Bubble Sort",
    group: "Sorting",
    short: 16,
    bookPage: 18,
    tagline: "Swap neighbours until nothing moves",
    what: 'Walk through the list swapping neighbours that are in the wrong order. After each pass the biggest remaining item has "bubbled" to the end. Stop early when a pass makes no swaps.',
    bigO: [
      { label: "Best case (already sorted)", value: "O(n)", level: 3, note: "one pass, no swaps: stops" },
      { label: "Average (random order)", value: "O(n²)", level: 5 },
      { label: "Worst case (reversed)", value: "O(n²)", level: 5 },
      { label: "Extra memory", value: "O(1)", level: 1, note: "sorts in place" },
    ],
    trap: "Forgetting the early stop: then even an already-sorted list costs O(n²) instead of O(n).",
    sort: "bubble",
    live: true,
    title: "Bubble Sort Visualizer – Step by Step with Code | Code with Omesh",
    description: "Watch bubble sort swap neighbours step by step, with the JavaScript code highlighted, comparisons counted and Big-O explained. Try your own numbers.",
  },
  {
    path: "selection-sort",
    name: "Selection Sort",
    group: "Sorting",
    short: 17,
    bookPage: 19,
    tagline: "Pick the smallest, put it in front, repeat",
    what: "Find the smallest item and swap it to position 0. Then find the smallest of the rest and put it at position 1, and so on.",
    bigO: [
      { label: "Any input, even sorted", value: "O(n²)", level: 5, note: "always scans the whole rest" },
      { label: "Extra memory", value: "O(1)", level: 1, note: "sorts in place" },
    ],
    trap: "It's O(n²) even when the list is already sorted: it still scans the whole rest every time. It is also not stable: equal items can change order.",
    sort: "selection",
    live: true,
    title: "Selection Sort Visualizer – Step by Step with Code | Code with Omesh",
    description: "Watch selection sort find the smallest item and move it to the front, step by step, with the code highlighted and Big-O explained.",
  },
  {
    path: "insertion-sort",
    name: "Insertion Sort",
    group: "Sorting",
    short: 18,
    bookPage: 20,
    tagline: "Slide each item into place, like sorting cards in your hand",
    what: "Keep the left part sorted. Take the next item and shift bigger items right until there's a gap where it fits.",
    bigO: [
      { label: "Best case (already sorted)", value: "O(n)", level: 3 },
      { label: "Average (random order)", value: "O(n²)", level: 5 },
      { label: "Worst case (reversed)", value: "O(n²)", level: 5 },
      { label: "Extra memory", value: "O(1)", level: 1, note: "sorts in place" },
    ],
    trap: 'Calling it "always slow". On sorted or nearly-sorted input it\'s O(n). The O(n²) is the reversed or random case.',
    sort: "insertion",
    live: true,
    title: "Insertion Sort Visualizer – Step by Step with Code | Code with Omesh",
    description: "Watch insertion sort pick up each item and slide it into place, step by step, with the code highlighted and Big-O explained.",
  },
  {
    path: "merge-sort",
    name: "Merge Sort",
    group: "Sorting",
    short: 19,
    bookPage: 21,
    tagline: "Split in half, sort each half, merge",
    what: "Split the list in half until each piece has one item, then merge pairs of sorted pieces by repeatedly taking the smaller front item.",
    bigO: [
      { label: "Any input", value: "O(n log n)", level: 4, note: "same work for any input" },
      { label: "Extra memory", value: "O(n)", level: 3, note: "the merged copies" },
    ],
    trap: "Forgetting the extra memory: the merges create copies, O(n) extra. Using < instead of <= in merge breaks stability.",
    sort: "merge",
    live: true,
    title: "Merge Sort Visualizer – Step by Step with Code | Code with Omesh",
    description: "Watch merge sort split the list and merge sorted halves, step by step, with the code highlighted and Big-O explained.",
  },
  {
    path: "quick-sort",
    name: "Quick Sort",
    group: "Sorting",
    short: 20,
    bookPage: 22,
    tagline: "Partition around a pivot, then sort each side",
    what: "Pick a pivot (here, the last item). Move smaller items to its left and bigger to its right: now the pivot is in its final place. Sort the two sides the same way.",
    bigO: [
      { label: "Average (random order)", value: "O(n log n)", level: 4 },
      { label: "Worst case (sorted input, last pivot)", value: "O(n²)", level: 5, note: "every split is 0 | n−1" },
      { label: "Extra memory", value: "O(log n)", level: 2, note: "recursion depth on average" },
    ],
    trap: "Always picking the last (or first) item as pivot: on already-sorted data every split is 0 | n−1 and it becomes O(n²). Try the \"Sorted\" list to see it. Pick a random pivot or the median of three.",
    sort: "quick",
    live: true,
    title: "Quick Sort Visualizer – Pivot and Partition Step by Step | Code with Omesh",
    description: "Watch quick sort pick a pivot and partition the list, step by step, with the code highlighted and Big-O explained.",
  },
  // Coming next: shown on the home page as "soon"
  { path: "binary-search", name: "Binary Search", group: "Searching", short: 15, bookPage: 17, tagline: "Halve the range every step", what: "", bigO: [], live: false, title: "", description: "" },
  { path: "stack-queue", name: "Stack & Queue", group: "Data structures", short: 5, bookPage: 7, tagline: "Last in first out, first in first out", what: "", bigO: [], live: false, title: "", description: "" },
  { path: "linked-list", name: "Linked List", group: "Data structures", short: 3, bookPage: 5, tagline: "Nodes that point to the next one", what: "", bigO: [], live: false, title: "", description: "" },
  { path: "binary-search-tree", name: "Binary Search Tree", group: "Data structures", short: 10, bookPage: 12, tagline: "Smaller left, bigger right", what: "", bigO: [], live: false, title: "", description: "" },
  { path: "bfs-dfs", name: "BFS & DFS", group: "Graphs", short: 29, bookPage: 31, tagline: "Explore a graph level by level, or deep first", what: "", bigO: [], live: false, title: "", description: "" },
];

export const LIVE_TOPICS = TOPICS.filter((t) => t.live);
