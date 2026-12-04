import { links } from "../config.js";

const all = [
  { key: "github", label: "GitHub", code: "GH", href: links.github },
  { key: "linkedin", label: "LinkedIn", code: "IN", href: links.linkedin },
  { key: "instagram", label: "Instagram", code: "IG", href: links.instagram },
  { key: "leetcode", label: "LeetCode", code: "LC", href: links.leetcode },
  { key: "whatsapp", label: "WhatsApp", code: "WA", href: links.whatsapp },
  { key: "email", label: "Email", code: "@", href: links.email && `mailto:${links.email}` },
  { key: "resume", label: "Resume", code: "CV", href: links.resume },
];

export default function SocialLinks({ variant = "contact", className = "" }) {
  const items = all.filter((i) => i.href);
  if (items.length === 0) return null;

  const btn =
    variant === "footer"
      ? "bg-panel text-cream hover:bg-val hover:text-white"
      : "bg-bg text-cream hover:bg-cream hover:text-bg";
  const code =
    variant === "footer"
      ? "bg-val text-white group-hover:bg-bg"
      : "bg-val text-white group-hover:bg-bg group-hover:text-cream";

  return (
    <ul className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {items.map((i, n) => (
        <li key={i.key} className="anim-up" style={{ animationDelay: `${n * 70}ms` }}>
          <a
            href={i.href}
            target={i.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={i.label}
            className={`cut group flex items-center gap-3 px-4 py-2.5 transition duration-300 hover:-translate-y-1 ${btn}`}
          >
            <span className={`grid size-8 place-items-center font-cond text-base font-extrabold transition ${code}`}>
              {i.code}
            </span>
            <span className="font-cond text-base font-bold uppercase tracking-[.14em]">{i.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}