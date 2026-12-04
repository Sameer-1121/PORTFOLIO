import Button from "./Button.jsx";
import AgentPortrait from "./AgentPortrait.jsx";
import Typewriter from "./Typewriter.jsx";

export default function Hero() {
  return (
    <header
      id="top"
      className="relative flex min-h-[88vh] flex-col justify-center overflow-hidden pt-10 lg:flex-row lg:items-center lg:pt-0"
    >
      <div className="slash absolute inset-y-0 -right-[8%] w-[70%] bg-val opacity-40 md:w-[48%] md:opacity-95" />
      <AgentPortrait />
      <div className="relative order-1 mx-auto w-full max-w-6xl px-5">
        <div className="font-cond text-sm font-semibold uppercase tracking-[.3em] text-val">
          // B.Tech Computer Science
        </div>
        <h1 className="mb-2 mt-4 font-cond text-[clamp(72px,16vw,190px)] font-extrabold uppercase leading-[.85]">
          SAME<span className="text-val">ER</span>
        </h1>
        <Typewriter />
        <p className="mb-8 max-w-md text-lg text-cream/80">
          I build software, break problems down, and ship. Think of me as the teammate who’s always working on the next round.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Button href="#missions">View Missions</Button>
          <Button href="#contact" variant="secondary">Queue Up</Button>
        </div>
      </div>
    </header>
  );
}