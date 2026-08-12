import { motion } from "framer-motion";
import { projects } from "../data/portfolio";
import { FolderGit2, ExternalLink, Github, ArrowUpRight } from "lucide-react";

export default function Projects() {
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
          <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>Featured work</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#f2f3f7" }}>Things I've Built</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.34, 1.56, 0.64, 1] }}
              className="group relative rounded-3xl card-warm glow-border overflow-hidden transition-all duration-400 hover:-translate-y-2 flex flex-col"
            >
              <div className="relative h-40 overflow-hidden">
                <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, var(--accent), var(--warm))` }} />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:24px_24px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-7xl font-black text-white/20">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-white/10 backdrop-blur-sm">
                  <FolderGit2 size={20} className="text-white" />
                </div>
                {project.year && (
                  <div className="absolute bottom-4 right-4 font-mono text-xs text-white/80 px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-sm">
                    {project.year}
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                {project.period && (
                  <p className="font-mono text-xs mb-2" style={{ color: "var(--warm)" }}>{project.period}</p>
                )}
                <h3 className="font-display text-lg font-bold mb-3 leading-snug flex items-start gap-1.5" style={{ color: "#f2f3f7" }}>
                  {project.title}
                  <ArrowUpRight size={15} className="opacity-0 group-hover:opacity-100 transition-opacity mt-1 flex-shrink-0" style={{ color: "var(--accent-soft)" }} />
                </h3>
                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "#a8acbd" }}>{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
                    <span key={tech} className="font-mono text-[11px] px-2.5 py-1 rounded-md"
                      style={{ background: "color-mix(in srgb, var(--accent) 8%, transparent)", color: "var(--accent-glow)", border: "1px solid color-mix(in srgb, var(--accent) 12%, transparent)" }}>
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.github && project.github !== "#") || project.link ? (
                  <div className="flex gap-4 pt-3 border-t border-white/5">
                    {project.github && project.github !== "#" && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                        className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors" style={{ color: "var(--accent-soft)" }}>
                        <Github size={14} /> Code
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label="Live link"
                        className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors" style={{ color: "var(--accent-soft)" }}>
                        <ExternalLink size={14} /> View
                      </a>
                    )}
                  </div>
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
