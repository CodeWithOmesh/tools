/** Binary search tree for the visualizer: immutable tree, insert/has/inorder as frames, and a layout. */

export interface TNode { key: number; left?: number; right?: number }
export interface Tree { nodes: TNode[]; root?: number }

export interface TreeFrame {
  tree: Tree;
  line: number;
  note: string;
  /** Node index `cur` points at. */
  cur?: number;
  /** Node indices visited on the way down. */
  path: number[];
  /** Node index that was just added or found. */
  hit?: number;
  /** Keys output so far (inorder). */
  out?: number[];
  result?: boolean;
}

export const BST_CODE = [
  "class Node {",
  "  constructor(key) { this.key = key; this.left = null; this.right = null; }",
  "}",
  "",
  "class BST {",
  "  constructor() { this.root = null; }",
  "",
  "  insert(key) {                       // go left if smaller, right if bigger",
  "    const node = new Node(key);",
  "    if (!this.root) { this.root = node; return; }",
  "    let cur = this.root;",
  "    while (true) {",
  "      if (key < cur.key) {",
  "        if (!cur.left) { cur.left = node; return; }",
  "        cur = cur.left;",
  "      } else {",
  "        if (!cur.right) { cur.right = node; return; }",
  "        cur = cur.right;",
  "      }",
  "    }",
  "  }",
  "  has(key) {",
  "    let cur = this.root;",
  "    while (cur) {",
  "      if (key === cur.key) return true;",
  "      cur = key < cur.key ? cur.left : cur.right;",
  "    }",
  "    return false;",
  "  }",
  "  inorder(node = this.root, out = []) {   // gives the keys in sorted order",
  "    if (node) { this.inorder(node.left, out); out.push(node.key); this.inorder(node.right, out); }",
  "    return out;",
  "  }",
  "}",
];

export const emptyTree = (): Tree => ({ nodes: [] });

function withChild(tree: Tree, parent: number, side: "left" | "right", key: number): Tree {
  const nodes = tree.nodes.map((n) => ({ ...n }));
  nodes.push({ key });
  nodes[parent][side] = nodes.length - 1;
  return { nodes, root: tree.root };
}

export function insertFrames(tree: Tree, key: number): TreeFrame[] {
  if (tree.root === undefined) {
    const t: Tree = { nodes: [{ key }], root: 0 };
    return [{ tree: t, line: 10, note: `The tree is empty: ${key} becomes the root.`, path: [], hit: 0 }];
  }
  const frames: TreeFrame[] = [{ tree, line: 11, cur: tree.root, path: [tree.root], note: `Insert ${key}: start at the root (${tree.nodes[tree.root].key}).` }];
  let cur = tree.root;
  const path = [cur];
  for (;;) {
    const n = tree.nodes[cur];
    const side = key < n.key ? "left" : "right";
    const child = n[side];
    if (child === undefined) {
      const t = withChild(tree, cur, side, key);
      frames.push({ tree: t, line: side === "left" ? 14 : 17, path: [...path], hit: t.nodes.length - 1, note: `${key} ${side === "left" ? "<" : "≥"} ${n.key} and there is no ${side} child: put ${key} there.` });
      return frames;
    }
    cur = child;
    path.push(cur);
    frames.push({ tree, line: side === "left" ? 15 : 18, cur, path: [...path], note: `${key} ${side === "left" ? "<" : "≥"} ${n.key}: go ${side} to ${tree.nodes[cur].key}.` });
  }
}

export function hasFrames(tree: Tree, key: number): TreeFrame[] {
  const frames: TreeFrame[] = [];
  let cur = tree.root;
  const path: number[] = [];
  frames.push({ tree, line: 23, cur, path: cur === undefined ? [] : [cur], note: cur === undefined ? "The tree is empty." : `Search for ${key}: start at the root (${tree.nodes[cur].key}).` });
  while (cur !== undefined) {
    path.push(cur);
    const n = tree.nodes[cur];
    if (key === n.key) {
      frames.push({ tree, line: 25, cur, path: [...path], hit: cur, result: true, note: `Found ${key} after ${path.length} comparison${path.length === 1 ? "" : "s"}.` });
      return frames;
    }
    const side = key < n.key ? "left" : "right";
    cur = n[side];
    frames.push({ tree, line: 26, cur, path: [...path], note: `${key} ${side === "left" ? "<" : ">"} ${n.key}: go ${side}${cur === undefined ? ", but there is nothing there." : ` to ${tree.nodes[cur].key}.`}` });
  }
  frames.push({ tree, line: 28, path, result: false, note: `${key} is not in the tree (${path.length} comparison${path.length === 1 ? "" : "s"}).` });
  return frames;
}

export function inorderFrames(tree: Tree): TreeFrame[] {
  const out: number[] = [];
  const frames: TreeFrame[] = [{ tree, line: 30, path: [], out: [], note: "Inorder: left subtree, then the node, then the right subtree. The keys come out sorted." }];
  const walk = (i?: number) => {
    if (i === undefined) return;
    walk(tree.nodes[i].left);
    out.push(tree.nodes[i].key);
    frames.push({ tree, line: 31, cur: i, path: [], hit: i, out: [...out], note: `Output ${tree.nodes[i].key}.` });
    walk(tree.nodes[i].right);
  };
  walk(tree.root);
  frames.push({ tree, line: 32, path: [], out: [...out], note: `Done: ${out.join(" ")}, in sorted order.` });
  return frames;
}

export function buildTree(keys: number[]): Tree {
  let t = emptyTree();
  for (const k of keys) { const f = insertFrames(t, k); t = f[f.length - 1].tree; }
  return t;
}

/** Number of levels in the tree (0 when empty). */
export function depth(tree: Tree): number {
  const d = (i: number | undefined): number => (i === undefined ? 0 : 1 + Math.max(d(tree.nodes[i].left), d(tree.nodes[i].right)));
  return d(tree.root);
}

/** x = inorder position, y = depth, both from 0. */
export function layout(tree: Tree): { x: number; y: number }[] {
  const pos: { x: number; y: number }[] = [];
  let x = 0;
  const walk = (i: number | undefined, y: number) => {
    if (i === undefined) return;
    walk(tree.nodes[i].left, y + 1);
    pos[i] = { x: x++, y };
    walk(tree.nodes[i].right, y + 1);
  };
  walk(tree.root, 0);
  return pos;
}
