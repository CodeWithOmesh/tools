import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Keyboard, MousePointerClick, PlayCircle } from "lucide-react";
import { BookBox } from "../components/parts";
import { HeroDemo } from "../components/HeroDemo";
import { Preview, type PreviewKind } from "../components/Previews";
import { LIVE_TOPICS, type Topic } from "../topics";

const FILTERS = ["All", "Sorting", "Data structures", "Searching", "Graphs", "Basics"] as const;
type Filter = (typeof FILTERS)[number];

const KIND: Record<string, PreviewKind> = {
  "big-o": "bigo", "bubble-sort": "sort", "selection-sort": "sort", "insertion-sort": "sort", "merge-sort": "sort", "quick-sort": "sort",
  "binary-search": "search", "stack-queue": "stack", "linked-list": "list", "binary-search-tree": "bst", "bfs-dfs": "graph",
};
const HUE: Record<string, string> = { "bubble-sort": "b5", "selection-sort": "b4", "insertion-sort": "b3", "merge-sort": "b2", "quick-sort": "b1" };

/** Adds .in to .reveal elements as they scroll into view (once). */
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".home .reveal")];
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function TopicCard({ t, k }: { t: Topic; k: number }) {
  return (
    <Link to={`/${t.path}`} className="card2" style={{ animationDelay: `${k * 50}ms` }}>
      <div className="card2-pic">
        <span className="gtag">{t.group}</span>
        <Preview kind={KIND[t.path]} hue={HUE[t.path]} />
      </div>
      <div className="card2-body">
        <h3>{t.name}</h3>
        <p>{t.tagline}</p>
        <span className="go">Visualize <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");
  useReveal();
  const shown = filter === "All" ? LIVE_TOPICS : LIVE_TOPICS.filter((t) => t.group === filter);
  const count = (f: Filter) => (f === "All" ? LIVE_TOPICS.length : LIVE_TOPICS.filter((t) => t.group === f).length);

  return (
    <div className="home">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>

      <header className="hero2">
        <div className="hero-copy">
          <span className="kicker">Free · interactive · no sign-up</span>
          <h1>See algorithms <em>think.</em></h1>
          <p className="lead">Data structures &amp; algorithms, visualized step by step, with the real code highlighted line by line. Pause, rewind, and try your own numbers.</p>
          <div className="hero-actions">
            <Link className="btn gold big" to="/bubble-sort">Start with Bubble Sort <ArrowRight size={18} /></Link>
            <a className="btn ghost big" href="#topics">Browse all {LIVE_TOPICS.length} topics</a>
          </div>
          <ul className="hero-facts">
            <li><b>{LIVE_TOPICS.length}</b> topics</li>
            <li><b>Real</b> JavaScript</li>
            <li><b>0</b> sign-ups</li>
          </ul>
        </div>
        <HeroDemo />
      </header>

      <section className="how reveal" aria-label="How it works">
        <div><PlayCircle size={22} /><b>Press play</b><span>Watch every comparison and swap.</span></div>
        <div><MousePointerClick size={22} /><b>Step through</b><span>Go forward and back at your pace.</span></div>
        <div><Code2 size={22} /><b>Follow the code</b><span>The running line lights up.</span></div>
        <div><Keyboard size={22} /><b>Use your data</b><span>Type your own numbers or keys.</span></div>
      </section>

      <section id="topics" className="topics">
        <div className="topics-head reveal">
          <div>
            <h2>Pick a topic</h2>
            <p>Every card is a live, step-by-step visualizer. Start anywhere.</p>
          </div>
        </div>
        <div className="filters" role="tablist" aria-label="Filter topics">
          {FILTERS.map((f) => (
            <button key={f} role="tab" aria-selected={f === filter} className={`chip ${f === filter ? "on" : ""}`} onClick={() => setFilter(f)}>
              {f}<b>{count(f)}</b>
            </button>
          ))}
        </div>
        {/* key={filter}: the grid remounts on every filter change, so the cards fade in again */}
        <div key={filter} className="cards2 filtered">
          {shown.map((t, k) => <TopicCard key={t.path} t={t} k={k} />)}
        </div>
      </section>

      <div className="reveal"><BookBox /></div>
    </div>
  );
}
