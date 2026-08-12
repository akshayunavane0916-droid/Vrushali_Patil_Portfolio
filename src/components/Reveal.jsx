import { motion, useReducedMotion } from "framer-motion";

/**
 * Small wrapper that fades content in on scroll,
 * while respecting the user's reduced-motion preference.
 */

export default function Reveal({
  children,
  delay = 0,
  className,
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className || ""}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              y: 18,
            }
      }
      whileInView={
        reduced
          ? {}
          : {
              opacity: 1,
              y: 0,
            }
      }
      viewport={{
        once: true,
        margin: "-80px",
      }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}