import { useEffect } from "react";
import Button from "./Button.jsx";

export default function NotFound() {
  useEffect(() => {
    document.title = "404 // Agent not found";
  }, []);

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5 text-center">
      <div className="slash absolute inset-y-0 -right-[8%] w-[60%] bg-val opacity-30" />
      <div className="relative">
        <div className="font-cond text-sm font-semibold uppercase tracking-[.3em] text-val">// Error 404</div>
        <h1 className="glitch my-3 font-cond text-[clamp(110px,28vw,300px)] font-extrabold leading-[.85]">
          4<span className="text-val">0</span>4
        </h1>
        <h2 className="font-cond text-3xl font-bold uppercase tracking-wide md:text-5xl">Agent not found</h2>
        <p className="mx-auto mb-8 mt-4 max-w-md text-lg text-cream/80">
          This route is off the map. The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <Button href="/">Back to base</Button>
          <Button href="/#missions" variant="secondary">View missions</Button>
        </div>
      </div>
    </main>
  );
}