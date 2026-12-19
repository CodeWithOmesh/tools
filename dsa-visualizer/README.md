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

Coming next (listed on the home page as "Coming soon"): binary search, stack & queue, linked list, binary search tree, BFS & DFS.

## How it works

- `src/algo/sorts.ts`: each sort runs once and records a list of **frames** (array, highlighted bars, code line, note, counters). The player just steps through them. The code shown is the same as in the book *Data Structures & Algorithms, Visually*.
- `src/algo/bigo.ts`: growth functions for the Big-O page.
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
