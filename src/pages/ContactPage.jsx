import { motion } from "framer-motion";
import { personal } from "../data/portfolio";
import { Github, Linkedin, Mail, Phone, ArrowRight } from "lucide-react";
import SmartContactLink from "../components/SmartContactLink";

export default function ContactPage() {
  return (
    <div className="relative py-20 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative p-8 sm:p-12 lg:p-16 rounded-[2rem] overflow-hidden text-center card-warm">
            <div className="absolute inset-0 opacity-[0.08]" style={{ background: `linear-gradient(135deg, var(--accent), var(--warm))` }} />

            <div className="relative">
              <p className="font-mono text-sm mb-3 tracking-widest uppercase" style={{ color: "var(--accent-soft)" }}>Let's connect</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: "#f2f3f7" }}>Want to Connect?</h2>
              <p className="text-base sm:text-lg mb-8 max-w-lg mx-auto leading-relaxed" style={{ color: "#a8acbd" }}>
                I'm always open to connecting with people working in data engineering, agentic AI, or enterprise AI adoption.
              </p>

              {/* Say Hello — copies email + opens Gmail */}
              <SmartContactLink type="email" value={personal.email}
                className="group inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full font-display font-semibold text-white text-base sm:text-lg transition-all duration-300 hover:-translate-y-1 mb-10"
                style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))`, boxShadow: `0 10px 40px color-mix(in srgb, var(--accent) 30%, transparent)` }}>
                <Mail size={20} /> Say Hello
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </SmartContactLink>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-6 border-t border-white/5">
                <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
                  style={{ color: "#8b8fa0" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
                  <Github size={20} />
                </a>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
                  style={{ color: "#8b8fa0" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
                  <Linkedin size={20} />
                </a>
                <SmartContactLink type="email" value={personal.email} aria-label="Email"
                  className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
                  style={{ color: "#8b8fa0" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
                  <Mail size={20} />
                </SmartContactLink>
                <SmartContactLink type="phone" value={personal.phone} aria-label="Phone"
                  className="p-3 rounded-full card-warm transition-all duration-300 hover:-translate-y-1"
                  style={{ color: "#8b8fa0" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-soft)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8fa0")}>
                  <Phone size={20} />
                </SmartContactLink>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
