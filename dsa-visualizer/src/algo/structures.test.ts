import { describe, expect, it } from "vitest";
import { DEQUE_CODE, LIST_CODE, STACK_CODE, bracketFrames, dequeOp, emptyDeque, findFrames, prependFrames, removeFirstFrames } from "./structures";

const last = <T,>(a: T[]) => a[a.length - 1];

describe("isBalanced (bracket frames)", () => {
  it("matches the book: {[()()]} true, ([)] false, (( false", () => {
    expect(last(bracketFrames("{[()()]}")).result).toBe(true);
    expect(last(bracketFrames("([)]")).result).toBe(false);
    expect(last(bracketFrames("((")).result).toBe(false);
  });
  it("handles a closing bracket with nothing open, and skips other characters", () => {
    expect(last(bracketFrames(")(")).result).toBe(false);
    expect(last(bracketFrames("f(x[1]) + {y}")).result).toBe(true);
  });
  it("shows the stack growing and shrinking", () => {
    expect(bracketFrames("([])").map((f) => f.stack.join(""))).toEqual(["", "(", "([", "(", "", ""]);
  });
  it("only points at code lines that exist", () => {
    for (const f of bracketFrames("{[(a)]}(")) expect(f.line).toBeLessThanOrEqual(STACK_CODE.length);
  });
});

describe("deque", () => {
  it("works as a queue like the book: Amaya, Ravi, then size 1", () => {
    let s = emptyDeque();
    for (const n of ["Amaya", "Ravi", "Nimal"]) s = dequeOp(s, "pushBack", n).state;
    const a = dequeOp(s, "popFront"); const b = dequeOp(a.state, "popFront");
    expect([a.removed, b.removed]).toEqual(["Amaya", "Ravi"]);
    expect(b.state.tail - b.state.head).toBe(1);
    const v = dequeOp(b.state, "pushFront", "VIP").state;
    const c = dequeOp(v, "popFront"); const d = dequeOp(c.state, "popBack");
    expect([c.removed, d.removed, d.state.tail - d.state.head]).toEqual(["VIP", "Nimal", 0]);
  });
  it("keeps size = tail - head = number of items", () => {
    let s = emptyDeque();
    const ops = ["pushBack", "pushFront", "pushBack", "popBack", "popFront", "popFront", "popFront", "pushFront"] as const;
    ops.forEach((op, i) => {
      s = dequeOp(s, op, `x${i}`).state;
      expect(s.tail - s.head).toBe(s.items.length);
    });
  });
  it("returns undefined from an empty deque without changing it", () => {
    const r = dequeOp(emptyDeque(), "popFront");
    expect(r.removed).toBeUndefined();
    expect(r.state).toEqual(emptyDeque());
    expect(r.line).toBeLessThanOrEqual(DEQUE_CODE.length);
  });
});

describe("linked list", () => {
  it("prepend puts the new value at the head", () => {
    expect(last(prependFrames([2, 3], 1)).nodes).toEqual([1, 2, 3]);
  });
  it("find walks from the head and stops at the match", () => {
    const f = findFrames([4, 8, 15, 16], 15);
    expect(last(f).found).toBe(2);
    expect(f.filter((x) => x.cur !== undefined).map((x) => x.cur)).toEqual([0, 0, 1, 1, 2, 2]);
    expect(last(findFrames([4, 8], 99)).found).toBeUndefined();
    expect(last(findFrames([], 1)).found).toBeUndefined();
  });
  it("removeFirst unlinks the head, and handles an empty list", () => {
    expect(last(removeFirstFrames([1, 2, 3])).nodes).toEqual([2, 3]);
    expect(removeFirstFrames([])).toHaveLength(1);
  });
  it("only points at code lines that exist", () => {
    for (const f of [...prependFrames([1], 2), ...findFrames([1, 2, 3], 3), ...removeFirstFrames([1])]) expect(f.line).toBeLessThanOrEqual(LIST_CODE.length);
  });
});
