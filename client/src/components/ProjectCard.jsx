import { useEffect, useRef, useState } from "react";

export default function ProjectCard({ index, project }) {
  const { title, description, tags = [], link, image: imageProp } = project;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const image = imageProp || `/projects/${slug}.svg`;
  const [shown, setShown] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const ref = useRef(null);

  // card scroll mein dikhne par animate hota hai
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Wrapper = link ? "a" : "div";
  const hasImage = image && !imgFailed;

  return (
    <div
      ref={ref}
      className={`h-full ${shown ? "anim-up" : "opacity-0"}`}
      style={{ animationDelay: `${(index % 3) * 120}ms` }}
    >
      <Wrapper
        {...(link ? { href: link, target: "_blank", rel: "noreferrer" } : {})}
        className="card-shine group relative block h-full overflow-hidden bg-panel p-7 transition duration-300 hover:-translate-y-2 [clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,0_100%)]"
      >
        {/* background art */}
        <div className="absolute inset-0 z-0">
          {hasImage ? (
            <>
              <img
                src={image}
                alt=""
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover opacity-30 grayscale transition duration-700 group-hover:scale-110 group-hover:opacity-60 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-val/25 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
            </>
          ) : (
            <>
              <div className="h-full w-full bg-[repeating-linear-gradient(135deg,transparent_0_18px,rgba(255,255,255,.03)_18px_20px)]" />
              <div className="absolute -right-12 -top-12 h-44 w-44 rotate-45 bg-val/10 transition duration-500 group-hover:scale-125 group-hover:bg-val/25" />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-panel from-30% via-panel/85 to-panel/40" />
        </div>

        {/* top red bar */}
        <span className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-val transition-transform duration-500 group-hover:scale-x-100" />

        {/* content */}
        <div className="relative z-10 flex h-full flex-col">
          <div className="font-cond text-7xl font-extrabold leading-[.8] text-line transition duration-300 group-hover:translate-x-1 group-hover:text-val">
            {String(index + 1).padStart(2, "0")}
          </div>
          <h3 className="mb-2 mt-3 font-cond text-3xl font-bold uppercase tracking-wide">{title}</h3>
          <p className="mb-5 text-[#b3bcc5]">{description}</p>

          <div className="mt-auto flex flex-wrap gap-2">
            {tags.map((t, i) => (
              <span
                key={t}
                className="border border-val px-2.5 py-0.5 font-cond text-sm uppercase tracking-[.14em] text-val transition duration-300 group-hover:bg-val group-hover:text-white"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {t}
              </span>
            ))}
          </div>

          {link && (
            <div className="mt-5 flex translate-y-2 items-center gap-2 font-cond text-sm font-semibold uppercase tracking-[.25em] text-val opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              View project
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">»</span>
            </div>
          )}
        </div>
      </Wrapper>
    </div>
  );
}