import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Plays a list of frames: play/pause, step forward/back, reset and speed.
 * `frames` is any value that changes when there is a new run (usually the frames array);
 * then the player starts again from the first frame, and plays at once if `autoplay` is set.
 */
export function usePlayer(length: number, frames?: unknown, autoplay = false) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(3); // 1 (slow) … 5 (fast)
  const timer = useRef<number | undefined>(undefined);
  const last = Math.max(0, length - 1);

  // New list of frames: start again from the beginning.
  useEffect(() => {
    setIndex(0);
    setPlaying(autoplay && length > 1);
  }, [length, frames, autoplay]);

  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    const delay = [900, 550, 320, 160, 60][speed - 1];
    timer.current = window.setTimeout(() => setIndex((i) => Math.min(i + 1, last)), delay);
    return () => window.clearTimeout(timer.current);
  }, [playing, index, last, speed]);

  const toggle = useCallback(() => {
    setPlaying((p) => {
      if (!p && index >= last) setIndex(0); // replay from the start
      return !p;
    });
  }, [index, last]);
  const next = useCallback(() => { setPlaying(false); setIndex((i) => Math.min(i + 1, last)); }, [last]);
  const prev = useCallback(() => { setPlaying(false); setIndex((i) => Math.max(i - 1, 0)); }, []);
  const reset = useCallback(() => { setPlaying(false); setIndex(0); }, []);
  const end = useCallback(() => { setPlaying(false); setIndex(last); }, [last]);

  // Keyboard: space = play/pause, arrows = step (ignored while typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, button")) return;
      if (e.key === " ") { e.preventDefault(); toggle(); }
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, next, prev]);

  return { index, playing, speed, setSpeed, toggle, next, prev, reset, end, last };
}
