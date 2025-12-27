"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DualPanel } from "@/components/simulation/DualPanel";
import { PhoneView } from "@/components/simulation/PhoneView";
import { ControlRoom } from "@/components/simulation/ControlRoom";
import { EventSelection } from "@/screens/EventSelection";
import { Templates } from "@/screens/Templates";
import { Basics } from "@/screens/Basics";
import { VenueSelection } from "@/screens/VenueSelection";
import { Builder } from "@/screens/Builder";
import { Summary } from "@/screens/Summary";
import { LockConfirmation } from "@/screens/LockConfirmation";
import { useSimulation } from "@/store/simulation";
import { useOrchestration } from "@/hooks/useOrchestration";

export default function Home() {
  const { currentScreen, direction, setPathTaken } = useSimulation();

  // Trigger orchestration effects
  useOrchestration(currentScreen);

  const handleTemplateSelect = (mode: "template" | "scratch") => {
    setPathTaken(mode);
  };

  const animationVariants = {
    initial: { opacity: 0, x: direction > 0 ? 100 : -100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: direction > 0 ? -100 : 100 },
  };

  return (
    <DualPanel
      phone={
        <PhoneView>
          <AnimatePresence mode="wait">
            {currentScreen === 0 && (
              <motion.div
                key="event-selection"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <EventSelection onSelect={() => { }} />
              </motion.div>
            )}
            {currentScreen === 1 && (
              <motion.div
                key="templates"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <Templates onSelect={handleTemplateSelect} />
              </motion.div>
            )}
            {currentScreen === 2 && (
              <motion.div
                key="basics"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <Basics onNext={() => { }} />
              </motion.div>
            )}
            {currentScreen === 3 && (
              <motion.div
                key="venue-selection"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <VenueSelection />
              </motion.div>
            )}
            {currentScreen === 4 && (
              <motion.div
                key="builder"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <Builder step={currentScreen} onNext={() => { }} mode="template" />
              </motion.div>
            )}
            {currentScreen === 5 && (
              <motion.div
                key="summary"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <Summary />
              </motion.div>
            )}
            {currentScreen === 6 && (
              <motion.div
                key="lock-confirmation"
                {...animationVariants}
                transition={{ duration: 0.35 }}
              >
                <LockConfirmation />
              </motion.div>
            )}
          </AnimatePresence>
        </PhoneView>
      }
      controlRoom={<ControlRoom />}
    />
  );
}
