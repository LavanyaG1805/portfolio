import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Each page gets a contextual, catchy CTA that leads to the next logical page.
const cta = {
  "/": {
    to: "/skills",
    kicker: "Curious what I work with?",
    label: "Explore My Skills",
  },
  "/skills": {
    to: "/projects",
    kicker: "See these skills in action",
    label: "Browse My Projects",
  },
  "/projects": {
    to: "/experience",
    kicker: "Where I've applied all this",
    label: "See My Experience",
  },
  "/experience": {
    to: "/publications",
    kicker: "Beyond the day job",
    label: "Read My Research",
  },
  "/publications": {
    to: "/education",
    kicker: "The foundation behind it all",
    label: "View My Education",
  },
  "/education": {
    to: "/contact",
    kicker: "Like what you see?",
    label: "Let's Get in Touch",
  },
  // /contact intentionally has no CTA — it's the end of the journey
};

export default function PageNav() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  const next = cta[location.pathname];
  if (!next) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 pb-20 w-full flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <p className="text-sm mb-4" style={{ color: "#8b8fa0" }}>{next.kicker}</p>
        <Link
          to={next.to}
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-display font-semibold text-white transition-all duration-300 hover:-translate-y-1"
          style={{
            background: `linear-gradient(135deg, var(--accent), var(--accent-soft))`,
            boxShadow: `0 10px 40px color-mix(in srgb, var(--accent) 30%, transparent)`,
          }}
        >
          {next.label}
          <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
        </Link>
      </motion.div>
    </div>
  );
}
