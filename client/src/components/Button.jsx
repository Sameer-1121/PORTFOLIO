export default function Button({ variant = "primary", className = "", children, onClick, ...props }) {
  const styles =
    variant === "primary"
      ? "bg-val text-white hover:text-bg"
      : "bg-bg/50 text-cream shadow-[inset_0_0_0_2px_#ece8e1] hover:text-bg";

  function handleClick(e) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    el.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
    onClick?.(e);
  }

  return (
    <a
      {...props}
      onClick={handleClick}
      className={`btn-fx group cut inline-block cursor-pointer px-8 py-3.5 font-cond text-lg font-bold uppercase tracking-[.14em] ${styles} ${className}`}
    >
      {children}
      <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1.5">»</span>
    </a>
  );
}