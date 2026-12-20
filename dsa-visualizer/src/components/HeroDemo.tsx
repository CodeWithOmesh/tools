import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SORTS, makeList, type SortId } from "../algo/sorts";
import { Bars } from "./parts";

const ORDER: { id: SortId; name: string; path: string; fn: string }[] = [
  { id: "bubble", name: "Bubble Sort", path: "bubble-sort", fn: "bubbleSort(list)" },
  { id: "insertion", name: "Insertion Sort", path: "insertion-sort", fn: "insertionSort(list)" },
  { id: "quick", name: "Quick Sort", path: "quick-sort", fn: "quickSort(list)" },
  { id: "merge", name: "Merge Sort", path: "merge-sort", fn: "mergeSort(list)" },
];

/** Time per step: slow enough to follow each comparison (~20 s per sort). */
const STEP_MS = 450;

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** A real sort playing on its own in the hero: cycles through four algorithms on fresh random lists. */
export function HeroDemo() {
  const [round, setRound] = useState(0);
  const algo = ORDER[round % ORDER.length];
  const frames = useMemo(() => SORTS[algo.id](makeList(8, "random")), [algo.id, round]);
  const still = reduceMotion();
  const [i, setI] = useState(0);

  useEffect(() => { setI(still ? Math.floor(frames.length / 2) : 0); }, [frames, still]);
  useEffect(() => {
    if (still) return;
    const last = frames.length - 1;
    const t = window.setTimeout(() => (i >= last ? setRound((r) => r + 1) : setI(i + 1)), i >= last ? 2400 : STEP_MS);
    return () => window.clearTimeout(t);
  }, [i, frames, still]);

  const frame = frames[Math.min(i, frames.length - 1)];
  const progress = Math.round((i / Math.max(1, frames.length - 1)) * 100);
  return (
    <Link to={`/${algo.path}`} className="hero-demo" aria-label={`Live demo: ${algo.name}. Open the ${algo.name} visualizer`}>
      <div className="hd-top">
        <span className="dots"><i /><i /><i /></span>
        <code key={algo.id} className="hd-fn">{algo.fn}</code>
        <span className="hd-live"><i /> live</span>
      </div>
      <div className="hd-note">{frame.note}</div>
      <Bars frame={frame} />
      <div className="hd-progress"><i style={{ width: `${progress}%` }} /></div>
      <div className="hd-foot">
        <span><b>{frame.comparisons}</b> comparisons</span>
        <span className="hd-open">Open {algo.name} <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}
