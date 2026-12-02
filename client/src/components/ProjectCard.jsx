export default function ProjectCard({ index, project }) {
  const { title, description, tags = [], link } = project;
  const Wrapper = link ? "a" : "div";
  return (
    <Wrapper
      {...(link ? { href: link, target: "_blank", rel: "noreferrer" } : {})}
      className="group block bg-panel p-7 transition duration-300 hover:-translate-y-1.5 hover:bg-[#223142] [clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,0_100%)]"
    >
      <div className="font-cond text-7xl font-extrabold leading-[.8] text-line transition group-hover:text-val">
        {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="mb-2 mt-3 font-cond text-3xl font-bold uppercase tracking-wide">{title}</h3>
      <p className="mb-5 text-[#b3bcc5]">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="border border-val px-2.5 py-0.5 font-cond text-sm uppercase tracking-[.14em] text-val">
            {t}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}