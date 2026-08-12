import { motion } from "framer-motion";
import { certifications, achievements, education } from "../data/portfolio";
import { GraduationCap, Award, BadgeCheck, ArrowRight } from "lucide-react";

export default function EducationPage() {
  return (
    <div className="relative py-20 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="relative max-w-6xl mx-auto">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>My journey</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#f2f3f7" }}>Education</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-20">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
              className="p-6 rounded-3xl card-warm glow-border transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: "color-mix(in srgb, var(--accent) 14%, transparent)" }}>
                <GraduationCap size={22} style={{ color: "var(--accent-soft)" }} />
              </div>
              <p className="font-mono text-xs mb-3" style={{ color: "var(--warm)" }}>{edu.period}</p>
              <h3 className="font-display text-base font-semibold mb-2 leading-snug" style={{ color: "#f2f3f7" }}>{edu.degree}</h3>
              <p className="text-sm mb-4" style={{ color: "#a8acbd" }}>{edu.institution}</p>
              <span className="inline-block font-mono text-xs px-3 py-1 rounded-full font-medium"
                style={{ background: "color-mix(in srgb, var(--accent) 14%, transparent)", color: "var(--accent-glow)" }}>
                {edu.grade}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Certs & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-6">
              <BadgeCheck size={20} style={{ color: "var(--accent-soft)" }} />
              <h3 className="font-display text-xl font-bold" style={{ color: "#f2f3f7" }}>Certifications</h3>
            </div>
            <div className="space-y-3">
              {certifications.map((c, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 p-4 rounded-2xl card-warm">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                  <span className="text-sm" style={{ color: "#c5c8d6" }}>{c}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="flex items-center gap-3 mb-6">
              <Award size={20} style={{ color: "var(--warm)" }} />
              <h3 className="font-display text-xl font-bold" style={{ color: "#f2f3f7" }}>Achievements</h3>
            </div>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 p-4 rounded-2xl card-warm">
                  <span style={{ color: "var(--warm)" }} className="mt-0.5 flex-shrink-0">★</span>
                  <span className="text-sm" style={{ color: "#c5c8d6" }}>{a}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-sm mb-3" style={{ color: "#8b8fa0" }}>Like what you see?</p>
          <a href="#contact"
            className="group inline-flex items-center gap-2 px-7 py-3 rounded-full font-display font-semibold text-white transition-all duration-300 hover:-translate-y-1"
            style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))`, boxShadow: `0 10px 30px color-mix(in srgb, var(--accent) 25%, transparent)` }}>
            Let's Get in Touch
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
