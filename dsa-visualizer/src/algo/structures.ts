/**
 * Stack, queue (deque) and linked list for the visualizer.
 * Operations return the new state plus the code line that ran and a note, so the page can
 * show what happened. The code matches the book "Data Structures & Algorithms, Visually".
 */

// ───────── Stack ─────────
export const STACK_CODE = [
  "class Stack {",
  "  constructor() { this.items = []; }",
  "  push(x) { this.items.push(x); }          // O(1)",
  "  pop() { return this.items.pop(); }       // O(1)",
  "  peek() { return this.items[this.items.length - 1]; }",
  "  isEmpty() { return this.items.length === 0; }",
  "}",
  "",
  "// Classic use: are the brackets balanced?",
  "function isBalanced(text) {",
  "  const pairs = { ')': '(', ']': '[', '}': '{' };",
  "  const stack = new Stack();",
  "  for (const ch of text) {",
  "    if ('([{'.includes(ch)) stack.push(ch);",
  "    else if (pairs[ch]) {",
  "      if (stack.pop() !== pairs[ch]) return false;",
  "    }",
  "  }",
  "  return stack.isEmpty();",
  "}",
];

export interface BracketFrame {
  stack: string[];
  /** Index of the character being read. */
  pos?: number;
  line: number;
  note: string;
  result?: boolean;
  /** The character that was just popped (shown flying out). */
  popped?: string;
}

const PAIRS: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

/** isBalanced from the book, recorded step by step. */
export function bracketFrames(text: string): BracketFrame[] {
  const stack: string[] = [];
  const frames: BracketFrame[] = [{ stack: [], line: 12, note: `Check "${text}": push every opening bracket, and pop one for every closing bracket.` }];
  for (let pos = 0; pos < text.length; pos++) {
    const ch = text[pos];
    if ("([{".includes(ch)) {
      stack.push(ch);
      frames.push({ stack: [...stack], pos, line: 14, note: `"${ch}" opens a bracket: push it on top of the stack.` });
    } else if (PAIRS[ch]) {
      const top = stack.pop();
      if (top !== PAIRS[ch]) {
        frames.push({ stack: [...stack], pos, line: 16, popped: top, result: false,
          note: top === undefined ? `"${ch}" closes a bracket, but the stack is empty: nothing was opened. Not balanced!` : `"${ch}" needs "${PAIRS[ch]}" on top, but the top was "${top}". Not balanced!` });
        return frames;
      }
      frames.push({ stack: [...stack], pos, line: 16, popped: top, note: `"${ch}" matches the "${top}" on top: pop it.` });
    } else {
      frames.push({ stack: [...stack], pos, line: 13, note: `"${ch}" is not a bracket: skip it.` });
    }
  }
  const ok = stack.length === 0;
  frames.push({ stack: [...stack], line: 19, result: ok,
    note: ok ? "The text is finished and the stack is empty: balanced!" : `The text is finished but ${stack.length} bracket${stack.length === 1 ? " is" : "s are"} still open: not balanced.` });
  return frames;
}

// ───────── Queue / deque (head and tail indexes, like the book) ─────────
export const DEQUE_CODE = [
  "// A deque: add or remove at BOTH ends in O(1).",
  "// Numbered slots in an object: head and tail just move.",
  "class Deque {",
  "  constructor() { this.slots = {}; this.head = 0; this.tail = 0; }",
  "  get size() { return this.tail - this.head; }",
  "",
  "  pushBack(x)  { this.slots[this.tail++] = x; }",
  "  pushFront(x) { this.slots[--this.head] = x; }",
  "  popFront() {",
  "    if (this.size === 0) return undefined;",
  "    const x = this.slots[this.head];",
  "    delete this.slots[this.head++];",
  "    return x;",
  "  }",
  "  popBack() {",
  "    if (this.size === 0) return undefined;",
  "    const x = this.slots[--this.tail];",
  "    delete this.slots[this.tail];",
  "    return x;",
  "  }",
  "}",
];

export interface DequeState {
  /** Values from head to tail. */
  items: string[];
  head: number;
  tail: number;
}

export type DequeOp = "pushBack" | "pushFront" | "popFront" | "popBack";

export interface OpResult<S> {
  state: S;
  line: number;
  note: string;
  /** Value removed by a pop, if any. */
  removed?: string;
}

export const emptyDeque = (): DequeState => ({ items: [], head: 0, tail: 0 });

