import { useState } from "react";
import { GROWTHS, formatSteps } from "../algo/bigo";
import { BigO, BookBox } from "../components/parts";
import type { Topic } from "../topics";

const W = 640, H = 300, PAD = 36, RIGHT = 104, CHART_N = 20;

/** Line chart of each growth function for n = 1 … 20, on one scale. */
function Chart() {
  const yMax = CHART_N * CHART_N;
  const x = (n: number) => PAD + ((n - 1) / (CHART_N - 1)) * (W - PAD - RIGHT);
  const y = (v: number) => H - PAD - (Math.min(v, yMax) / yMax) * (H - PAD * 2);
  const labelY: number[] = [];
  GROWTHS.forEach((g, i) => {
    const want = y(g.steps(CHART_N)) + 4;
    labelY[i] = i === 0 ? want : Math.min(want, labelY[i - 1] - 15);
  });
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Line chart: O(n²) grows far faster than the others">
      {[0, 100, 200, 300, 400].map((v) => (
        <g key={v}><line className="grid" x1={PAD} x2={W - RIGHT} y1={y(v)} y2={y(v)} /><text className="tick" x={PAD - 6} y={y(v) + 4} textAnchor="end">{v}</text></g>
      ))}
      {[1, 5, 10, 15, 20].map((n) => <text key={n} className="tick" x={x(n)} y={H - PAD + 18} textAnchor="middle">{n}</text>)}
      <text className="tick" x={W - RIGHT} y={H - 6} textAnchor="end">n (input size)</text>
      {GROWTHS.map((g, i) => {
        const pts = Array.from({ length: CHART_N }, (_, k) => `${x(k + 1)},${y(g.steps(k + 1))}`).join(" ");
        return (
          <g key={g.id} className={`curve b${g.level}`}>
            <polyline points={pts} />
            <text x={x(CHART_N) + 8} y={labelY[i]}>{g.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function BigOPage({ topic }: { topic: Topic }) {
  const [power, setPower] = useState(2); // n = 10^power
  const n = Math.round(10 ** power);
  const values = GROWTHS.map((g) => g.steps(n));
  const maxLog = Math.log10(Math.max(...values));
  return (
    <article className="topic">
      <header className="topic-head">
        <span className="kicker">{topic.group} · Short #{topic.short}</span>
        <h1>Big-O <em>visualized</em></h1>
        <p className="lead">{topic.what}</p>
      </header>

      <section className="card stage">
        <h2>How fast does the work grow?</h2>
        <p className="muted">Each line is the number of steps for an input of n items, from 1 to {CHART_N}. Watch O(n²) shoot up.</p>
        <Chart />
      </section>

      <section className="card">
        <h2>Now make n bigger</h2>
        <label className="field big">
          <span>n = <b>{formatSteps(n)}</b> items</span>
          <input type="range" min={1} max={6} step={0.25} value={power} onChange={(e) => setPower(Number(e.target.value))} aria-label="Input size n" />
        </label>
        <div className="growth">
          {GROWTHS.map((g, i) => {
            const v = values[i];
            const width = maxLog <= 0 ? 4 : Math.max(2, (Math.log10(Math.max(v, 1)) / maxLog) * 100);
            return (
              <div className="g-row" key={g.id}>
                <span className="g-label"><BigO value={g.label} level={g.level} /><small>{g.example}</small></span>
                <div className="g-bar"><div className={`g-fill b${g.level}`} style={{ width: `${width}%` }} /></div>
                <span className="g-val">{formatSteps(v)}</span>
              </div>
            );
          })}
        </div>
        <p className="muted small">Bars use a log scale so all five fit. At n = 1,000,000, O(log n) needs about 20 steps while O(n²) needs a trillion.</p>
      </section>

      <section className="card">
        <h2>The five you'll see most</h2>
        <ul className="rules">
          <li><BigO value="O(1)" level={1} /> Constant: same work for any n.</li>
          <li><BigO value="O(log n)" level={2} /> Logarithmic: double n, add one step.</li>
          <li><BigO value="O(n)" level={3} /> Linear: double n, double the work.</li>
          <li><BigO value="O(n log n)" level={4} /> A little more than linear: good sorting.</li>
          <li><BigO value="O(n²)" level={5} /> Quadratic: double n, four times the work.</li>
        </ul>
      </section>

      <BookBox topic={topic} />
    </article>
  );
}
