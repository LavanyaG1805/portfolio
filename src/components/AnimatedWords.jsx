import { motion } from "framer-motion";
import { wordContainer, wordItem } from "../data/animations";

// Reveals a string word-by-word with a staggered rise-in effect
export default function AnimatedWords({ text, className = "", style = {}, delay = 0 }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block", ...style }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: delay } } }}
      initial="hidden"
      animate="show"
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={wordItem} style={{ display: "inline-block", marginRight: "0.28em" }}>
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
