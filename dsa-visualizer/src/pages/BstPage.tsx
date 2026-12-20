import { useState } from "react";
import { BST_CODE, buildTree, depth, hasFrames, inorderFrames, insertFrames, layout, type TreeFrame } from "../algo/tree";
import { usePlayer } from "../components/usePlayer";
import { BigOTable, BookBox, CodePanel, Controls, TopicHead, Trap } from "../components/parts";
import type { Topic } from "../topics";

const MAX_NODES = 15;
const BOOK_KEYS = [50, 30, 70, 20, 40, 60, 80];

function TreeView({ frame }: { frame: TreeFrame }) {
  const { tree } = frame;
  const pos = layout(tree);
  const n = tree.nodes.length;
  const levels = Math.max(1, depth(tree));
  const W = Math.max(320, n * 56), H = levels * 74 + 20;
  const X = (i: number) => 28 + pos[i].x * ((W - 56) / Math.max(1, n - 1 || 1)) + (n === 1 ? (W - 56) / 2 : 0);
  const Y = (i: number) => 30 + pos[i].y * 74;
  const onPath = new Set(frame.path);
  return (
    <svg className="tree" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Binary search tree with ${n} keys`}>
      {tree.nodes.map((node, i) =>
        (["left", "right"] as const).map((side) => {
          const c = node[side];
          if (c === undefined) return null;
          const hot = onPath.has(i) && (onPath.has(c) || frame.hit === c);
          return <line key={`${i}-${side}`} className={`edge ${hot ? "hot" : ""}`} x1={X(i)} y1={Y(i)} x2={X(c)} y2={Y(c)} />;
        }),
      )}
      {tree.nodes.map((node, i) => (
        <g key={i} className={`tnode ${onPath.has(i) ? "path" : ""} ${frame.cur === i ? "cur" : ""} ${frame.hit === i ? "hit" : ""}`} transform={`translate(${X(i)},${Y(i)})`}>
          <circle r={20} />
          <text dy="0.35em">{node.key}</text>
        </g>
      ))}
      {n === 0 && <text className="tick" x={W / 2} y={H / 2} textAnchor="middle">empty tree: insert a key</text>}
    </svg>
  );
}

export default function BstPage({ topic }: { topic: Topic }) {
  const [frames, setFrames] = useState<TreeFrame[]>(() => {
    const tree = buildTree(BOOK_KEYS);
    return [{ tree, line: 6, path: [], note: "The book's example tree: 50, 30, 70, 20, 40, 60, 80 inserted in that order." }];
  });
  const [value, setValue] = useState("");
  const player = usePlayer(frames.length, frames, true);
  const frame = frames[Math.min(player.index, frames.length - 1)];
  const tree = frames[frames.length - 1].tree;
  const key = () => {
    const k = Number(value);
    return Number.isInteger(k) && k >= 1 && k <= 99 ? k : undefined;
  };
  const start = (keys: number[], note: string) => setFrames([{ tree: buildTree(keys), line: 6, path: [], note }]);

  const insert = () => {
    if (tree.nodes.length >= MAX_NODES) return setFrames([{ tree, line: 8, path: [], note: `${MAX_NODES} keys is enough for this demo. Start a new tree below.` }]);
    let k = key();
    if (k === undefined) { do k = 1 + Math.floor(Math.random() * 99); while (tree.nodes.some((x) => x.key === k)); }
    setFrames(insertFrames(tree, k));
    setValue("");
  };
  const search = () => {
    const k = key() ?? tree.nodes[tree.nodes.length - 1]?.key ?? 50;
    setFrames(hasFrames(tree, k));
  };

  return (
    <article className="topic">
      <TopicHead topic={topic} />

      <section className="stage card">
        <div className={`note ${frame.result === true ? "good" : frame.result === false ? "bad" : ""}`} aria-live="polite">{frame.note}</div>
        <div className="tree-wrap"><TreeView frame={frame} /></div>
        {frame.out && <div className="out-row">Output: {frame.out.length ? frame.out.join("  ") : "…"}</div>}
        <div className="op-buttons row">
          <div className="input-row" style={{ maxWidth: 180 }}>
            <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="key (1–99)" inputMode="numeric" aria-label="Key"
              onKeyDown={(e) => e.key === "Enter" && insert()} />
          </div>
          <button className="btn gold" onClick={insert}>insert()</button>
          <button className="btn" onClick={search}>has()</button>
          <button className="btn ghost" onClick={() => setFrames(inorderFrames(tree))}>inorder()</button>
        </div>
        <Controls {...player} />
        <div className="stats"><span><b>{tree.nodes.length}</b> keys</span><span><b>{depth(tree)}</b> levels</span></div>
      </section>

      <div className="topic-grid">
        <section className="card">
          <h2>Start a new tree</h2>
          <div className="presets column">
            <button className="chip" onClick={() => start(BOOK_KEYS, "The book's example tree: balanced, 3 levels for 7 keys.")}>Book example (balanced)</button>
            <button className="chip" onClick={() => { const ks = new Set<number>(); while (ks.size < 9) ks.add(1 + Math.floor(Math.random() * 99)); start([...ks], "9 random keys: usually quite bushy, so searches stay short."); }}>9 random keys</button>
            <button className="chip" onClick={() => start([10, 20, 30, 40, 50, 60, 70], "Sorted keys: every key goes right. The tree is a line, so search is O(n). That's the trap!")}>Sorted keys (the trap)</button>
            <button className="chip" onClick={() => setFrames([{ tree: { nodes: [] }, line: 6, path: [], note: "An empty tree: root is null. Insert a key." }])}>Empty tree</button>
          </div>
        </section>
        <section className="card code-card">
          <h2>The code</h2>
          <CodePanel lines={BST_CODE} active={frame.line} file="bst.js" />
        </section>
        <section className="card">
          <h2>Big-O</h2>
          <BigOTable rows={topic.bigO} />
          <Trap text={topic.trap} />
        </section>
      </div>

      <BookBox topic={topic} />
    </article>
  );
}
