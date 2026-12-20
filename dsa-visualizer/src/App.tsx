import { useEffect } from "react";
import { Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { ArrowUpRight, House } from "lucide-react";
import Home from "./pages/Home";
import SortPage from "./pages/SortPage";
import BigOPage from "./pages/BigOPage";
import SearchPage from "./pages/SearchPage";
import StackQueuePage from "./pages/StackQueuePage";
import LinkedListPage from "./pages/LinkedListPage";
import BstPage from "./pages/BstPage";
import GraphPage from "./pages/GraphPage";
import type { Topic } from "./topics";
import { HOME_META, LIVE_TOPICS, SITE_URL } from "./topics";

/** The page component for each topic that is not a sort. */
const PAGES: Record<string, (props: { topic: Topic }) => JSX.Element> = {
  "big-o": BigOPage,
  "binary-search": SearchPage,
  "stack-queue": StackQueuePage,
  "linked-list": LinkedListPage,
  "binary-search-tree": BstPage,
  "bfs-dfs": GraphPage,
};

function setMeta(selector: string, attribute: string, value: string) {
  document.querySelector(selector)?.setAttribute(attribute, value);
}

/** Keeps the tab title, description and canonical URL in sync with the current topic. */
function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const topic = LIVE_TOPICS.find((t) => pathname === `/${t.path}`);
    const title = topic?.title ?? HOME_META.title;
    const description = topic?.description ?? HOME_META.description;
    const url = topic ? `${SITE_URL}/${topic.path}` : `${SITE_URL}/`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    window.scrollTo({ top: 0 });
  }, [pathname]);
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="https://codewithomesh.com">
        <img className="brand-mark" src={`${import.meta.env.BASE_URL}logo-icon.svg`} alt="" width={40} height={40} />
        <span className="brand-name">
          Code with <b>Omesh</b>
          <small>LEARN DSA</small>
        </span>
      </a>
      <div className="header-right">
        <span className="free-pill"><i /> Free</span>
        <a href="https://codewithomesh.com/tools/" className="header-link">More tools <ArrowUpRight size={15} /></a>
      </div>
    </header>
  );
}

function TopicNav() {
  return (
    <nav className="tool-nav" aria-label="Topics">
      <NavLink to="/" end className="tool-tab"><House size={16} /> All topics</NavLink>
      {LIVE_TOPICS.map((t) => (
        <NavLink key={t.path} to={`/${t.path}`} className="tool-tab">{t.name}</NavLink>
      ))}
    </nav>
  );
}

export default function App() {
  usePageMeta();
  return (
    <div className="app-shell">
      <Header />
      <TopicNav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {LIVE_TOPICS.map((t) => {
            const Page = PAGES[t.path];
            return <Route key={t.path} path={`/${t.path}`} element={t.sort ? <SortPage key={t.path} topic={t} /> : <Page topic={t} />} />;
          })}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Code with Omesh</span>
        <span>See it. Then code it.</span>
        <a href="https://codewithomesh.com">codewithomesh.com <ArrowUpRight size={13} /></a>
      </footer>
    </div>
  );
}
