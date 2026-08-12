import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Smart contact link — copies to clipboard + opens Gmail compose (for email)
// This works reliably on ALL devices, no matter what mail app is or isn't installed.
export default function SmartContactLink({ type, value, children, className, style, ...props }) {
  const [copied, setCopied] = useState(false);

  const handleClick = useCallback(async (e) => {
    e.preventDefault(); // Don't let the browser fumble the mailto/tel

    // Always copy to clipboard — this is the guaranteed action
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      // Fallback for very old browsers — create hidden textarea
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }

    // For email: also try to open Gmail compose in a new tab (works everywhere)
    if (type === "email") {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(value)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
    // For phone: clipboard copy is the action. On mobile the tel: link WOULD work but we've prevented it,
    // so this is intentional — a copy is more useful than an app that might not exist.
  }, [type, value]);

  // Still set href so right-click "copy link" works AND link semantics are preserved for a11y
  const href = type === "email" ? `mailto:${value}` : `tel:${value.replace(/\s/g, "")}`;

  return (
    <>
      <a href={href} onClick={handleClick} className={className} style={style} {...props}>
        {children}
      </a>
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] px-6 py-3.5 rounded-full font-medium text-sm shadow-2xl pointer-events-none flex items-center gap-2"
            style={{
              background: `linear-gradient(135deg, var(--accent), var(--accent-soft))`,
              color: "#fff",
              boxShadow: `0 15px 50px color-mix(in srgb, var(--accent) 40%, transparent)`,
            }}
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/25 text-xs">✓</span>
            {type === "email" ? "Email copied — opening Gmail…" : "Phone number copied!"}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