export function dequeOp(s: DequeState, op: DequeOp, x = ""): OpResult<DequeState> {
  switch (op) {
    case "pushBack":
      return { state: { items: [...s.items, x], head: s.head, tail: s.tail + 1 }, line: 7, note: `pushBack("${x}"): put it in slot ${s.tail}, then tail moves to ${s.tail + 1}.` };
    case "pushFront":
      return { state: { items: [x, ...s.items], head: s.head - 1, tail: s.tail }, line: 8, note: `pushFront("${x}"): head moves to ${s.head - 1}, and "${x}" goes in that slot.` };
    case "popFront":
      if (!s.items.length) return { state: s, line: 10, note: "popFront(): the queue is empty, so it returns undefined." };
      return { state: { items: s.items.slice(1), head: s.head + 1, tail: s.tail }, line: 12, removed: s.items[0], note: `popFront() returns "${s.items[0]}" from slot ${s.head}; head moves to ${s.head + 1}. Nothing else moves: O(1).` };
    case "popBack":
      if (!s.items.length) return { state: s, line: 16, note: "popBack(): the deque is empty, so it returns undefined." };
      return { state: { items: s.items.slice(0, -1), head: s.head, tail: s.tail - 1 }, line: 17, removed: s.items[s.items.length - 1], note: `popBack() returns "${s.items[s.items.length - 1]}"; tail moves back to ${s.tail - 1}.` };
  }
}

// ───────── Singly linked list ─────────
export const LIST_CODE = [
  "class Node {",
  "  constructor(value, next = null) {",
  "    this.value = value;",
  "    this.next = next;",
  "  }",
  "}",
  "",
  "class LinkedList {",
  "  constructor() { this.head = null; this.size = 0; }",
  "",
  "  prepend(value) {                 // O(1): new node points to the old head",
  "    this.head = new Node(value, this.head);",
  "    this.size++;",
  "  }",
  "  find(value) {                    // O(n): walk node by node",
  "    let node = this.head;",
  "    while (node && node.value !== value) node = node.next;",
  "    return node;",
  "  }",
  "  removeFirst() {                  // O(1)",
  "    if (!this.head) return null;",
  "    const value = this.head.value;",
  "    this.head = this.head.next;",
  "    this.size--;",
  "    return value;",
  "  }",
  "}",
];

export interface ListFrame {
  /** Node values from head to the end. */
  nodes: number[];
  line: number;
  note: string;
  /** Index of the node `node` points at during find. */
  cur?: number;
  /** A node being created before it joins the list. */
  incoming?: number;
  /** Index of the node that was found. */
  found?: number;
  /** A node that has just been unlinked. */
  removed?: number;
}

export function prependFrames(nodes: number[], value: number): ListFrame[] {
  return [
    { nodes, line: 12, incoming: value, note: `Make a new node ${value} whose next points to the old head${nodes.length ? ` (${nodes[0]})` : " (null)"}.` },
    { nodes: [value, ...nodes], line: 12, cur: 0, note: `head now points to the new node. Nothing else had to move: O(1).` },
    { nodes: [value, ...nodes], line: 13, note: `size is now ${nodes.length + 1}.` },
  ];
}

export function findFrames(nodes: number[], value: number): ListFrame[] {
  const frames: ListFrame[] = [{ nodes, line: 16, cur: nodes.length ? 0 : undefined, note: nodes.length ? `Start at the head (${nodes[0]}).` : "The list is empty: node is null." }];
  let k = 0;
  while (k < nodes.length && nodes[k] !== value) {
    frames.push({ nodes, line: 17, cur: k, note: `${nodes[k]} is not ${value}: follow next.` });
    k++;
    if (k < nodes.length) frames.push({ nodes, line: 17, cur: k, note: `Now at ${nodes[k]}.` });
  }
  if (k < nodes.length) frames.push({ nodes, line: 18, cur: k, found: k, note: `Found ${value}: it took ${k + 1} step${k === 0 ? "" : "s"} from the head. A list can't jump straight to an item: O(n).` });
  else frames.push({ nodes, line: 18, note: `Reached null: ${value} is not in the list (walked all ${nodes.length} nodes).` });
  return frames;
}

export function removeFirstFrames(nodes: number[]): ListFrame[] {
  if (!nodes.length) return [{ nodes, line: 21, note: "removeFirst(): the list is empty (head is null), so it returns null." }];
  return [
    { nodes, line: 22, cur: 0, note: `Remember the head's value: ${nodes[0]}.` },
    { nodes: nodes.slice(1), line: 23, removed: nodes[0], cur: nodes.length > 1 ? 0 : undefined, note: `head now points to the next node${nodes.length > 1 ? ` (${nodes[1]})` : " (null)"}. ${nodes[0]} is unlinked: O(1).` },
    { nodes: nodes.slice(1), line: 25, note: `Return ${nodes[0]}. size is now ${nodes.length - 1}.` },
  ];
}
