import { useEffect, useRef, useState } from "react";
import { projectImage } from "../utils/projectImage.js";

export default function ProjectModal({ project, index, onClose }) {
  const { title, description, tags = [], link, highlights = [] } = project;
  const [imgFailed, setImgFailed] = useState(false);
  const closeRef = useRef(null);
  const num = String(index + 1).padStart(2, "0");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="anim-fade fixed inset-0 z-50 grid place-items-center bg-bg/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="anim-up cut-lg relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-panel"
      >
        <div className="relative h-48 overflow-hidden bg-bg">
          {!imgFailed ? (
            <img
              src={projectImage(project)}
              alt=""
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[repeating-linear-gradient(135deg,transparent_0_18px,rgba(255,255,255,.04)_18px_20px)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
          <span className="absolute bottom-1 left-7 font-cond text-7xl font-extrabold leading-none text-val">{num}</span>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 grid size-10 cursor-pointer place-items-center bg-bg font-cond text-xl font-bold text-cream transition hover:bg-val hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="p-7">
          <div className="font-cond text-sm font-semibold uppercase tracking-[.3em] text-val">Mission {num}</div>
          <h2 className="mt-1 font-cond text-4xl font-extrabold uppercase tracking-wide">{title}</h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span key={t} className="border border-val px-2.5 py-0.5 font-cond text-sm uppercase tracking-[.14em] text-val">
                {t}
              </span>
            ))}
          </div>

          <p className="mt-5 text-lg text-cream/80">{description}</p>

          {highlights.length > 0 && (
            <ul className="mt-5 space-y-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-cream/80">
                  <span className="mt-2 size-2 shrink-0 rotate-45 bg-val" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="cut inline-block bg-val px-8 py-3.5 font-cond text-lg font-bold uppercase tracking-[.14em] text-white transition hover:bg-cream hover:text-bg"
              >
                View project »
              </a>
            ) : (
              <span className="font-cond text-sm uppercase tracking-[.2em] text-mute">No public link yet</span>
            )}
            <button
              onClick={onClose}
              className="cut cursor-pointer bg-bg/50 px-8 py-3.5 font-cond text-lg font-bold uppercase tracking-[.14em] text-cream shadow-[inset_0_0_0_2px_#ece8e1] transition hover:bg-cream hover:text-bg"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}