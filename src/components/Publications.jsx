import { motion } from "framer-motion";
import { publications } from "../data/portfolio";
import { ExternalLink, FileText } from "lucide-react";

export default function Publications() {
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
          <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>Research</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-3" style={{ color: "#f2f3f7" }}>Published Papers</h2>
          <p style={{ color: "#a8acbd" }}>{publications.length} peer-reviewed publications in IEEE conferences & Q1 journals</p>
        </motion.div>

        <div className="space-y-4">
          {publications.map((pub, i) => (
            <motion.a
              key={pub.title}
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
              className="group flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl card-warm glow-border transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "color-mix(in srgb, var(--accent) 12%, transparent)" }}>
                <FileText size={18} style={{ color: "var(--accent-soft)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold leading-snug mb-1 transition-colors" style={{ color: "#f2f3f7" }}>{pub.title}</h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                  <span className="text-xs" style={{ color: "#8b8fa0" }}>{pub.venue}</span>
                  <span className="text-xs text-white/20 hidden sm:inline">•</span>
                  <span className="font-mono text-xs" style={{ color: "var(--warm)" }}>{pub.date}</span>
                </div>
              </div>
              <ExternalLink size={15} className="flex-shrink-0 transition-all group-hover:translate-x-0.5" style={{ color: "#4a4d5c" }} />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
