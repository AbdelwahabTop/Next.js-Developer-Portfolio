import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ease = "easeInOut";

// Three panels sweep across between pages: amber covers the old page, then all three uncover the new one.
const Panels = () => {
  if (useReducedMotion()) return null;
  return (
    <div aria-hidden="true">
      <motion.div
        className="fixed right-full top-0 z-50 h-screen w-screen bg-primaryDark"
        initial={{ x: "100%", width: "100%" }}
        animate={{ x: "0%", width: "0%" }}
        exit={{ x: ["0%", "100%"], width: ["0%", "100%"] }}
        transition={{ duration: 0.5, ease }}
      />
      {["z-40 bg-light", "z-30 bg-dark"].map((className, index) => (
        <motion.div
          key={className}
          className={`fixed right-full top-0 h-screen w-screen ${className}`}
          initial={{ x: "100%", width: "100%" }}
          animate={{ x: "0%", width: "0%" }}
          transition={{ delay: 0.1 * (index + 1), duration: 0.5, ease }}
        />
      ))}
    </div>
  );
};

// Internal links use scroll={false}: the jump to the top happens here, once the old page is covered.
// initial={false} shows the first page at once, without waiting for JavaScript to uncover it.
const PageTransition = ({ pageKey, children }) => (
  <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
    <motion.div key={pageKey}>
      <Panels />
      {children}
    </motion.div>
  </AnimatePresence>
);

export default PageTransition;
