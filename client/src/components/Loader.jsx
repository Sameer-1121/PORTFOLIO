import { useEffect, useState } from "react";

const MIN_MS = 1800;   // loader kam se kam itni der dikhega
const MAX_MS = 5000;   // itni der mein apne aap hat jayega, chahe kuch load na ho
const letters = ["S", "A", "M", "E", "E", "R"];

function statusText(p) {
  if (p >= 100) return "Locked in";
  if (p >= 70) return "Preparing missions";
  if (p >= 30) return "Calibrating agent";
  return "Loading assets";
}

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const ref = { ready: false, raf: 0, timer: 0 };

    // fonts aur hero image ka wait
    const assets = Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((res) => {
        const img = new Image();
        img.onload = img.onerror = res;
        img.src = "/agent.cutout.png";
      }),
    ]);
    const cap = new Promise((res) => setTimeout(res, MAX_MS));
    Promise.race([assets, cap]).then(() => { ref.ready = true; });

    const tick = (now) => {
      const t = Math.min((now - start) / MIN_MS, 1);
      const v = Math.min(t * 100, ref.ready ? 100 : 90);
      setProgress(Math.round(v));
      if (v >= 100) {
        setLeaving(true);
        ref.timer = setTimeout(() => {
          document.body.style.overflow = "";
          onDone();
        }, 900);
      } else {
        ref.raf = requestAnimationFrame(tick);
      }
    };
    ref.raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(ref.raf);
      clearTimeout(ref.timer);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  return (
    <div className={`fixed inset-0 z-50 ${leaving ? "pointer-events-none" : ""}`}>
      <div className={`loader-panel left ${leaving ? "out" : ""}`} />
      <div className={`loader-panel right ${leaving ? "out" : ""}`} />

      <div className={`absolute inset-0 grid place-items-center transition-opacity duration-300 ${leaving ? "opacity-0" : "opacity-100"}`}>
        <div className="flex flex-col items-center px-5">
          {/* spinning diamond */}
          <div className="mb-8 grid size-20 animate-[spin_3s_linear_infinite] place-items-center">
            <div className="grid size-14 rotate-45 place-items-center border-2 border-val">
              <div className="pulse-diamond size-6 bg-val" />
            </div>
          </div>

          {/* name */}
          <div className="flex font-cond text-6xl font-extrabold uppercase tracking-wider md:text-7xl">
            {letters.map((l, i) => (
              <span
                key={i}
                className={`anim-up ${i > 3 ? "text-val" : "text-cream"}`}
                style={{ animationDelay: `${200 + i * 90}ms` }}
              >
                {l}
              </span>
            ))}
          </div>

          {/* progress bar */}
          <div className="mt-8 h-1.5 w-64 bg-line md:w-80">
            <div className="h-full bg-val transition-[width] duration-100" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-3 flex w-64 justify-between font-cond text-sm uppercase tracking-[.25em] text-mute md:w-80">
            <span>{statusText(progress)}</span>
            <span className="text-cream">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}