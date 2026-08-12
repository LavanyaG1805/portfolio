import { motion } from "framer-motion";
import { about, services } from "../data/portfolio";
import { Database, Cloud, Bot, Layers } from "lucide-react";

const iconMap = { database: Database, cloud: Cloud, bot: Bot, layers: Layers };

export default function About() {
  return (
    <div className="relative py-20 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>A bit about me</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#f2f3f7" }}>Who Am I?</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-16"
        >
          {about.paragraphs.map((p, i) => (
            <p key={i} className="leading-[1.8] text-sm sm:text-base" style={{ color: "#a8acbd" }}>{p}</p>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
                className="group relative p-6 rounded-3xl card-warm glow-border transition-all duration-400 hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle, var(--accent), transparent)` }} />
                <div className="relative w-13 h-13 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, color-mix(in srgb, var(--accent) 20%, transparent), color-mix(in srgb, var(--accent) 6%, transparent))`,
                    border: "1px solid color-mix(in srgb, var(--accent) 20%, transparent)",
                    boxShadow: `0 8px 20px color-mix(in srgb, var(--accent) 15%, transparent)`,
                    width: "3.25rem", height: "3.25rem"
                  }}>
                  <Icon size={24} strokeWidth={1.75} style={{ color: "var(--accent-glow)" }} />
                </div>
                <h3 className="relative font-display text-base sm:text-lg font-semibold mb-2" style={{ color: "#f2f3f7" }}>{s.title}</h3>
                <p className="relative text-sm leading-relaxed" style={{ color: "#a8acbd" }}>{s.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
