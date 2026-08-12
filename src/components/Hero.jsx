import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { personal } from "../data/portfolio";
import { Github, Linkedin, Mail, Phone, Download, ArrowRight, ChevronDown } from "lucide-react";
import SmartContactLink from "./SmartContactLink";

const roles = ["Associate Data Engineer 1", "AWS Pipeline Architect", "Agentic AI Builder"];

function useTyping() {
  const [text, setText] = useState("");
  const [ri, setRi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = roles[ri];
    if (!del && ci === cur.length) { const t = setTimeout(() => setDel(true), 1800); return () => clearTimeout(t); }
    if (del && ci === 0) { setDel(false); setRi((p) => (p + 1) % roles.length); return; }
    const t = setTimeout(() => { setText(cur.substring(0, del ? ci - 1 : ci + 1)); setCi((p) => p + (del ? -1 : 1)); }, del ? 40 : 90);
    return () => clearTimeout(t);
  }, [ci, del, ri]);
  return text;
}

export default function Hero() {
  const typed = useTyping();
  const initials = personal.firstName[0] + personal.lastName[0];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6">
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[140px] animate-aurora"
        style={{ backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)" }} />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full blur-[130px] animate-float"
        style={{ backgroundColor: "color-mix(in srgb, var(--warm) 6%, transparent)" }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto mb-8 w-32 h-32 sm:w-40 sm:h-40"
        >
          <div className="absolute inset-0 rounded-full animate-spin-slow"
            style={{ background: `conic-gradient(from 0deg, transparent, var(--accent), transparent 60%, var(--warm), transparent)` }} />
          <div className="absolute inset-[3px] rounded-full bg-base flex items-center justify-center">
            <div className="w-full h-full rounded-full flex items-center justify-center"
              style={{ background: `radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--accent) 15%, transparent), transparent)` }}>
              <span className="font-display text-4xl sm:text-5xl font-bold bg-clip-text text-transparent"
                style={{ backgroundImage: `linear-gradient(135deg, var(--accent-soft), var(--accent-glow))` }}>
                {initials}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
          className="text-base sm:text-lg mb-2 font-display" style={{ color: "#a8acbd" }}>
          Hi! I'm
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold mb-4 tracking-tight" style={{ color: "#f2f3f7" }}>
          {personal.name}
        </motion.h1>

        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.5 }}
          className="w-20 h-0.5 mx-auto mb-5" style={{ background: `linear-gradient(90deg, var(--accent), var(--warm))` }} />

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}
          className="font-mono text-sm sm:text-lg mb-8 h-7">
          <span style={{ color: "var(--accent-soft)" }}>{typed}</span>
          <span style={{ color: "var(--warm)" }} className="animate-pulse">_</span>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}
          className="max-w-xl mx-auto mb-10 leading-relaxed text-sm sm:text-base px-2" style={{ color: "#a8acbd" }}>
          {personal.tagline}
        </motion.p>

        {/* Social icons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
            style={{ color: "#8b8fa0" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
            <Github size={18} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
            style={{ color: "#8b8fa0" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
            <Linkedin size={18} />
          </a>
          <SmartContactLink type="email" value={personal.email} aria-label="Email"
            className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
            style={{ color: "#8b8fa0" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
            <Mail size={18} />
          </SmartContactLink>
          <SmartContactLink type="phone" value={personal.phone} aria-label="Phone"
            className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
            style={{ color: "#8b8fa0" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
            <Phone size={18} />
          </SmartContactLink>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a href={personal.cvLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-display font-medium text-white transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))`, boxShadow: `0 10px 30px color-mix(in srgb, var(--accent) 30%, transparent)` }}>
            <Download size={16} />
            Download CV
          </a>
          <a href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-display font-medium card-warm transition-all duration-300 hover:-translate-y-0.5"
            style={{ color: "#f2f3f7" }}>
            View My Work
            <ArrowRight size={16} style={{ color: "var(--accent-soft)" }} />
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a href="#about"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:block"
        style={{ color: "#4a4d5c" }}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={28} />
        </motion.div>
      </motion.a>
    </div>
  );
}
