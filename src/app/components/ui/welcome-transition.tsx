import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { useNavTheme } from "../../nav-theme-context";
import { useLang } from "../../lang-context";
import sertaSowieImg from "../../../imports/SOWIE.webp";
import { playSFX } from "../../utils/sfx";

export function WelcomeTransition({
  show,
  name,
  onComplete,
}: {
  show: boolean;
  name: string;
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState("hidden");
  const { theme } = useNavTheme();
  const { t } = useLang();

  useEffect(() => {
    if (show) {
      setPhase("appear");
      playSFX("pop");

      const blinkTimeout = setTimeout(() => {
        setPhase("blink");
        playSFX("click", 0.3);
      }, 600);
      const mouthExpandTimeout = setTimeout(
        () => {
          setPhase("mouthExpand");
          playSFX("swoosh", 0.8);
        },
        1200,
      );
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
              className="font-black text-4xl sm:text-5xl mb-8 z-20 drop-shadow-sm text-center px-4"
              style={{ color: theme.headingColor }}
            >
              {t("welcomeBack")}, {name}!
            </motion.h2>

            {/* Mascot character container */}
            <motion.div
              initial={{ scale: 0, y: 50 }}
              animate={
                phase === "mouthExpand" 
                  ? { scale: [1, 2, 8], y: [0, 50, 200], opacity: [1, 1, 0] } 
                  : { scale: 1, y: 0 }
              }
              transition={
                phase === "mouthExpand"
                  ? { duration: 1.5, ease: "easeIn" }
                  : { type: "spring", stiffness: 200, damping: 20 }
              }
              className="relative z-10 w-64 h-64 flex flex-col items-center justify-center"
            >
              {/* Mascot Image */}
              <div className="absolute inset-0 z-0 flex items-center justify-center">
                <img 
                  src={sertaSowieImg} 
                  alt="SOWIE" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>

              {/* Character Face Elements (Mouth Portal only) */}
              <div className="relative z-10 w-full h-full flex flex-col items-center">
                
                {/* Mouth / Portal - positioned over image mouth/beak */}
                <div className="relative mt-[142px] flex items-center justify-center w-full h-12">
                  <motion.div
                    className="rounded-full absolute flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: theme.headingColor }}
                    initial={{ width: 12, height: 6 }}
                    animate={
                      phase === "mouthExpand"
                        ? {
                            width: [12, 80, 400, 5000],
                            height: [6, 80, 400, 5000],
                            opacity: [1, 1, 1, 1],
                          }
                        : { width: 12, height: 6 }
                    }
                    transition={
                      phase === "mouthExpand"
                        ? {
                            duration: 1.5,
                            times: [0, 0.3, 0.6, 1],
                            ease: "easeIn",
                          }
                        : { duration: 0.3 }
                    }
                  >
                    {/* Cute tongue, disappears when expanding */}
                    <motion.div
                      className="absolute bottom-0 w-6 h-3 bg-pink-400 rounded-t-full"
                      animate={{ opacity: phase === "mouthExpand" ? 0 : 1 }}
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background that fills screen after mouth expands, just to overlap everything seamlessly */}
      <motion.div
        className="absolute inset-0 z-[60]"
        style={{ backgroundColor: theme.headingColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "mouthExpand" ? 1 : 0 }}
        transition={{ delay: 0.8, duration: 0.2 }}
      />
    </div>
  );
}
