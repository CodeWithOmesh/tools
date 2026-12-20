import type { SortId } from "./algo/sorts";

export const SITE_URL = "https://codewithomesh.com/tools/dsa-visualizer";
export const BOOK_URL = "https://codewithomesh.gumroad.com/l/dsa-visually";
export const SAMPLE_URL = "https://codewithomesh.gumroad.com/l/dsa-visually-free";
/** The "Data Structures Visualized" playlist on the Code with Omesh channel. */
export const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLSfUa_QwX6rY";
export const shortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;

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
  /** YouTube ID of the published Short for this topic, if it is out yet. */
  video?: string;
  live: boolean;
  title: string;
  description: string;
}

export const HOME_META = {
  title: "DSA Visualizer – See How Algorithms Work, Step by Step | Code with Omesh",
  description:
    "Free interactive DSA visualizer: sorting, binary search, stacks, queues, linked lists, binary search trees, BFS and DFS, step by step with the code highlighted and Big-O explained.",
};

export const TOPICS: Topic[] = [
  {
    path: "big-o",
    video: "WDX_-_nr9uY",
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
  {
    path: "binary-search",
    video: "lGkuaj7wpfY",
    name: "Binary Search",
    group: "Searching",
    short: 15,
    bookPage: 17,
    tagline: "Halve a sorted list until you find the target",
    what: "In a sorted list, look at the middle item. If the target is bigger, throw away the left half; if smaller, the right half. Repeat. One million items take at most 20 looks.",
    bigO: [
      { label: "Search (sorted array)", value: "O(log n)", level: 2 },
      { label: "Memory (this loop version)", value: "O(1)", level: 1, note: "three numbers: lo, hi, mid" },
    ],
    trap: "Off-by-one mistakes: use lo <= hi, and move to mid + 1 / mid - 1, never mid, or it can loop forever. And it gives wrong answers on unsorted data, without any error.",
    live: true,
    title: "Binary Search Visualizer – vs Linear Search, Step by Step | Code with Omesh",
    description: "Watch binary search halve a sorted list with lo, mid and hi pointers, then compare it with linear search. Code highlighted, Big-O explained.",
  },
  {
    path: "stack-queue",
    video: "jOFawS7QZHI",
    name: "Stack & Queue",
    group: "Data structures",
    short: 5,
    bookPage: 7,
    tagline: "Last in first out, and first in first out",
    what: "A stack only lets you touch the top: push adds on top, pop takes the top off. The last thing in is the first thing out (LIFO). A queue is a line at a counter: join at the back, leave from the front (FIFO).",
    bigO: [
      { label: "push", value: "O(1)", level: 1 },
      { label: "pop", value: "O(1)", level: 1 },
      { label: "peek", value: "O(1)", level: 1 },
      { label: "isBalanced(text)", value: "O(n)", level: 3, note: "n = length of the text" },
    ],
    trap: "Popping an empty stack. In the brackets check, a closing bracket with nothing open must return false, and so must brackets still open at the end: check isEmpty().",
    live: true,
    title: "Stack and Queue Visualizer – Push, Pop, Enqueue, Dequeue | Code with Omesh",
    description: "Push and pop a stack, check balanced brackets step by step, and run a queue with head and tail pointers. Interactive, with the code highlighted.",
  },
  {
    path: "linked-list",
    video: "CgQ4dYofAeQ",
    name: "Linked List",
    group: "Data structures",
    short: 3,
    bookPage: 5,
    tagline: "A chain of nodes, each pointing to the next",
    what: "Each node holds a value and a pointer to the next node. The list only remembers the first node, the head. Nodes can live anywhere in memory.",
    bigO: [
      { label: "prepend (add at head)", value: "O(1)", level: 1 },
      { label: "removeFirst", value: "O(1)", level: 1 },
      { label: "find / access the k-th item", value: "O(n)", level: 3, note: "walk from the head" },
    ],
    trap: "Adding at the end means walking the whole chain: O(n). Keep a tail pointer (or use a doubly linked list) to make it O(1). And always handle the empty list: head is null.",
    live: true,
    title: "Linked List Visualizer – Prepend, Find and Remove Step by Step | Code with Omesh",
    description: "Watch a singly linked list grow and shrink: prepend a node, walk the list to find a value, and remove the head. Code highlighted, Big-O explained.",
  },
  {
    path: "binary-search-tree",
    name: "Binary Search Tree",
    group: "Data structures",
    short: 10,
    bookPage: 12,
    tagline: "Smaller to the left, bigger to the right",
    what: "A binary search tree (BST) keeps an order: every key in the left subtree is smaller, every key in the right is bigger. Each comparison throws away half the tree, if the tree is balanced.",
    bigO: [
      { label: "search / insert, average", value: "O(log n)", level: 2, note: "keys in random order" },
      { label: "search, worst case", value: "O(n)", level: 3, note: "keys inserted in sorted order: the tree is a line" },
      { label: "inorder (sorted keys)", value: "O(n)", level: 3 },
    ],
    trap: "Inserting already-sorted keys makes every node a right child: the tree becomes a line and search is O(n). Self-balancing trees (red-black, AVL) keep it O(log n).",
    live: true,
    title: "Binary Search Tree Visualizer – Insert, Search, Inorder | Code with Omesh",
    description: "Insert keys into a binary search tree and watch the path light up, search for a key, and list keys in sorted order with inorder. Interactive and free.",
  },
  {
    path: "bfs-dfs",
    name: "BFS & DFS",
    group: "Graphs",
    short: 29,
    bookPage: 31,
    tagline: "Explore a graph in rings of distance, or deep first",
    what: "Breadth-first search starts at one vertex, visits all its neighbours, then their neighbours, and so on, using a queue. In an unweighted graph it finds the fewest-edges path.",
    bigO: [
      { label: "visit all reachable", value: "O(V + E)", level: 3, note: "V vertices, E edges" },
    ],
    trap: "Marking a vertex visited when you take it out of the queue instead of when you put it in: the same vertex gets queued many times. And queue.shift() makes BFS O(V²): use an index.",
    live: true,
    title: "BFS and DFS Visualizer – Graph Traversal Step by Step | Code with Omesh",
    description: "Watch breadth-first and depth-first search explore a graph, with the queue or call stack shown live and the code highlighted. Pick any start vertex.",
  },
];

export const LIVE_TOPICS = TOPICS.filter((t) => t.live);
