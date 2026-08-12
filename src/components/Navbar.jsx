import { useState, useEffect } from "react";
import { personal } from "../data/portfolio";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Publications", href: "#publications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // Track which section is in view
      const sections = ["hero", ...navLinks.map((l) => l.href.slice(1))];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 140) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
      style={scrolled ? { background: "rgba(13,15,20,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)" } : {}}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#hero" className="font-display font-bold text-lg tracking-tight text-heading">
          {personal.firstName}<span style={{ color: "var(--accent-soft)" }}>.</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}
              className="text-sm px-3.5 py-2 rounded-full transition-all duration-200"
              style={active === l.href.slice(1)
                ? { color: "var(--accent-soft)", background: "color-mix(in srgb, var(--accent) 12%, transparent)" }
                : { color: "#8b8fa0" }}>
              {l.label}
            </a>
          ))}
          <a href={personal.resumeLink} target="_blank" rel="noopener noreferrer"
            className="ml-3 text-sm px-5 py-2 rounded-full font-medium text-white transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))` }}>
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden text-muted p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden mx-4 mt-3 p-4 rounded-2xl" style={{ background: "rgba(22,25,34,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)" }}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
              className="block py-3 px-2 rounded-lg transition-colors"
              style={active === l.href.slice(1) ? { color: "var(--accent-soft)" } : { color: "#8b8fa0" }}>
              {l.label}
            </a>
          ))}
          <a href={personal.resumeLink} target="_blank" rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block mt-3 text-center text-sm px-5 py-2.5 rounded-full font-medium text-white"
            style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))` }}>
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
