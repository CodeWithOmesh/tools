import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BookBox } from "../components/parts";
import { TOPICS } from "../topics";

const GROUPS = ["Basics", "Sorting", "Searching", "Data structures", "Graphs"] as const;

export default function Home() {
  return (
    <div className="home">
      <header className="hero">
        <span className="kicker">Free · interactive · no sign-up</span>
        <h1>Data structures &amp; algorithms, <em>visualized</em></h1>
        <p className="lead">Watch each algorithm work step by step, with the code highlighted line by line. Pause, step back, and try your own numbers.</p>
        <Link className="btn gold big" to="/bubble-sort">Start with Bubble Sort <ArrowRight size={18} /></Link>
      </header>

      {GROUPS.map((group) => {
        const items = TOPICS.filter((t) => t.group === group);
        if (!items.length) return null;
        return (
          <section key={group} className="group">
            <h2>{group}</h2>
            <div className="topic-cards">
              {items.map((t) =>
                t.live ? (
                  <Link key={t.path} className="topic-card" to={`/${t.path}`}>
                    <span className="num">#{t.short}</span>
                    <h3>{t.name}</h3>
                    <p>{t.tagline}</p>
                    <span className="go">Visualize <ArrowRight size={15} /></span>
                  </Link>
                ) : (
                  <div key={t.path} className="topic-card soon" aria-disabled="true">
                    <span className="num">#{t.short}</span>
                    <h3>{t.name}</h3>
                    <p>{t.tagline}</p>
                    <span className="go">Coming soon</span>
                  </div>
                ),
              )}
            </div>
          </section>
        );
      })}

      <BookBox />
    </div>
  );
}
