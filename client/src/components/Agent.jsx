import { useState } from "react";
import SectionHead from "./SectionHead.jsx";

const abilities = [
  {
    key: "C", label: "Languages", title: "Languages", points: 1,
    text: "JAVA, HTML, CSS, JavaScript, Python.",
    chips: ["Java", "HTML", "CSS", "JavaScript", "Python"],
    focus: "This portfolio website (HTML, CSS, JavaScript)",
  },
  {
    key: "Q", label: "Web", title: "Web", points: 2,
    text: "React, Vite, Tailwind CSS, Node.js and Express. This portfolio is built end to end with that stack.",
    chips: ["React", "Vite", "Tailwind CSS", "Node.js", "Express"],
    focus: "Valorant-style Portfolio, frontend and backend",
  },
  {
    key: "E", label: "AI / ML", title: "AI / ML", points: 3,
    text: "Working on AI-based virtual camera tracking for ISRO’s FSOC terminal alignment problem.",
    chips: ["Computer Vision", "AI Tracking", "ISRO FSOC"],
    focus: "SIH26169 · FSOC Tracking",
  },
  {
    key: "X", label: "Ultimate", title: "Ultimate: Problem Solving", points: 7,
    text: "Breaking big problems into small, shippable pieces.",
    chips: ["Break it down", "Prototype fast", "Ship it"],
    focus: "Smart India Hackathon 2026",
  },
];

const profile = [
  ["Agent", "Sameer"],
  ["Role", "Developer"],
  ["Origin", "Haryana, India"],
  ["Class", "B.Tech CSE"],
];

const stats = [
  ["02", "Missions"],
  ["SIH 26", "ISRO problem statement"],
  ["04", "Abilities unlocked"],
];

export default function Agent() {
  const [active, setActive] = useState(0);
  const a = abilities[active];

  return (
    <section id="agent" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead num="01" title="Agent Select" />
        <div className="grid gap-8 md:grid-cols-[320px_1fr]">
          {/* character card */}
          <div className="cut-lg relative bg-panel p-6">
            <span className="absolute inset-y-0 left-0 z-10 w-1 bg-val" />
            <div className="mb-5 aspect-[3/4] overflow-hidden bg-bg">
              <img src="/agent.png" alt="Sameer" className="h-full w-full object-cover object-top" />
            </div>
            {profile.map(([k, v]) => (
              <div key={k} className="flex justify-between border-t border-line py-2 font-cond text-sm uppercase tracking-[.14em] text-mute">
                <span>{k}</span>
                <strong className="font-semibold text-cream">{v}</strong>
              </div>
            ))}
          </div>

          {/* right column: stretches to card height */}
          <div className="flex flex-col">
            <p className="mb-6 text-[17px] text-cream/80">
              I’m a B.Tech Computer Science student who likes turning ideas into working software. I build full-stack web projects and work on AI problems, like my Smart India Hackathon 2026 entry for ISRO.
            </p>

            {/* ability tabs */}
            <div className="mb-4 grid grid-cols-4 gap-3">
              {abilities.map((x, i) => (
                <button
                  key={x.key}
                  onClick={() => setActive(i)}
                  className={`relative cursor-pointer overflow-hidden border py-5 font-cond tracking-widest transition duration-200 hover:-translate-y-0.5 ${
                    i === active ? "border-val bg-val text-white" : "border-line bg-panel text-mute hover:border-cream hover:text-cream"
                  }`}
                >
                  <span className="block text-3xl font-extrabold leading-none">{x.key}</span>
                  <span className="mt-1.5 block text-xs uppercase tracking-[.2em] opacity-80">{x.label}</span>
                  {i === active && <span className="anim-grow absolute inset-x-0 bottom-0 h-1 bg-cream" />}
                </button>
              ))}
            </div>

            {/* ability detail panel (re-mounts on tab change to replay animation) */}
            <div key={active} className="relative flex flex-1 flex-col overflow-hidden border-l-4 border-val bg-panel p-6 md:p-8">
              <span className="anim-slide pointer-events-none absolute -right-2 -top-8 select-none font-cond text-[240px] font-extrabold leading-none text-cream/5">
                {a.key}
              </span>

              <div className="anim-up relative flex items-center gap-4">
                <span className="cut grid size-14 place-items-center bg-val font-cond text-3xl font-extrabold text-white">{a.key}</span>
                <div>
                  <div className="font-cond text-sm font-semibold uppercase tracking-[.25em] text-val">Ability {a.key}</div>
                  <h3 className="font-cond text-3xl font-bold uppercase tracking-wide">{a.title}</h3>
                </div>
              </div>

              <p className="anim-up relative mt-5 max-w-xl text-lg text-cream/80" style={{ animationDelay: "80ms" }}>
                {a.text}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-2.5">
                {a.chips.map((c, i) => (
                  <span
                    key={c}
                    className="anim-pop border border-val px-3 py-1 font-cond text-base uppercase tracking-[.14em] text-val"
                    style={{ animationDelay: `${150 + i * 70}ms` }}
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="relative mt-auto pt-8">
                <div className="anim-up border-t border-line pt-4 text-cream/80" style={{ animationDelay: "300ms" }}>
                  <span className="mr-2 font-cond text-sm uppercase tracking-[.2em] text-mute">In action</span>
                  {a.focus}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="mr-2 font-cond text-xs uppercase tracking-[.25em] text-mute">Ult points</span>
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-3 w-6 [clip-path:polygon(25%_0,100%_0,75%_100%,0_100%)] ${i < a.points ? "anim-pop bg-val" : "bg-line"}`}
                      style={i < a.points ? { animationDelay: `${300 + i * 80}ms` } : undefined}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* stats strip */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {stats.map(([n, l], i) => (
                <div
                  key={l}
                  className="anim-up border-l-4 border-line bg-panel px-4 py-3 transition hover:border-val"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="font-cond text-3xl font-extrabold text-cream">{n}</div>
                  <div className="font-cond text-xs uppercase tracking-[.2em] text-mute">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}