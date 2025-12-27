"use client";

import { motion } from "framer-motion";
import { Brain, Sparkles, Zap, ChevronRight, Users, Star, Clock, Shield } from "lucide-react";
import { useSimulation } from "@/store/simulation";

interface PathSelectionProps {
    onSelect?: (mode: "curated" | "custom") => void;
}

export function PathSelection({ onSelect }: PathSelectionProps) {
    const { setPath, nextScreen, addDecision, eventLabel, smartInput } = useSimulation();

    const handleCuratedSelect = () => {
        setPath("curated");
        addDecision({
            agentId: 'memory-engine',
            agentName: 'Memory Engine',
            type: 'ai',
            message: `User chose Curated path. Loading AI-matched packages for ${smartInput.guestCount} guests...`
        });
        if (onSelect) onSelect("curated");
        nextScreen();
    };

    const handleCustomSelect = () => {
        setPath("custom");
        addDecision({
            agentId: 'memory-engine',
            agentName: 'Memory Engine',
            type: 'user',
            message: "User chose to build from scratch. Preparing vendor options..."
        });
        if (onSelect) onSelect("custom");
        nextScreen();
    };

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="text-center mb-3">
                <h2 className="text-base font-bold text-white">Choose Your Path</h2>
                <p className="text-[9px] text-slate-400">How would you like to plan your {eventLabel?.toLowerCase() || 'event'}?</p>
            </div>

            {/* AI Recommendation Badge */}
            <motion.div
                className="mx-auto mb-3 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[9px]"
                style={{
                    background: "linear-gradient(90deg, rgba(108,92,231,0.2), rgba(142,45,226,0.3))",
                    border: "1px solid rgba(108,92,231,0.4)"
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
            >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span className="text-purple-200">92% of similar events chose Curated</span>
            </motion.div>

            {/* Path Cards */}
            <div className="space-y-3 flex-1">
                {/* Curated Path - Recommended */}
                <motion.button
                    onClick={handleCuratedSelect}
                    className="w-full p-3 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/40 text-left transition-all hover:border-indigo-400/60 active:scale-[0.98] relative overflow-hidden"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {/* Recommended Badge */}
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-indigo-500 rounded text-[8px] font-bold text-white">
                        RECOMMENDED
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 pr-16">
                            <h3 className="text-sm font-bold text-white mb-0.5">Show Me Perfect Packages</h3>
                            <p className="text-[9px] text-slate-400 mb-2">AI has matched 3 complete packages for your event</p>

                            <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-[9px] text-indigo-300">
                                    <Star className="w-2.5 h-2.5" /> All vendors pre-selected
                                </div>
                                <div className="flex items-center gap-1.5 text-[9px] text-indigo-300">
                                    <Users className="w-2.5 h-2.5" /> 127 events used this
                                </div>
                                <div className="flex items-center gap-1.5 text-[9px] text-indigo-300">
                                    <Clock className="w-2.5 h-2.5" /> 15% faster booking
                                </div>
                                <div className="flex items-center gap-1.5 text-[9px] text-indigo-300">
                                    <Shield className="w-2.5 h-2.5" /> Proven combinations
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] text-indigo-400 font-medium">View Smart Packages</span>
                        <ChevronRight className="w-4 h-4 text-indigo-400" />
                    </div>
                </motion.button>

                {/* Custom Path */}
                <motion.button
                    onClick={handleCustomSelect}
                    className="w-full p-3 rounded-2xl bg-slate-900/60 border border-white/10 text-left transition-all hover:border-white/20 active:scale-[0.98]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700">
                            <Zap className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-sm font-bold text-white mb-0.5">I&apos;ll Build It Myself</h3>
                            <p className="text-[9px] text-slate-400 mb-2">Pick each service individually</p>

                            <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
                                    <Star className="w-2.5 h-2.5" /> Full control
                                </div>
                                <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
                                    <Users className="w-2.5 h-2.5" /> Mix & match vendors
                                </div>
                                <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
                                    <Zap className="w-2.5 h-2.5" /> See all options
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-medium">Start Building</span>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                </motion.button>
            </div>

            {/* Bottom Info */}
            <motion.div
                className="mt-3 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <p className="text-[9px] text-slate-500">
                    💡 You can swap individual items in Curated packages
                </p>
            </motion.div>
        </motion.div>
    );
}

export default PathSelection;
