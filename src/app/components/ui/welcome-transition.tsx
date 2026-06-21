import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export function WelcomeTransition({ show, name, onComplete }: { show: boolean, name: string, onComplete: () => void }) {
  const [phase, setPhase] = useState("hidden");

  useEffect(() => {
    if (show) {
      setPhase("appear");
      
      const blinkTimeout = setTimeout(() => setPhase("blink"), 600);
      const mouthExpandTimeout = setTimeout(() => setPhase("mouthExpand"), 1200);
      const completeTimeout = setTimeout(() => {
        onComplete();
      }, 2200);

      return () => {
        clearTimeout(blinkTimeout);
        clearTimeout(mouthExpandTimeout);
        clearTimeout(completeTimeout);
      };
    } else {
      setPhase("hidden");
    }
  }, [show]); // Removing onComplete to prevent infinite re-triggering if parent passes a new function reference every render

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-white/90 backdrop-blur-md flex items-center justify-center flex-col origin-center"
          >
            <motion.h2 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: -100, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-emerald-700 font-black text-4xl sm:text-5xl mb-8 z-20 drop-shadow-sm text-center px-4"
            >
              Welcome back, {name}!
            </motion.h2>

            {/* Trash character container */}
            <motion.div 
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative z-10 w-48 h-60 bg-gradient-to-b from-emerald-300 to-emerald-500 rounded-b-3xl rounded-t-xl border-8 border-emerald-600 shadow-xl flex flex-col items-center justify-center"
            >
              {/* Trash Can Lid */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-10 bg-emerald-500 rounded-full border-[6px] border-emerald-700 shadow-lg">
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-16 h-5 bg-emerald-600 rounded-t-2xl border-t-[6px] border-l-[6px] border-r-[6px] border-emerald-700" />
              </div>

              {/* Eyes */}
              <div className="flex gap-10 mt-2">
                <motion.div 
                  className="w-5 h-7 bg-emerald-900 rounded-full"
                  animate={phase === "blink" ? { scaleY: [1, 0.1, 1], transition: { duration: 0.3 } } : { scaleY: 1 }}
                />
                <motion.div 
                  className="w-5 h-7 bg-emerald-900 rounded-full"
                  animate={phase === "blink" ? { scaleY: [1, 0.1, 1], transition: { duration: 0.3 } } : { scaleY: 1 }}
                />
              </div>

              {/* Mouth */}
              <motion.div
                className="mt-6 rounded-full bg-emerald-900 absolute"
                style={{ top: "45%" }}
                initial={{ width: 12, height: 12 }}
                animate={
                  phase === "mouthExpand"
                    ? {
                        width: [12, 60, 150, 3000],
                        height: [12, 60, 150, 3000],
                        opacity: [1, 1, 1, 1]
                      }
                    : { width: 12, height: 12 }
                }
                transition={
                  phase === "mouthExpand"
                    ? { duration: 1.2, ease: "easeInOut", times: [0, 0.3, 0.6, 1] }
                    : { duration: 0 }
                }
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Background that fills screen after mouth expands, just to overlap everything seamlessly */}
      <motion.div 
        className="absolute inset-0 bg-emerald-900 z-[60]"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "mouthExpand" ? 1 : 0 }}
        transition={{ delay: 0.8, duration: 0.2 }}
      />
    </div>
  );
}
