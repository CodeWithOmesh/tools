import { useMemo, useState } from "react";
import { BFS_CODE, BOOK_GRAPH, DFS_CODE, POSITIONS, bfsFrames, dfsFrames, edgeId, type GraphFrame } from "../algo/graph";
import { usePlayer } from "../components/usePlayer";
import { BigOTable, BookBox, CodePanel, Controls, TopicHead, Trap } from "../components/parts";
import type { BigORow, Topic } from "../topics";

type Mode = "bfs" | "dfs";
const VERTICES = Object.keys(BOOK_GRAPH);
const EDGES = [...new Set(VERTICES.flatMap((a) => BOOK_GRAPH[a].map((b) => edgeId(a, b))))];

function GraphView({ frame, mode, start }: { frame: GraphFrame; mode: Mode; start: string }) {
  const seen = new Set(mode === "bfs" ? Object.keys(frame.dist ?? {}) : frame.visited);
  const done = new Set(frame.order);
  const tree = new Set(frame.tree);
  const looking = frame.v && frame.n ? edgeId(frame.v, frame.n) : undefined;
  return (
    <svg className="graph" viewBox="0 0 520 370" role="img" aria-label={`Graph with vertices ${VERTICES.join(", ")}`}>
      {EDGES.map((e) => {
        const [a, b] = e.split("-");
        return <line key={e} className={`gedge ${tree.has(e) ? "tree" : ""} ${looking === e ? "look" : ""}`} x1={POSITIONS[a].x} y1={POSITIONS[a].y} x2={POSITIONS[b].x} y2={POSITIONS[b].y} />;
      })}
      {VERTICES.map((v) => {
        const p = POSITIONS[v];
        const cls = ["gnode", seen.has(v) ? "seen" : "", done.has(v) ? "done" : "", frame.v === v ? "cur" : "", frame.n === v ? "nb" : "", v === start ? "start" : ""].join(" ");
        return (
          <g key={v} className={cls} transform={`translate(${p.x},${p.y})`}>
            <circle r={24} />
            <text dy="0.35em">{v}</text>
            {mode === "bfs" && frame.dist?.[v] !== undefined && <text className="dist" x={p.x < 200 ? -30 : 30} y={-18} textAnchor={p.x < 200 ? "end" : "start"}>d={frame.dist[v]}</text>}
            {mode === "dfs" && done.has(v) && <text className="dist" x={p.x < 200 ? -30 : 30} y={-18} textAnchor={p.x < 200 ? "end" : "start"}>#{frame.order.indexOf(v) + 1}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function Lane({ title, items, cursor, hint, reverse }: { title: string; items: string[]; cursor?: number; hint: string; reverse?: boolean }) {
  const shown = reverse ? [...items].reverse() : items;
  return (
    <div className="lane">
      <span className="lane-title">{title}</span>
      <div className="lane-items">
        {shown.length === 0 && <span className="muted">empty</span>}
        {shown.map((v, k) => {
          const real = reverse ? items.length - 1 - k : k;
          return <span key={`${v}-${k}`} className={`li ${cursor !== undefined && real < cursor ? "gone" : ""} ${cursor === real ? "head" : ""}`}>{v}</span>;
        })}
      </div>
      <span className="muted small-hint">{hint}</span>
    </div>
  );
}

const DFS_BIGO: BigORow[] = [
  { label: "dfs, recursive", value: "O(V + E)", level: 3 },
  { label: "dfsIterative", value: "O(V + E)", level: 3 },
];
const DFS_TRAP = "Forgetting the visited set on a graph with cycles: it loops forever. On very deep graphs the recursive version overflows the call stack: use an iterative one with your own stack.";
const DFS_WHAT = "Depth-first search follows one path as far as it can, then backs up to the last fork and tries the next branch. Recursion (or your own stack) remembers where to go back to.";

export default function GraphPage({ topic }: { topic: Topic }) {
  const [mode, setMode] = useState<Mode>("bfs");
  const [start, setStart] = useState("A");
  const frames = useMemo(() => (mode === "bfs" ? bfsFrames(BOOK_GRAPH, start) : dfsFrames(BOOK_GRAPH, start)), [mode, start]);
  const player = usePlayer(frames.length, frames);
  const frame = frames[Math.min(player.index, frames.length - 1)];

  return (
    <article className="topic">
      <TopicHead topic={{ ...topic, what: mode === "bfs" ? topic.what : DFS_WHAT, short: mode === "bfs" ? 29 : 30 }} />

      <section className="stage card">
        <div className="mode-tabs" role="tablist">
          <button role="tab" aria-selected={mode === "bfs"} className={`chip ${mode === "bfs" ? "on" : ""}`} onClick={() => setMode("bfs")}>BFS · breadth first</button>
          <button role="tab" aria-selected={mode === "dfs"} className={`chip ${mode === "dfs" ? "on" : ""}`} onClick={() => setMode("dfs")}>DFS · depth first</button>
          <span className="target-pill">Start at:
            {VERTICES.map((v) => <button key={v} className={`mini ${v === start ? "on" : ""}`} onClick={() => setStart(v)} aria-label={`Start at ${v}`}>{v}</button>)}
          </span>
        </div>
        <div className="note" aria-live="polite">{frame.note}</div>
        <div className="graph-layout">
          <GraphView frame={frame} mode={mode} start={start} />
          <div className="lanes">
            {mode === "bfs"
              ? <Lane title="Queue" items={frame.queue ?? []} cursor={frame.head} hint="Grey = already taken from the front (head index moves, nothing shifts)." />
              : <Lane title="Call stack" items={frame.stack ?? []} reverse hint="Top = the call running now. Finishing a call backs up to the one below." />}
            <Lane title="Visit order" items={frame.order} hint={mode === "bfs" ? "Nearest first: rings of distance." : "Deep first, then back up."} />
          </div>
        </div>
        <div className="legend">
          <span><i className="compare" /> Current vertex</span>
          <span><i className="swap" /> Neighbour being checked</span>
          <span><i className="sorted" /> Visited</span>
          <span><i className="tree-line" /> Edge used to reach a vertex</span>
        </div>
        <Controls {...player} />
      </section>

      <div className="topic-grid">
        <section className="card code-card" style={{ gridColumn: "1 / -1" }}>
          <h2>The code</h2>
          <CodePanel lines={mode === "bfs" ? BFS_CODE : DFS_CODE} active={frame.line} file={mode === "bfs" ? "bfs.js" : "dfs.js"} />
        </section>
        <section className="card" style={{ gridColumn: "1 / -1" }}>
          <h2>Big-O</h2>
          <BigOTable rows={mode === "bfs" ? topic.bigO : DFS_BIGO} />
          <Trap text={mode === "bfs" ? topic.trap : DFS_TRAP} />
        </section>
      </div>

      <BookBox topic={mode === "bfs" ? topic : { name: "Depth-First Search", short: 30, bookPage: 32 }} />
    </article>
  );
}
