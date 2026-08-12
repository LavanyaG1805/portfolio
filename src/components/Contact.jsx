import { motion } from "framer-motion";
import { personal, certifications, achievements, education } from "../data/portfolio";
import { GraduationCap, Award, BadgeCheck, Github, Linkedin, Mail, Phone, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <>
      {/* ===== EDUCATION (own section) ===== */}
      <section id="education" className="relative py-28 px-6">
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>My journey</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: "#f2f3f7" }}>Education</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-7 rounded-3xl card-warm glow-border transition-all duration-300 hover:-translate-y-1"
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
        </div>
      </section>

      {/* ===== CERTS & ACHIEVEMENTS ===== */}
      <section className="relative py-16 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-7">
              <BadgeCheck size={20} style={{ color: "var(--accent-soft)" }} />
              <h3 className="font-display text-xl font-bold" style={{ color: "#f2f3f7" }}>Certifications</h3>
            </div>
            <div className="space-y-3">
              {certifications.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="flex items-center gap-3 p-4 rounded-2xl card-warm">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                  <span className="text-sm" style={{ color: "#c5c8d6" }}>{c}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="flex items-center gap-3 mb-7">
              <Award size={20} style={{ color: "var(--warm)" }} />
              <h3 className="font-display text-xl font-bold" style={{ color: "#f2f3f7" }}>Achievements</h3>
            </div>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="flex items-start gap-3 p-4 rounded-2xl card-warm">
                  <span style={{ color: "var(--warm)" }} className="mt-0.5 flex-shrink-0">★</span>
                  <span className="text-sm" style={{ color: "#c5c8d6" }}>{a}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT (own section — nav target) ===== */}
      <section id="contact" className="relative py-28 px-6">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto">
          <div className="relative p-12 sm:p-16 rounded-[2rem] overflow-hidden text-center card-warm">
            <div className="absolute inset-0 opacity-[0.08]" style={{ background: `linear-gradient(135deg, var(--accent), var(--warm))` }} />

            <div className="relative">
              <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>Let's connect</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-5" style={{ color: "#f2f3f7" }}>Want to Connect?</h2>
              <p className="text-lg mb-10 max-w-lg mx-auto leading-relaxed" style={{ color: "#a8acbd" }}>
                I'm always open to connecting with people working in data engineering, agentic AI, or enterprise AI adoption.
              </p>

              <a href={`mailto:${personal.email}`}
                className="group inline-flex items-center gap-3 px-10 py-4 rounded-full font-display font-semibold text-white text-lg transition-all duration-300 hover:-translate-y-1 mb-10"
                style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))`, boxShadow: `0 10px 40px color-mix(in srgb, var(--accent) 30%, transparent)` }}>
                <Mail size={20} /> Say Hello
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-center justify-center gap-3 pt-8 border-t border-white/5">
                {[
                  { icon: Github, href: personal.github },
                  { icon: Linkedin, href: personal.linkedin },
                  { icon: Mail, href: `mailto:${personal.email}` },
                  { icon: Phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
                ].map(({ icon: Icon, href }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                    className="p-3.5 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
                    style={{ color: "#8b8fa0" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
