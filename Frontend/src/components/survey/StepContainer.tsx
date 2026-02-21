import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface StepContainerProps {
  currentStep: number;
  children: ReactNode;
}

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export default function StepContainer({ currentStep, children }: StepContainerProps) {
  return (
    <AnimatePresence mode="wait" custom={1}>
      <motion.div
        key={currentStep}
        custom={1}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
