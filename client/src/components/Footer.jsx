import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="px-5 pb-10 pt-6 text-center font-cond text-sm uppercase tracking-[.2em] text-mute">
      <SocialLinks variant="footer" className="mb-6" />
      © 2026 Sameer · Built in the style of a tactical shooter
    </footer>
  );
}