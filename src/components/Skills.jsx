import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import { Cloud, Triangle, Code2, BrainCircuit, Wrench } from "lucide-react";

const iconMap = {
  "Cloud & Data Engineering": Cloud,
  "Adobe Platforms": Triangle,
  "Languages": Code2,
  "ML / AI": BrainCircuit,
  "DevOps & Tools": Wrench,
};

export default function Skills() {
  return (
    <div className="relative py-20 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>What I work with</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#f2f3f7" }}>Skills & Tools</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => {
            const Icon = iconMap[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 30, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                className={`group relative p-6 rounded-3xl card-warm glow-border transition-all duration-400 hover:-translate-y-1.5 overflow-hidden ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl opacity-10 group-hover:opacity-25 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle, var(--accent), transparent)` }} />
                <div className="relative flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, color-mix(in srgb, var(--accent) 20%, transparent), color-mix(in srgb, var(--accent) 6%, transparent))`,
                      border: "1px solid color-mix(in srgb, var(--accent) 18%, transparent)"
                    }}>
                    <Icon size={20} strokeWidth={1.75} style={{ color: "var(--accent-glow)" }} />
                  </div>
                  <h3 className="font-display font-semibold" style={{ color: "#f2f3f7" }}>{group.category}</h3>
                </div>
                <div className="relative flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item}
                      className="text-xs px-3 py-1.5 rounded-full border transition-all duration-300"
                      style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)", color: "#a8acbd" }}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
