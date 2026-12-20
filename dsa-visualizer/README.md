# DSA Visualizer

Free, interactive data structures & algorithms visualizer for [Code with Omesh](https://codewithomesh.com/tools/dsa-visualizer/).
Watch each algorithm step by step with the running code line highlighted. Everything runs in the browser.

| Topic | Route | Book page / Short |
|---|---|---|
| Big-O | `/tools/dsa-visualizer/big-o` | p. 2 · Short #1 |
| Bubble Sort | `/tools/dsa-visualizer/bubble-sort` | p. 18 · Short #16 |
| Selection Sort | `/tools/dsa-visualizer/selection-sort` | p. 19 · Short #17 |
| Insertion Sort | `/tools/dsa-visualizer/insertion-sort` | p. 20 · Short #18 |
| Merge Sort | `/tools/dsa-visualizer/merge-sort` | p. 21 · Short #19 |
| Quick Sort | `/tools/dsa-visualizer/quick-sort` | p. 22 · Short #20 |
| Binary Search (and linear search) | `/tools/dsa-visualizer/binary-search` | p. 16–17 · Shorts #14–15 |
| Stack & Queue (with the brackets check and a deque) | `/tools/dsa-visualizer/stack-queue` | p. 7–8 · Shorts #5–6 |
| Linked List | `/tools/dsa-visualizer/linked-list` | p. 5 · Short #3 |
| Binary Search Tree | `/tools/dsa-visualizer/binary-search-tree` | p. 12 · Short #10 |
| BFS & DFS | `/tools/dsa-visualizer/bfs-dfs` | p. 31–32 · Shorts #29–30 |

## How it works

- `src/algo/sorts.ts`: each sort runs once and records a list of **frames** (array, highlighted bars, code line, note, counters). The player just steps through them. The code shown is the same as in the book *Data Structures & Algorithms, Visually*.
- `src/algo/bigo.ts`: growth functions for the Big-O page.
- `src/algo/search.ts`, `structures.ts`, `tree.ts`, `graph.ts`: binary/linear search, stack/queue/linked list, binary search tree and BFS/DFS, each recorded as frames (or, for the stack and queue playgrounds, as small operations that return the new state).
- `src/topics.ts`: topic list, explanations and Big-O tables (wording from the book), page titles and descriptions.
- `src/components/`: player (play, step, speed, keyboard: space and ← →), bars, code panel, book box.

To add a topic: add it to `TOPICS` with `live: true`, add its frames and code, and give it a page.

## Run, test and build

```bash
npm install
npm run dev        # http://localhost:5173/tools/dsa-visualizer/
npm test
npm run typecheck
npm run build
```

## YouTube links

Each topic's "Watch the Short" button uses the `video` ID in `src/topics.ts` (the part after `/shorts/` in a Short's link).
Topics whose Short is not out yet show a "DSA playlist" button instead, linking to the
[Data Structures Visualized](https://www.youtube.com/playlist?list=PLSfUa_QwX6rY) playlist.
When a new Short is published, add `video: "<id>"` to its topic.
