import { motion } from "framer-motion";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <div className="relative py-20 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>Career path</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#f2f3f7" }}>Experience</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[15px] top-4 bottom-4 w-0.5" style={{ background: `linear-gradient(180deg, var(--accent), color-mix(in srgb, var(--warm) 40%, transparent), transparent)` }} />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-2 w-8 h-8 rounded-full bg-base border-2 flex items-center justify-center"
                  style={{ borderColor: "var(--accent)" }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                </div>

                <div className="p-6 sm:p-7 rounded-3xl card-warm glow-border transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "#f2f3f7" }}>{exp.role}</h3>
                    <span className="font-mono text-xs px-3 py-1 rounded-full whitespace-nowrap self-start sm:self-auto"
                      style={{ color: "var(--accent-soft)", background: "color-mix(in srgb, var(--accent) 10%, transparent)", border: "1px solid color-mix(in srgb, var(--accent) 20%, transparent)" }}>
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm mb-5 font-mono" style={{ color: "#8b8fa0" }}>{exp.company} · {exp.team}</p>
                  <ul className="space-y-2.5">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="text-sm leading-relaxed flex gap-3" style={{ color: "#a8acbd" }}>
                        <span style={{ color: "var(--warm)" }} className="mt-1 flex-shrink-0">▹</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
