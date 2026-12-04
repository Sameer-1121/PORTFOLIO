import { useEffect, useState } from "react";

const phrases = ["Full-stack developer", "Problem solver", "Hackathon grinder", "B.Tech CSE student"];

export default function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce) return;
    const full = phrases[i];
    let delay = deleting ? 35 : 75;
    if (!deleting && text === full) delay = 1500;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((i + 1) % phrases.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, reduce]);

  return (
    <div className="mb-4 h-9 font-cond text-2xl font-semibold uppercase tracking-[.12em] text-cream md:text-3xl">
      <span className="mr-2 text-val">&gt;</span>
      {reduce ? phrases[0] : text}
      <span className="caret ml-1 inline-block h-[.85em] w-[3px] translate-y-[.1em] bg-val" />
    </div>
  );
}