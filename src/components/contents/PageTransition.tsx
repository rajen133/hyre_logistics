import { motion } from "framer-motion";
import { useScreenSize } from "hooks";

const PageTransition = ({
  children,
  transactionType,
}: {
  children: any;
  transactionType?: "slideUpFade" | "slideRightFade";
}) => {
  const { isSmScreen } = useScreenSize();
  const variants = (() => {
    switch (transactionType) {
      case "slideRightFade":
        return {
          initial: {
            x: "20vw", // Reduced distance for subtler entry
            opacity: 0.7, // Slightly transparent on entry
          },
          in: {
            x: 0,
            opacity: 1,
            transition: {
              type: "spring", // Spring physics for natural bounce
              damping: 15, // Controls "bounciness" (lower = more bounce)
              stiffness: 100, // Snap intensity
            },
          },
          out: {
            x: "-15vw", // Slide slightly left on exit
            opacity: 0,
            transition: {
              type: "tween", // Smooth fade-out
              ease: "easeIn",
              duration: 0.2, // Faster exit
            },
          },
        };
      default:
        return {
          initial: {
            y: "5vh", // Tiny offset for subtle entry
            opacity: 0.9, // Slightly transparent
          },
          in: {
            y: 0,
            opacity: 1,
            transition: {
              type: "spring",
              damping: 25, // Less bounce for speed
              stiffness: 250, // Snappier movement
              mass: 0.3, // Lighter feel
              duration: 0.3, // Cap spring duration
            },
          },
          out: {
            y: "5vh", // Minimal downward exit (not full screen)
            opacity: 0,
            transition: {
              type: "tween",
              ease: "easeInOut",
              duration: 0.15, // Ultra-fast exit
            },
          },
        };
    }
  })();

  if (!isSmScreen) return children;
  return (
    <motion.div
      initial="initial"
      animate="in"
      key={window.location.pathname} // ← Unique key per route
      exit="out"
      variants={variants}
      transition={{
        type: "spring", // Default spring for all animations
        damping: 15,
        stiffness: 100,
      }}
      className="h-full w-full hide-scrollbar overflow-hidden" // Prevent scroll during transition
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
