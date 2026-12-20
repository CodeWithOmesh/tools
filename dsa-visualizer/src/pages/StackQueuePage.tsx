import { useMemo, useState } from "react";
import { DEQUE_CODE, STACK_CODE, bracketFrames, dequeOp, emptyDeque, type DequeOp, type DequeState } from "../algo/structures";
import { usePlayer } from "../components/usePlayer";
import { BigOTable, BookBox, CodePanel, Controls, TopicHead, Trap } from "../components/parts";
import type { BigORow, Topic } from "../topics";

const NAMES = ["Amaya", "Ravi", "Nimal", "Sara", "Kavi", "Dilan", "Isha", "Tharu", "Mali", "Ruwan"];
const PLATES = ["Plate 1", "Plate 2", "Plate 3", "Plate 4", "Plate 5", "Plate 6", "Plate 7", "Plate 8"];
const MAX = 8;

function StackPile({ items, highlightTop, label = "top" }: { items: string[]; highlightTop?: boolean; label?: string }) {
  return (
    <div className="pile" role="img" aria-label={`Stack, bottom to top: ${items.join(", ") || "empty"}`}>
      {items.length === 0 && <div className="pile-empty">empty</div>}
      {items.map((v, k) => (
        <div key={`${k}-${v}`} className={`plate ${k === items.length - 1 && highlightTop ? "top" : ""}`}>
          <span>{v}</span>
          {k === items.length - 1 && <b className="tag top-tag">{label}</b>}
        </div>
      ))}
      <div className="pile-base" />
    </div>
  );
}

function StackPart({ topic }: { topic: Topic }) {
  const [items, setItems] = useState<string[]>(["Plate 1", "Plate 2"]);
  const [next, setNext] = useState(3);
  const [msg, setMsg] = useState<{ line: number; note: string }>({ line: 1, note: "A pile of plates: you can only add or take the one on top." });
  const [text, setText] = useState("{[()()]}");
  const frames = useMemo(() => bracketFrames(text.slice(0, 40)), [text]);
  const player = usePlayer(frames.length, frames);
  const f = frames[Math.min(player.index, frames.length - 1)];
  const showBrackets = player.index > 0;

  const push = () => {
    if (items.length >= MAX) return setMsg({ line: 3, note: "The pile is full for this demo. Pop a plate first." });
    const v = PLATES[(next - 1) % PLATES.length];
    setItems([...items, v]); setNext(next + 1);
    setMsg({ line: 3, note: `push(${v}): it goes on top. O(1).` });
  };
  const pop = () => {
    if (!items.length) return setMsg({ line: 4, note: "pop() on an empty stack returns undefined. Always check isEmpty() first!" });
    setItems(items.slice(0, -1));
    setMsg({ line: 4, note: `pop() takes the top plate, ${items[items.length - 1]}. Last in, first out. O(1).` });
  };
  const peek = () => setMsg({ line: 5, note: items.length ? `peek() looks at the top (${items[items.length - 1]}) without removing it.` : "peek() on an empty stack returns undefined." });

  return (
    <>
      <section className="stage card">
        <div className="note" aria-live="polite">{msg.note}</div>
        <div className="stack-stage">
          <StackPile items={items} highlightTop />
          <div className="op-buttons">
            <button className="btn gold" onClick={push}>push()</button>
            <button className="btn" onClick={pop}>pop()</button>
            <button className="btn ghost" onClick={peek}>peek()</button>
            <span className="muted">{items.length} item{items.length === 1 ? "" : "s"}</span>
          </div>
        </div>
      </section>

      <section className="card stage">
        <h2>Try it: are the brackets balanced?</h2>
        <p className="muted">The book's classic stack example. Press Play and watch the stack.</p>
        <div className="presets">
          {["{[()()]}", "([)]", "((", "f(x[1]) + {y}"].map((t) => (
            <button key={t} className={`chip mono ${t === text ? "on" : ""}`} onClick={() => setText(t)}>{t}</button>
          ))}
        </div>
        <div className="input-row" style={{ marginBottom: 16 }}>
          <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Text to check" maxLength={40} />
        </div>
        <div className="chars" aria-hidden="true">
          {[...text.slice(0, 40)].map((ch, k) => <span key={k} className={`ch ${showBrackets && f.pos === k ? "on" : ""} ${showBrackets && f.pos !== undefined && k < f.pos ? "done" : ""}`}>{ch === " " ? "\u00a0" : ch}</span>)}
        </div>
        <div className={`note ${f.result === true ? "good" : f.result === false ? "bad" : ""}`} aria-live="polite">{f.note}</div>
        <div className="stack-stage small"><StackPile items={f.stack} highlightTop /></div>
        <Controls {...player} />
      </section>

      <div className="topic-grid">
        <section className="card code-card" style={{ gridColumn: "1 / -1" }}>
          <h2>The code</h2>
          <CodePanel lines={STACK_CODE} active={showBrackets ? f.line : msg.line} file="stack.js" />
        </section>
        <section className="card" style={{ gridColumn: "1 / -1" }}>
          <h2>Big-O</h2>
          <BigOTable rows={topic.bigO} />
          <Trap text={topic.trap} />
        </section>
      </div>
    </>
  );
}

