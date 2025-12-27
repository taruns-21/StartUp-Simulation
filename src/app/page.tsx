"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DualPanel } from "@/components/simulation/DualPanel";
import { PhoneView } from "@/components/simulation/PhoneView";
import { ControlRoom } from "@/components/simulation/ControlRoom";
import { useSimulation } from "@/store/simulation";
import { useOrchestration } from "@/hooks/useOrchestration";

// Screens
import { EventSelection } from "@/screens/EventSelection";
import { SmartInputForm } from "@/screens/SmartInputForm";
import { PathSelection } from "@/screens/PathSelection";
import { PackageSelection } from "@/screens/curated/PackageSelection";
import { PackageDetails } from "@/screens/curated/PackageDetails";
import { AddOns } from "@/screens/curated/AddOns";
import { VenueSelection } from "@/screens/VenueSelection";
import { CateringSelection } from "@/screens/custom/CateringSelection";
import { PhotographySelection } from "@/screens/custom/PhotographySelection";
import { EntertainmentSelection } from "@/screens/custom/EntertainmentSelection";
import { MakeoverSelection } from "@/screens/custom/MakeoverSelection";
import { FinalReview } from "@/screens/FinalReview";
import { ResourceLock } from "@/screens/ResourceLock";
import { PaymentConfirmation } from "@/screens/PaymentConfirmation";

export default function Home() {
  const { currentScreen, direction, selectedPath } = useSimulation();

  // Trigger orchestration effects
  useOrchestration(currentScreen);

  const animationVariants = {
    initial: { opacity: 0, x: direction > 0 ? 100 : -100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: direction > 0 ? -100 : 100 },
  };

  const renderScreen = () => {
    // Screen 0: Event Selection
    if (currentScreen === 0) {
      return (
        <motion.div key="event-selection" {...animationVariants} transition={{ duration: 0.35 }}>
          <EventSelection />
        </motion.div>
      );
    }

    // Screen 1: Smart Input Form
    if (currentScreen === 1) {
      return (
        <motion.div key="smart-input" {...animationVariants} transition={{ duration: 0.35 }}>
          <SmartInputForm />
        </motion.div>
      );
    }

    // Screen 2: Path Selection
    if (currentScreen === 2) {
      return (
        <motion.div key="path-selection" {...animationVariants} transition={{ duration: 0.35 }}>
          <PathSelection />
        </motion.div>
      );
    }

    // CURATED PATH: 3 → PackageSelection, 4 → PackageDetails, 5 → AddOns, 6 → FinalReview, 7 → ResourceLock, 8 → Payment
    if (selectedPath === 'curated') {
      if (currentScreen === 3) {
        return (
          <motion.div key="package-selection" {...animationVariants} transition={{ duration: 0.35 }}>
            <PackageSelection />
          </motion.div>
        );
      }
      if (currentScreen === 4) {
        return (
          <motion.div key="package-details" {...animationVariants} transition={{ duration: 0.35 }}>
            <PackageDetails />
          </motion.div>
        );
      }
      if (currentScreen === 5) {
        return (
          <motion.div key="add-ons" {...animationVariants} transition={{ duration: 0.35 }}>
            <AddOns />
          </motion.div>
        );
      }
      if (currentScreen === 6) {
        return (
          <motion.div key="final-review" {...animationVariants} transition={{ duration: 0.35 }}>
            <FinalReview />
          </motion.div>
        );
      }
      if (currentScreen === 7) {
        return (
          <motion.div key="resource-lock" {...animationVariants} transition={{ duration: 0.35 }}>
            <ResourceLock />
          </motion.div>
        );
      }
      if (currentScreen >= 8) {
        return (
          <motion.div key="payment-confirmation" {...animationVariants} transition={{ duration: 0.35 }}>
            <PaymentConfirmation />
          </motion.div>
        );
      }
    }

    // CUSTOM PATH: 3 → Venue, 4 → Catering, 5 → Photography, 6 → Entertainment, 7 → Makeover, 8 → FinalReview, 9 → ResourceLock, 10 → Payment
    if (selectedPath === 'custom') {
      if (currentScreen === 3) {
        return (
          <motion.div key="venue-selection" {...animationVariants} transition={{ duration: 0.35 }}>
            <VenueSelection />
          </motion.div>
        );
      }
      if (currentScreen === 4) {
        return (
          <motion.div key="catering-selection" {...animationVariants} transition={{ duration: 0.35 }}>
            <CateringSelection />
          </motion.div>
        );
      }
      if (currentScreen === 5) {
        return (
          <motion.div key="photography-selection" {...animationVariants} transition={{ duration: 0.35 }}>
            <PhotographySelection />
          </motion.div>
        );
      }
      if (currentScreen === 6) {
        return (
          <motion.div key="entertainment-selection" {...animationVariants} transition={{ duration: 0.35 }}>
            <EntertainmentSelection />
          </motion.div>
        );
      }
      if (currentScreen === 7) {
        return (
          <motion.div key="makeover-selection" {...animationVariants} transition={{ duration: 0.35 }}>
            <MakeoverSelection />
          </motion.div>
        );
      }
      if (currentScreen === 8) {
        return (
          <motion.div key="final-review" {...animationVariants} transition={{ duration: 0.35 }}>
            <FinalReview />
          </motion.div>
        );
      }
      if (currentScreen === 9) {
        return (
          <motion.div key="resource-lock" {...animationVariants} transition={{ duration: 0.35 }}>
            <ResourceLock />
          </motion.div>
        );
      }
      if (currentScreen >= 10) {
        return (
          <motion.div key="payment-confirmation" {...animationVariants} transition={{ duration: 0.35 }}>
            <PaymentConfirmation />
          </motion.div>
        );
      }
    }

    // Fallback
    return (
      <motion.div key="event-selection" {...animationVariants} transition={{ duration: 0.35 }}>
        <EventSelection />
      </motion.div>
    );
  };

  return (
    <DualPanel
      phone={
        <PhoneView>
          <AnimatePresence mode="wait">
            {renderScreen()}
          </AnimatePresence>
        </PhoneView>
      }
      controlRoom={<ControlRoom />}
    />
  );
}
