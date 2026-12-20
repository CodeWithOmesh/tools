import { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { CODE, SORTS, makeList, parseNumbers, type Preset } from "../algo/sorts";
import { usePlayer } from "../components/usePlayer";
import { Bars, BigOTable, BookBox, CodePanel, Controls, Legend } from "../components/parts";
import type { Topic } from "../topics";

const PRESETS: [Preset, string][] = [["random", "Random"], ["nearly", "Nearly sorted"], ["reversed", "Reversed"], ["few", "Few unique"]];
const FILE: Record<string, string> = { bubble: "bubble-sort.js", selection: "selection-sort.js", insertion: "insertion-sort.js", merge: "merge-sort.js", quick: "quick-sort.js" };

export default function SortPage({ topic }: { topic: Topic }) {
  const id = topic.sort!;
  const [list, setList] = useState<number[]>(() => makeList(10, "random"));
  const [size, setSize] = useState(10);
  const [preset, setPreset] = useState<Preset>("random");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const frames = useMemo(() => SORTS[id](list), [id, list]);
  const player = usePlayer(frames.length, frames);
  const frame = frames[Math.min(player.index, frames.length - 1)];

  const newList = (p: Preset = preset, n: number = size) => {
    setPreset(p);
    setError("");
    setList(makeList(n, p));
  };
  const useMine = () => {
    const r = parseNumbers(text);
    if ("error" in r) { setError(r.error); return; }
    setError("");
    setSize(r.values.length);
    setList(r.values);
  };

  return (
    <article className="topic">
      <header className="topic-head">
        <span className="kicker">{topic.group} · Short #{topic.short}</span>
        <h1>{topic.name} <em>visualized</em></h1>
        <p className="lead">{topic.what}</p>
      </header>

      <section className="stage card">
        <div className="note" aria-live="polite">{frame.note}</div>
        <Bars frame={frame} />
        <Legend pivotLabel={id === "quick" ? "Pivot" : id === "selection" ? "Smallest so far" : undefined} />
        <Controls {...player} />
        <div className="stats">
          <span><b>{frame.comparisons}</b> comparisons</span>
          <span><b>{frame.writes}</b> writes</span>
          <span><b>{list.length}</b> items</span>
        </div>
      </section>

      <div className="topic-grid">
        <section className="card">
          <h2>Try your own list</h2>
          <div className="presets">
            {PRESETS.map(([p, label]) => (
              <button key={p} className={`chip ${p === preset ? "on" : ""}`} onClick={() => newList(p)}>{label}</button>
            ))}
          </div>
          <label className="field">
            <span>Items: {size}</span>
            <input type="range" min={5} max={20} value={size} onChange={(e) => { const n = Number(e.target.value); setSize(n); newList(preset, n); }} />
          </label>
          <button className="btn ghost wide" onClick={() => newList()}><Shuffle size={16} /> New {PRESETS.find((p) => p[0] === preset)![1].toLowerCase()} list</button>
          <label className="field">
            <span>Or type your numbers (1–99)</span>
            <div className="input-row">
              <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && useMine()} placeholder="5, 1, 4, 2, 8" inputMode="numeric" />
              <button className="btn gold" onClick={useMine}>Use</button>
            </div>
          </label>
          {error && <p className="error" role="alert">{error}</p>}
        </section>

        <section className="card code-card">
          <h2>The code</h2>
          <CodePanel lines={CODE[id]} active={frame.line} file={FILE[id]} />
        </section>

        <section className="card">
          <h2>Big-O</h2>
          <BigOTable rows={topic.bigO} />
          {topic.trap && (
            <div className="trap">
              <h3>Common trap</h3>
              <p>{topic.trap}</p>
            </div>
          )}
        </section>
      </div>

      <BookBox topic={topic} />
    </article>
  );
}
