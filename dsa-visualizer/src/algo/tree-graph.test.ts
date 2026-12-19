import { describe, expect, it } from "vitest";
import { BST_CODE, buildTree, depth, hasFrames, inorderFrames, insertFrames, layout } from "./tree";
import { BFS_CODE, BOOK_GRAPH, DFS_CODE, bfsFrames, dfsFrames } from "./graph";

const last = <T,>(a: T[]) => a[a.length - 1];
const BOOK_KEYS = [50, 30, 70, 20, 40, 60, 80];

describe("binary search tree", () => {
  const tree = buildTree(BOOK_KEYS);
  it("matches the book: has(60) true, has(65) false, inorder sorted", () => {
    expect(last(hasFrames(tree, 60)).result).toBe(true);
    expect(last(hasFrames(tree, 65)).result).toBe(false);
    expect(last(inorderFrames(tree)).out).toEqual([20, 30, 40, 50, 60, 70, 80]);
  });
  it("puts smaller keys left and bigger keys right", () => {
    const root = tree.nodes[tree.root!];
    expect(tree.nodes[root.left!].key).toBe(30);
    expect(tree.nodes[root.right!].key).toBe(70);
    expect(depth(tree)).toBe(3);
  });
  it("walks the right path when inserting", () => {
    const f = insertFrames(tree, 65);
    expect(f.map((x) => x.cur).filter((x) => x !== undefined).map((i) => tree.nodes[i!].key)).toEqual([50, 70, 60]);
    expect(last(inorderFrames(last(f).tree)).out).toEqual([20, 30, 40, 50, 60, 65, 70, 80]);
  });
  it("becomes a line when keys arrive sorted (the trap)", () => {
    expect(depth(buildTree([1, 2, 3, 4, 5, 6]))).toBe(6);
  });
  it("keeps the input tree unchanged and lays out nodes in sorted order", () => {
    const before = JSON.stringify(tree);
    insertFrames(tree, 10);
    expect(JSON.stringify(tree)).toBe(before);
    const pos = layout(tree);
    const byX = tree.nodes.map((n, i) => ({ k: n.key, x: pos[i].x })).sort((a, b) => a.x - b.x).map((p) => p.k);
    expect(byX).toEqual([20, 30, 40, 50, 60, 70, 80]);
  });
  it("only points at code lines that exist", () => {
    for (const f of [...insertFrames(tree, 1), ...hasFrames(tree, 99), ...inorderFrames(tree)]) expect(f.line).toBeLessThanOrEqual(BST_CODE.length);
  });
});

describe("BFS and DFS", () => {
  it("BFS matches the book's distances from A", () => {
    expect(last(bfsFrames(BOOK_GRAPH, "A")).dist).toEqual({ A: 0, B: 1, C: 1, D: 2, E: 2, F: 3 });
    expect(last(bfsFrames(BOOK_GRAPH, "A")).order).toEqual(["A", "B", "C", "D", "E", "F"]);
  });
  it("DFS matches the book's order from A: A B D C E F", () => {
    expect(last(dfsFrames(BOOK_GRAPH, "A")).order).toEqual(["A", "B", "D", "C", "E", "F"]);
  });
  it("every start reaches all six vertices with five tree edges", () => {
    for (const s of Object.keys(BOOK_GRAPH)) {
      expect(last(bfsFrames(BOOK_GRAPH, s)).order).toHaveLength(6);
      expect(last(bfsFrames(BOOK_GRAPH, s)).tree).toHaveLength(5);
      expect(last(dfsFrames(BOOK_GRAPH, s)).order).toHaveLength(6);
      expect(last(dfsFrames(BOOK_GRAPH, s)).tree).toHaveLength(5);
    }
  });
  it("the DFS call stack is empty at the end, and code lines exist", () => {
    const f = dfsFrames(BOOK_GRAPH, "C");
    expect(last(f).stack).toEqual([]);
    for (const x of f) expect(x.line).toBeLessThanOrEqual(DFS_CODE.length);
    for (const x of bfsFrames(BOOK_GRAPH, "F")) expect(x.line).toBeLessThanOrEqual(BFS_CODE.length);
  });
});