const QUEUE_BIGO: BigORow[] = [
  { label: "pushBack / pushFront", value: "O(1)", level: 1 },
  { label: "popFront / popBack", value: "O(1)", level: 1 },
  { label: "array.shift() as a queue (the trap)", value: "O(n)", level: 3, note: "shifts every item" },
];
const QUEUE_TRAP = "Using an array with shift() as a queue. Each shift moves every item: O(n). Fine for 10 items, slow for 100,000. Use head/tail indexes like this class.";

function QueuePart() {
  const [state, setState] = useState<DequeState>(() => ["Amaya", "Ravi"].reduce((s, n) => dequeOp(s, "pushBack", n).state, emptyDeque()));
  const [next, setNext] = useState(2);
  const [msg, setMsg] = useState<{ line: number; note: string }>({ line: 3, note: "A line at a counter: join at the back, leave from the front (first in, first out)." });
  const [left, setLeft] = useState<string[]>([]);

  const run = (op: DequeOp) => {
    if (op.startsWith("push") && state.items.length >= MAX) return setMsg({ line: 5, note: "The line is full for this demo. Serve someone first." });
    const name = NAMES[next % NAMES.length];
    const r = dequeOp(state, op, op === "pushFront" ? "VIP" : name);
    if (op === "pushBack") setNext(next + 1);
    if (r.removed) setLeft([r.removed, ...left].slice(0, 4));
    setState(r.state);
    setMsg({ line: r.line, note: r.note });
  };

  const slots = state.items.map((v, k) => ({ v, slot: state.head + k }));
  return (
    <>
      <section className="stage card">
        <div className="note" aria-live="polite">{msg.note}</div>
        <div className="queue-stage">
          <span className="end-label">front<br />(leave)</span>
          <div className="queue" role="img" aria-label={`Queue, front to back: ${state.items.join(", ") || "empty"}`}>
            {slots.length === 0 && <div className="pile-empty">empty</div>}
            {slots.map(({ v, slot }, k) => (
              <div key={`${slot}-${v}`} className={`person ${k === 0 ? "front" : ""} ${k === slots.length - 1 ? "back" : ""}`}>
                <span className="v">{v}</span>
                <span className="k">slot {slot}</span>
                <span className="tags">{k === 0 && <b className="tag lo">head</b>}</span>
              </div>
            ))}
          </div>
          <span className="end-label">back<br />(join)</span>
        </div>
        <div className="stats"><span><b>{state.head}</b> head</span><span><b>{state.tail}</b> tail</span><span><b>{state.tail - state.head}</b> size = tail − head</span>{left.length > 0 && <span>Served: {left.join(", ")}</span>}</div>
        <div className="op-buttons row">
          <button className="btn gold" onClick={() => run("pushBack")}>pushBack() · join</button>
          <button className="btn" onClick={() => run("popFront")}>popFront() · serve</button>
          <button className="btn ghost" onClick={() => run("pushFront")}>pushFront("VIP")</button>
          <button className="btn ghost" onClick={() => run("popBack")}>popBack()</button>
        </div>
      </section>
      <div className="topic-grid">
        <section className="card code-card" style={{ gridColumn: "1 / -1" }}>
          <h2>The code</h2>
          <CodePanel lines={DEQUE_CODE} active={msg.line} file="deque.js" />
        </section>
        <section className="card" style={{ gridColumn: "1 / -1" }}>
          <h2>Big-O</h2>
          <BigOTable rows={QUEUE_BIGO} />
          <Trap text={QUEUE_TRAP} />
        </section>
      </div>
    </>
  );
}

export default function StackQueuePage({ topic }: { topic: Topic }) {
  const [tab, setTab] = useState<"stack" | "queue">("stack");
  return (
    <article className="topic">
      <TopicHead topic={topic} />
      <div className="mode-tabs big" role="tablist">
        <button role="tab" aria-selected={tab === "stack"} className={`chip ${tab === "stack" ? "on" : ""}`} onClick={() => setTab("stack")}>Stack · last in, first out</button>
        <button role="tab" aria-selected={tab === "queue"} className={`chip ${tab === "queue" ? "on" : ""}`} onClick={() => setTab("queue")}>Queue &amp; deque · first in, first out</button>
      </div>
      {tab === "stack" ? <StackPart topic={topic} /> : <QueuePart />}
      <BookBox topic={tab === "stack" ? topic : { name: "Queues & Deques", short: 6, bookPage: 8, video: "BcdNK2lN72U" }} />
    </article>
  );
}
