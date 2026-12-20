import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, SkipForward, Youtube } from "lucide-react";
import type { SortFrame } from "../algo/sorts";
import { BOOK_URL, PLAYLIST_URL, SAMPLE_URL, shortUrl, type BigORow, type Topic } from "../topics";

/** A coloured Big-O badge, like the ones in the book. */
export function BigO({ value, level }: { value: string; level: number }) {
  return <span className={`bo b${level}`}>{value}</span>;
}

export function BigOTable({ rows }: { rows: BigORow[] }) {
  return (
    <table className="bigo">
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <td>{r.label}</td>
            <td><BigO value={r.value} level={r.level} /></td>
            <td className="muted">{r.note ?? ""}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The array as bars. Colours: comparing, swapping/writing, pivot or minimum, sorted, outside the range. */
export function Bars({ frame }: { frame: SortFrame }) {
  const max = Math.max(...frame.a, 1);
  const showValues = frame.a.length <= 20;
  const state = (i: number) => {
    if (frame.swap?.includes(i)) return "swap";
    if (frame.compare?.includes(i)) return "compare";
    if (frame.pivot === i) return "pivot";
    if (frame.sorted.includes(i)) return "sorted";
    if (frame.range && (i < frame.range[0] || i > frame.range[1])) return "out";
    return "";
  };
  return (
    <div className="bars-wrap">
      {frame.held && (
        <div className="held" style={{ left: `calc(${(frame.held.gap + 0.5) / frame.a.length} * 100%)` }}>
          <span>x = {frame.held.value}</span>
        </div>
      )}
      <div className="bars" role="img" aria-label={`Array: ${frame.a.join(", ")}`}>
        {frame.a.map((v, i) => (
          <div key={i} className={`bar ${state(i)} ${frame.held && frame.held.gap === i ? "gap" : ""}`}>
            <div className="fill" style={{ height: `${Math.max(6, (v / max) * 100)}%` }}>
              {showValues && <span className="val">{v}</span>}
            </div>
            <span className="idx">{i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Legend({ pivotLabel }: { pivotLabel?: string }) {
  return (
    <div className="legend">
      <span><i className="compare" /> Comparing</span>
      <span><i className="swap" /> Swapping / writing</span>
      {pivotLabel && <span><i className="pivot" /> {pivotLabel}</span>}
      <span><i className="sorted" /> In its final place</span>
    </div>
  );
}

/** The algorithm's code with the running line highlighted. */
export function CodePanel({ lines, active, file }: { lines: string[]; active: number; file: string }) {
  return (
    <figure className="code">
      <figcaption>{file}</figcaption>
      <pre>
        {lines.map((line, i) => (
          <div key={i} className={`ln ${i + 1 === active ? "on" : ""}`}>
            <span className="no">{i + 1}</span>
            <code>{highlight(line)}</code>
          </div>
        ))}
      </pre>
    </figure>
  );
}

const KEYWORDS = /\b(function|for|let|const|if|while|return|break|true|false)\b/g;
function highlight(line: string) {
  const comment = line.indexOf("//");
  const code = comment >= 0 ? line.slice(0, comment) : line;
  const parts: (string | JSX.Element)[] = [];
  let last = 0;
  for (const m of code.matchAll(KEYWORDS)) {
    parts.push(code.slice(last, m.index));
    parts.push(<b key={m.index} className="kw">{m[0]}</b>);
    last = (m.index ?? 0) + m[0].length;
  }
  parts.push(code.slice(last));
  if (comment >= 0) parts.push(<i key="c" className="com">{line.slice(comment)}</i>);
  return parts;
}

export function Controls(p: {
  playing: boolean; index: number; last: number; speed: number;
  toggle: () => void; next: () => void; prev: () => void; reset: () => void; end: () => void; setSpeed: (s: number) => void;
}) {
  return (
    <div className="controls">
      <button className="btn icon" onClick={p.reset} disabled={p.index === 0} aria-label="Back to the start" title="Back to the start"><RotateCcw size={18} /></button>
      <button className="btn icon" onClick={p.prev} disabled={p.index === 0} aria-label="Step back" title="Step back (←)"><ChevronLeft size={20} /></button>
      <button className="btn play" onClick={p.toggle} aria-label={p.playing ? "Pause" : "Play"} title="Play / pause (space)">
        {p.playing ? <Pause size={18} /> : <Play size={18} />} {p.playing ? "Pause" : p.index >= p.last && p.last > 0 ? "Replay" : "Play"}
      </button>
      <button className="btn icon" onClick={p.next} disabled={p.index >= p.last} aria-label="Step forward" title="Step forward (→)"><ChevronRight size={20} /></button>
      <button className="btn icon" onClick={p.end} disabled={p.index >= p.last} aria-label="Skip to the end" title="Skip to the end"><SkipForward size={18} /></button>
      <label className="speed">
        Speed
        <input type="range" min={1} max={5} value={p.speed} onChange={(e) => p.setSpeed(Number(e.target.value))} aria-label="Speed" />
      </label>
      <span className="step-count">Step {p.index + 1} / {p.last + 1}</span>
    </div>
  );
}

/** "Learn more" box: the book and the matching Short. Without a topic it describes the whole book. */
export function BookBox({ topic }: { topic?: Pick<Topic, "name" | "short" | "bookPage" | "video"> }) {
  return (
    <aside className="book-box">
      <img src={`${import.meta.env.BASE_URL}dsa-book.jpg`} alt="Data Structures & Algorithms, Visually book cover" width={120} height={170} loading="lazy" />
      <div>
        <span className="kicker">From the book</span>
        <h3>{topic ? `Learn ${topic.name} properly` : "Go deeper with the book"}</h3>
        <p>
          {topic ? <>Page {topic.bookPage} of </> : null}<b>Data Structures &amp; Algorithms, Visually</b>{" "}
          {topic ? "covers" : "gives every topic one clear page:"} when to use it, the measured Big-O, interview traps and runnable JavaScript.
          46 pages, 12 structures, 25 algorithms and 20 interview questions.
        </p>
        <div className="row">
          <a className="btn gold" href={BOOK_URL} target="_blank" rel="noopener">Get the book · $15 <ArrowUpRight size={15} /></a>
          <a className="btn ghost" href={SAMPLE_URL} target="_blank" rel="noopener">Free sample</a>
          {topic?.video ? (
            <a className="btn ghost" href={shortUrl(topic.video)} target="_blank" rel="noopener"><Youtube size={16} /> Watch the Short</a>
          ) : (
            <a className="btn ghost" href={PLAYLIST_URL} target="_blank" rel="noopener"><Youtube size={16} /> DSA playlist</a>
          )}
        </div>
      </div>
    </aside>
  );
}

/** Page heading: group, Short number, name and the book's one-paragraph explanation. */
export function TopicHead({ topic }: { topic: Pick<Topic, "group" | "short" | "name" | "what" | "bookPage" | "video"> }) {
  return (
    <header className="topic-head">
      <span className="kicker">{topic.group} · {topic.video ? `Short #${topic.short}` : `Book page ${topic.bookPage}`}</span>
      <h1>{topic.name} <em>visualized</em></h1>
      <p className="lead">{topic.what}</p>
    </header>
  );
}

export function Trap({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="trap">
      <h3>Common trap</h3>
      <p>{text}</p>
    </div>
  );
}
