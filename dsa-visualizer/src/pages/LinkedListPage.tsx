import { useState } from "react";
import { LIST_CODE, findFrames, prependFrames, removeFirstFrames, type ListFrame } from "../algo/structures";
import { usePlayer } from "../components/usePlayer";
import { BigOTable, BookBox, CodePanel, Controls, TopicHead, Trap } from "../components/parts";
import type { Topic } from "../topics";

const MAX_NODES = 8;

function Chain({ frame }: { frame: ListFrame }) {
  return (
    <div className="chain" role="img" aria-label={`Linked list: head → ${frame.nodes.join(" → ")} → null`}>
      <span className="head-ptr">head</span>
      <span className="arrow" />
      {frame.incoming !== undefined && (
        <>
          <div className="node incoming"><span className="v">{frame.incoming}</span><span className="nx">next</span></div>
          <span className="arrow dashed" />
        </>
      )}
      {frame.nodes.map((v, k) => (
        <div key={`${k}-${v}`} className="node-wrap">
          <div className={`node ${frame.cur === k ? "cur" : ""} ${frame.found === k ? "found" : ""}`}>
            <span className="v">{v}</span>
            <span className="nx">next</span>
            {frame.cur === k && <b className="tag mid">node</b>}
          </div>
          <span className="arrow" />
        </div>
      ))}
      <span className="null">null</span>
      {frame.removed !== undefined && <div className="node removed"><span className="v">{frame.removed}</span><span className="nx">unlinked</span></div>}
    </div>
  );
}

export default function LinkedListPage({ topic }: { topic: Topic }) {
  const [frames, setFrames] = useState<ListFrame[]>([{ nodes: [1, 2, 3], line: 9, note: "A list of three nodes. The list only knows its head; each node knows the next one." }]);
  const [value, setValue] = useState("");
  const player = usePlayer(frames.length, frames, true);
  const frame = frames[Math.min(player.index, frames.length - 1)];
  const nodes = frames[frames.length - 1].nodes;
  const num = () => {
    const n = Number(value);
    return Number.isInteger(n) && n >= 0 && n <= 99 ? n : undefined;
  };

  const prepend = () => {
    if (nodes.length >= MAX_NODES) return setFrames([{ nodes, line: 11, note: `That's ${MAX_NODES} nodes, enough for this demo. Try removeFirst().` }]);
    const v = num() ?? Math.floor(Math.random() * 99) + 1;
    setFrames(prependFrames(nodes, v));
    setValue("");
  };
  const find = () => {
    const v = num() ?? nodes[nodes.length - 1] ?? 1;
    setFrames(findFrames(nodes, v));
  };

  return (
    <article className="topic">
      <TopicHead topic={topic} />

      <section className="stage card">
        <div className="note" aria-live="polite">{frame.note}</div>
        <Chain frame={frame} />
        <div className="op-buttons row">
          <div className="input-row" style={{ maxWidth: 200 }}>
            <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="value (0–99)" inputMode="numeric" aria-label="Value" />
          </div>
          <button className="btn gold" onClick={prepend}>prepend()</button>
          <button className="btn" onClick={find}>find()</button>
          <button className="btn ghost" onClick={() => setFrames(removeFirstFrames(nodes))}>removeFirst()</button>
        </div>
        <p className="muted small">Leave the value empty to prepend a random number, or to find the last node (the slowest case).</p>
        <Controls {...player} />
        <div className="stats"><span><b>{frame.nodes.length}</b> nodes (size)</span></div>
      </section>

      <div className="topic-grid">
        <section className="card code-card" style={{ gridColumn: "1 / -1" }}>
          <h2>The code</h2>
          <CodePanel lines={LIST_CODE} active={frame.line} file="singly-linked-list.js" />
        </section>
        <section className="card" style={{ gridColumn: "1 / -1" }}>
          <h2>Big-O</h2>
          <BigOTable rows={topic.bigO} />
          <Trap text={topic.trap} />
        </section>
      </div>

      <BookBox topic={topic} />
    </article>
  );
}
