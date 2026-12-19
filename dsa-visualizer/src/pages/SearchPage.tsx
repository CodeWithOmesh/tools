import { useMemo, useState } from "react";
import { Shuffle } from "lucide-react";
import { SEARCH_CODE, binarySearchFrames, linearSearchFrames, makeSortedList, type SearchFrame } from "../algo/search";
import { usePlayer } from "../components/usePlayer";
import { BigOTable, BookBox, CodePanel, Controls, TopicHead, Trap } from "../components/parts";
import type { Topic } from "../topics";

type Mode = "binary" | "linear";

function Cells({ arr, frame, mode }: { arr: number[]; frame: SearchFrame; mode: Mode }) {
  return (
    <div className="cells" role="img" aria-label={`Sorted list: ${arr.join(", ")}`}>
      {arr.map((v, k) => {
        const cls = [
          "cell",
          frame.found === k ? "found" : "",
          frame.mid === k || (mode === "linear" && frame.i === k && frame.found === undefined) ? "look" : "",
          frame.out.includes(k) ? "out" : "",
        ].join(" ");
        const tags = [frame.lo === k && "lo", frame.mid === k && "mid", frame.hi === k && "hi", mode === "linear" && frame.i === k && "i"].filter(Boolean) as string[];
        return (
          <div key={k} className={cls}>
            <span className="v">{v}</span>
            <span className="k">{k}</span>
            <span className="tags">{tags.map((t) => <b key={t} className={`tag ${t}`}>{t}</b>)}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function SearchPage({ topic }: { topic: Topic }) {
  const [mode, setMode] = useState<Mode>("binary");
  const [size, setSize] = useState(15);
  const [arr, setArr] = useState(() => makeSortedList(15));
  const [target, setTarget] = useState(() => arr[Math.floor(arr.length * 0.7)]);
  const [text, setText] = useState("");
  const frames = useMemo(() => (mode === "binary" ? binarySearchFrames(arr, target) : linearSearchFrames(arr, target)), [mode, arr, target]);
  const other = useMemo(() => (mode === "binary" ? linearSearchFrames(arr, target) : binarySearchFrames(arr, target)), [mode, arr, target]);
  const player = usePlayer(frames.length, frames);
  const frame = frames[Math.min(player.index, frames.length - 1)];
  const done = player.index >= player.last;

  const newList = (n = size) => {
    const list = makeSortedList(n);
    setArr(list);
    setTarget(list[Math.floor(Math.random() * list.length)]);
  };
  const missing = () => {
    let t = 1 + Math.floor(Math.random() * 99);
    while (arr.includes(t)) t = 1 + Math.floor(Math.random() * 99);
    setTarget(t);
  };
  const looks = (f: SearchFrame[]) => f[f.length - 1].looks;

  return (
    <article className="topic">
      <TopicHead topic={topic} />

      <section className="stage card">
        <div className="mode-tabs" role="tablist">
          <button role="tab" aria-selected={mode === "binary"} className={`chip ${mode === "binary" ? "on" : ""}`} onClick={() => setMode("binary")}>Binary search</button>
          <button role="tab" aria-selected={mode === "linear"} className={`chip ${mode === "linear" ? "on" : ""}`} onClick={() => setMode("linear")}>Linear search</button>
          <span className="target-pill">Target: <b>{target}</b></span>
        </div>
        <div className="note" aria-live="polite">{frame.note}</div>
        <Cells arr={arr} frame={frame} mode={mode} />
        <div className="legend">
          <span><i className="compare" /> Looking at</span>
          <span><i className="out" /> Ruled out</span>
          <span><i className="sorted" /> Found</span>
        </div>
        <Controls {...player} />
        <div className="stats">
          <span><b>{frame.looks}</b> looks so far</span>
          {done && <span className="versus">{mode === "binary" ? "Linear search" : "Binary search"} would need <b>{looks(other)}</b> looks</span>}
        </div>
      </section>

      <div className="topic-grid">
        <section className="card">
          <h2>Choose what to find</h2>
          <div className="presets">
            {[arr[0], arr[Math.floor(arr.length / 2)], arr[arr.length - 1]].map((v, k) => (
              <button key={k} className={`chip ${v === target ? "on" : ""}`} onClick={() => setTarget(v)}>{["First", "Middle", "Last"][k]} ({v})</button>
            ))}
            <button className="chip" onClick={missing}>Not in the list</button>
          </div>
          <label className="field">
            <span>Or type a target (1–99)</span>
            <div className="input-row">
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder={String(target)} inputMode="numeric"
                onKeyDown={(e) => { if (e.key === "Enter") { const t = Number(text); if (Number.isInteger(t) && t >= 1 && t <= 99) setTarget(t); } }} />
              <button className="btn gold" onClick={() => { const t = Number(text); if (Number.isInteger(t) && t >= 1 && t <= 99) setTarget(t); }}>Find</button>
            </div>
          </label>
          <label className="field">
            <span>List size: {size}</span>
            <input type="range" min={7} max={31} value={size} onChange={(e) => { const n = Number(e.target.value); setSize(n); newList(n); }} />
          </label>
          <button className="btn ghost wide" onClick={() => newList()}><Shuffle size={16} /> New sorted list</button>
        </section>

        <section className="card code-card">
          <h2>The code</h2>
          <CodePanel lines={SEARCH_CODE[mode]} active={frame.line} file={mode === "binary" ? "binary-search.js" : "linear-search.js"} />
        </section>

        <section className="card">
          <h2>Big-O</h2>
          <BigOTable rows={mode === "binary" ? topic.bigO : LINEAR_BIGO} />
          <Trap text={mode === "binary" ? topic.trap : LINEAR_TRAP} />
        </section>
      </div>

      <BookBox topic={topic} />
    </article>
  );
}

const LINEAR_BIGO = [
  { label: "Best case (first item)", value: "O(1)", level: 1 as const },
  { label: "Average (random target)", value: "O(n)", level: 3 as const },
  { label: "Worst case (not there)", value: "O(n)", level: 3 as const },
];
const LINEAR_TRAP = "Searching inside a loop: for each item, includes on another array is O(n²). Put the other array in a Set first.";
