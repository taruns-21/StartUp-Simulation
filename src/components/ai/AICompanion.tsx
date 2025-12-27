"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { tooltipAnimation } from "@/lib/animations";

interface AICompanionProps {
    step: number;
}

const tips: Record<number, string> = {
    0: "I've analyzed 450k events. Pick a category to see top-performing templates.",
    1: "This 'Royal Palace' template was used by 12 couples in your budget range!",
    2: "Tip: Weekday events save ~20% on venue costs.",
    3: "I recommend locking the Venue first. High demand for this date!",
    4: "All compliance checks passed. Vendor contracts are ready.",
    5: "Great choice! I'll remind you when the next milestone is due."
};

export function AICompanion({ step }: AICompanionProps) {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <div className="absolute bottom-3 right-3 z-40">
            <div className="relative">
                {/* Floating Button - smaller size */}
                <motion.button
                    className="relative w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
                    style={{
                        background: "rgba(30, 41, 59, 0.9)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(99, 102, 241, 0.4)",
                        boxShadow: "0 6px 20px rgba(99, 102, 241, 0.25)"
                    }}
                    onMouseEnter={() => setShowTooltip(true)}
                    onMouseLeave={() => setShowTooltip(false)}
                    onClick={() => setShowTooltip(!showTooltip)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {/* Ping animation */}
                    <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-10" />

                    {/* Icon - smaller */}
                    <Sparkles className="w-4 h-4 text-indigo-400" />

                    {/* Status dot - smaller */}
                    <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900" />
                </motion.button>

                {/* Tooltip */}
                <AnimatePresence>
                    {showTooltip && (
                        <motion.div
                            className="absolute bottom-16 right-0 w-64 p-4 rounded-xl shadow-2xl"
                            style={{
                                background: "rgba(15, 23, 42, 0.95)",
                                backdropFilter: "blur(16px)",
                                border: "1px solid rgba(71, 85, 105, 0.5)"
                            }}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Header */}
                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-700">
                                <span className="text-[10px] uppercase font-bold text-slate-400">
                                    AI Companion
                                </span>
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            </div>

                            {/* Message */}
                            <p className="text-xs text-slate-300 leading-relaxed">
                                {tips[step] || tips[0]}
                            </p>

                            {/* Arrow */}
                            <div
                                className="absolute -bottom-1.5 right-5 w-3 h-3 rotate-45"
                                style={{
                                    background: "rgba(15, 23, 42, 0.95)",
                                    borderRight: "1px solid rgba(71, 85, 105, 0.5)",
                                    borderBottom: "1px solid rgba(71, 85, 105, 0.5)"
                                }}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default AICompanion;
