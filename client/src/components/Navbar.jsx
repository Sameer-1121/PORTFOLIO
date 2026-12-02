import { useEffect, useState } from "react";

const links = [
  ["Agent", "#agent"],
  ["Missions", "#missions"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // highlight the link of the section currently in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([, href]) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <nav
      className={`sticky top-0 z-20 border-b backdrop-blur transition-all duration-300 ${
        scrolled ? "border-val/40 bg-bg/95 shadow-[0_8px_24px_rgba(0,0,0,.35)]" : "border-line bg-bg/90"
      }`}
    >
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${scrolled ? "h-12" : "h-15"}`}>
        <a href="#top" className="group flex items-center gap-2.5 font-cond text-2xl font-extrabold tracking-wider">
          <i className="inline-block size-3.5 rotate-45 bg-val transition-transform duration-500 group-hover:rotate-[225deg] group-hover:scale-125" />
          SAMEER
        </a>
        <ul className="flex gap-5 md:gap-7">
          {links.map(([label, href]) => {
            const active = current === href;
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`group relative block py-1 font-cond text-base font-semibold uppercase tracking-widest transition active:translate-y-px ${
                    active ? "text-cream" : "text-mute hover:text-cream"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-val transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}