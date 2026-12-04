import { useEffect, useRef, useState } from "react";

export default function Crosshair() {
  const pos = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hot, setHot] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    // touch / phone par crosshair nahi
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-crosshair");

    const move = (e) => {
      if (pos.current) pos.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const t = e.target;
      setVisible(!t.closest?.("input, textarea"));
      setHot(!!t.closest?.("a, button, [role='button'], label"));
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
      document.documentElement.classList.remove("has-crosshair");
    };
  }, []);

  if (!enabled) return null;

  const state = down ? "scale-75" : hot ? "scale-150 rotate-45" : "";

  return (
    <div
      ref={pos}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[100] transition-opacity duration-150 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <svg width="44" height="44" viewBox="-22 -22 44 44" className={`-ml-[22px] -mt-[22px] transition-transform duration-200 ${state}`}>
        {[[0, -16, 0, -6], [0, 6, 0, 16], [-16, 0, -6, 0], [6, 0, 16, 0]].map(([x1, y1, x2, y2], i) => (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f1923" strokeWidth="5" />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ece8e1" strokeWidth="2" />
          </g>
        ))}
        <circle r="3" fill="#ff4655" stroke="#0f1923" strokeWidth="1.5" />
      </svg>
    </div>
  );
}