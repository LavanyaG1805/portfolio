import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <p className="font-display text-8xl font-black mb-4 bg-clip-text text-transparent"
          style={{ backgroundImage: `linear-gradient(135deg, var(--accent), var(--warm))` }}>
          404
        </p>
        <h1 className="font-display text-2xl font-bold mb-3" style={{ color: "#f2f3f7" }}>
          This page took a wrong turn
        </h1>
        <p className="mb-8" style={{ color: "#a8acbd" }}>
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>
        <Link to="/"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-display font-medium text-white transition-all duration-300 hover:-translate-y-0.5"
          style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-soft))` }}>
          <Home size={16} />
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
