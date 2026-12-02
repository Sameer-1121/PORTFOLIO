export default function SectionHead({ num, title }) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <small className="font-cond text-base font-bold tracking-[.25em] text-val">{num}</small>
      <h2 className="font-cond text-5xl font-extrabold uppercase leading-none md:text-6xl">{title}</h2>
      <span className="h-0.5 flex-1 bg-gradient-to-r from-line to-transparent" />
    </div>
  );
}