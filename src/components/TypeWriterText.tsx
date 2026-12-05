import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TypeWriterTextProps {
  text: string;
  className?: string;
  /** Milliseconds per character. */
  speed?: number;
}

/**
 * Typewriter effect without layout shift or lost content:
 * the full text is always rendered (invisible) to reserve its final height and to be
 * read by screen readers and crawlers; the typed copy is a decorative overlay.
 */
export function TypeWriterText({ text, className = "", speed = 30 }: TypeWriterTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(text.length);
      return;
    }
    if (count >= text.length) return;
    const timeout = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(timeout);
  }, [count, text, speed, prefersReducedMotion]);

  return (
    <p className={`relative ${className}`}>
      {/* Reserves the final size; exposed to assistive tech and crawlers */}
      <span className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, count)}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="inline-block w-0.5 bg-primary ml-1"
        >
          &nbsp;
        </motion.span>
      </span>
    </p>
  );
}
