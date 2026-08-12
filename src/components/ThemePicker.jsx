import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../data/ThemeContext";
import { themes } from "../data/portfolio";
import { Palette, Check } from "lucide-react";

export default function ThemePicker() {
  const { themeIndex, setThemeIndex } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="flex flex-col gap-1.5 p-3 rounded-2xl"
            style={{ background: "rgba(22,25,34,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <p className="font-mono text-[10px] text-muted/60 px-2 pb-1 tracking-wider uppercase">Theme</p>
            {themes.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setThemeIndex(i)}
                className="flex items-center gap-3 px-3 py-2 rounded-xl transition-all text-xs hover:bg-white/5"
              >
                <div className="w-4 h-4 rounded-full border-2" style={{ backgroundColor: t.accent, borderColor: t.accentSoft }} />
                <span className="text-muted font-medium flex-1 text-left">{t.name}</span>
                {i === themeIndex && <Check size={13} style={{ color: t.accent }} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="p-3.5 rounded-full shadow-xl hover:scale-110 transition-all duration-300"
        style={{ background: "rgba(22,25,34,0.95)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--accent-soft)" }}
        aria-label="Change theme"
      >
        <Palette size={18} />
      </button>
    </div>
  );
}
