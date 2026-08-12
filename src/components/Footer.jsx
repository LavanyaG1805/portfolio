import { personal } from "../data/portfolio";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-3 text-center">
        <a href="#hero" className="font-display font-bold text-xl text-heading">
          {personal.firstName}<span style={{ color: "var(--accent-soft)" }}>.</span>
        </a>
        <p className="text-sm text-muted max-w-md">
          Doing the right thing, at the right time — building reliable data systems and intelligent AI.
        </p>
        <p className="flex items-center gap-1.5 text-xs text-muted/40 mt-2">
          Built with <Heart size={11} style={{ color: "var(--warm)" }} /> using React · Tailwind · Framer Motion
        </p>
        <p className="font-mono text-[10px] text-muted/30">© {new Date().getFullYear()} {personal.name}</p>
      </div>
    </footer>
  );
}
