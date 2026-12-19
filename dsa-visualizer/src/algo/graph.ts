/** BFS and DFS on the book's example graph, recorded as frames. */

export type Graph = Record<string, string[]>;

/** The graph used in the book (pages 31–32). */
export const BOOK_GRAPH: Graph = { A: ["B", "C"], B: ["A", "D"], C: ["A", "D", "E"], D: ["B", "C", "F"], E: ["C"], F: ["D"] };
export const POSITIONS: Record<string, { x: number; y: number }> = {
  A: { x: 210, y: 46 }, B: { x: 100, y: 140 }, C: { x: 320, y: 140 }, D: { x: 210, y: 236 }, E: { x: 430, y: 236 }, F: { x: 210, y: 326 },
};

export interface GraphFrame {
  line: number;
  note: string;
  /** Vertex being processed and the neighbour being looked at. */
  v?: string;
  n?: string;
  /** BFS: distances found so far, the queue and the head index. */
  dist?: Record<string, number>;
  queue?: string[];
  head?: number;
  /** DFS: visited set and the call stack (deepest last). */
  visited?: string[];
  stack?: string[];
  /** Visit order so far. */
  order: string[];
  /** Edges used to reach new vertices ("A-B"). */
  tree: string[];
}

export const BFS_CODE = [
  "// Breadth-first search: visit by distance, nearest first.",
  "// Gives the fewest-edges path in an unweighted graph.",
  "function bfs(graph, start) {",
  "  const dist = { [start]: 0 };",
  "  const queue = [start];",
  "  for (let head = 0; head < queue.length; head++) {   // index, not shift()",
  "    const v = queue[head];",
  "    for (const n of graph[v]) {",
  "      if (!(n in dist)) {             // not seen yet",
  "        dist[n] = dist[v] + 1;",
  "        queue.push(n);",
  "      }",
  "    }",
  "  }",
  "  return dist;",
  "}",
];

export const DFS_CODE = [
  "// Depth-first search: go as deep as possible, then back up.",
  "function dfs(graph, start, visited = new Set(), order = []) {",
  "  visited.add(start);",
  "  order.push(start);",
  "  for (const n of graph[start]) {",
  "    if (!visited.has(n)) dfs(graph, n, visited, order);",
  "  }",
  "  return order;",
  "}",
];

export const edgeId = (a: string, b: string) => [a, b].sort().join("-");

export function bfsFrames(graph: Graph, start: string): GraphFrame[] {
  const dist: Record<string, number> = { [start]: 0 };
  const queue = [start];
  const tree: string[] = [];
  const snap = (extra: Partial<GraphFrame> & { line: number; note: string }): GraphFrame =>
    ({ dist: { ...dist }, queue: [...queue], order: queue.slice(0, Math.max(0, extra.head ?? 0) + (extra.v ? 1 : 0)), tree: [...tree], ...extra });
  const frames: GraphFrame[] = [snap({ line: 5, head: 0, note: `Start at ${start} (distance 0) and put it in the queue.` })];
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    frames.push(snap({ line: 7, head, v, note: `Take ${v} from the front of the queue (distance ${dist[v]}).` }));
    for (const n of graph[v]) {
      if (!(n in dist)) {
        dist[n] = dist[v] + 1;
        queue.push(n);
        tree.push(edgeId(v, n));
        frames.push(snap({ line: 11, head, v, n, note: `${n} is new: distance ${dist[n]}. Add it to the back of the queue.` }));
      } else {
        frames.push(snap({ line: 9, head, v, n, note: `${n} has already been seen: skip it.` }));
      }
    }
  }
  frames.push({ ...snap({ line: 15, note: `Done. Every vertex has its fewest-edges distance from ${start}.` }), order: [...queue], head: queue.length });
  return frames;
}

export function dfsFrames(graph: Graph, start: string): GraphFrame[] {
  const visited = new Set<string>();
  const order: string[] = [];
  const stack: string[] = [];
  const tree: string[] = [];
  const frames: GraphFrame[] = [];
  const snap = (extra: Partial<GraphFrame> & { line: number; note: string }): GraphFrame =>
    ({ visited: [...visited], stack: [...stack], order: [...order], tree: [...tree], ...extra });
  const go = (v: string, from?: string) => {
    stack.push(v);
    visited.add(v);
    order.push(v);
    if (from) tree.push(edgeId(from, v));
    frames.push(snap({ line: 4, v, note: from ? `Go deeper: visit ${v} (from ${from}).` : `Start at ${v}: mark it visited.` }));
    for (const n of graph[v]) {
      if (!visited.has(n)) {
        frames.push(snap({ line: 6, v, n, note: `${n} is not visited yet: call dfs(${n}).` }));
        go(n, v);
        frames.push(snap({ line: 5, v, note: `Back at ${v}: try its next neighbour.` }));
      } else {
        frames.push(snap({ line: 6, v, n, note: `${n} is already visited: skip it.` }));
      }
    }
    stack.pop();
    frames.push(snap({ line: 8, v, note: `${v} has no unvisited neighbours left: back up.` }));
  };
  go(start);
  frames.push(snap({ line: 8, note: `Done. Visit order: ${order.join(" ")}.` }));
  return frames;
}
