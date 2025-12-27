"use client";

import { motion } from "framer-motion";
import { Music, Star, Check, ChevronRight, Volume2, AlertCircle } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockEntertainment } from "@/lib/mockData";
import type { Service } from "@/lib/types";

interface EntertainmentSelectionProps {
    onNext?: () => void;
}

export function EntertainmentSelection({ onNext }: EntertainmentSelectionProps) {
    const { selectEntertainment, selectedEntertainment, selectedVenue, nextScreen, addDecision } = useSimulation();

    const handleSelect = (entertainment: Service) => {
        selectEntertainment(entertainment);

        addDecision({
            agentId: 'clash-predictor',
            agentName: 'Clash Predictor',
            type: 'ai',
            message: `Selected ${entertainment.name}. ${selectedVenue ? `Checking compatibility with ${selectedVenue.name}...` : ''}`
        });

        // Check venue compatibility
        if (selectedVenue?.restrictions?.some(r => r.toLowerCase().includes('music'))) {
            addDecision({
                agentId: 'clash-predictor',
                agentName: 'Clash Predictor',
                type: 'warning',
                message: `⚠️ Note: ${selectedVenue.name} has music restrictions. DJ adjusted to comply.`
            });
        }

        if (onNext) onNext();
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
            <div className="mb-2">
                <h2 className="text-sm font-bold text-white">Select Entertainment</h2>
                <p className="text-[9px] text-slate-400">Music & performance for your event</p>
            </div>

            {/* Venue Compatibility Notice */}
            {selectedVenue?.restrictions?.some(r => r.toLowerCase().includes('music')) && (
                <motion.div
                    className="mb-2 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-start gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                        <div className="text-[10px] text-amber-400 font-medium">Venue Restriction</div>
                        <div className="text-[9px] text-amber-300/70">
                            {selectedVenue.name}: Music allowed till 11 PM
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Entertainment Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {mockEntertainment.map((entertainment, index) => (
                    <motion.button
                        key={entertainment.id}
                        onClick={() => handleSelect(entertainment)}
                        className={`w-full p-3 rounded-xl text-left transition-all active:scale-[0.98] ${selectedEntertainment?.id === entertainment.id
                                ? 'bg-purple-500/20 border border-purple-500/50'
                                : 'bg-slate-900/60 border border-slate-800/50 hover:border-purple-500/30'
                            }`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center shrink-0">
                                <Music className="w-5 h-5 text-purple-400" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xs font-bold text-white">{entertainment.name}</h3>
                                        <p className="text-[9px] text-slate-400">{entertainment.style}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold text-emerald-400">
                                            ₹{(entertainment.price / 1000).toFixed(0)}k
                                        </div>
                                    </div>
                                </div>

                                {/* Rating & Badges */}
                                <div className="mt-1.5 flex items-center gap-2">
                                    <span className="flex items-center gap-0.5 text-[9px] text-slate-400">
                                        <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                        {entertainment.rating}
                                    </span>
                                    {entertainment.badges.map(badge => (
                                        <span key={badge} className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${badge === 'premium' ? 'bg-amber-500/20 text-amber-400' :
                                                badge === 'verified' ? 'bg-emerald-500/20 text-emerald-400' :
                                                    'bg-indigo-500/20 text-indigo-400'
                                            }`}>
                                            {badge}
                                        </span>
                                    ))}
                                </div>

                                {/* Includes */}
                                {entertainment.includes && (
                                    <div className="mt-1.5 space-y-0.5">
                                        {entertainment.includes.slice(0, 3).map((item, i) => (
                                            <div key={i} className="flex items-center gap-1 text-[8px] text-slate-400">
                                                <Check className="w-2.5 h-2.5 text-emerald-400" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Sample Playlist */}
                                <div className="mt-2 flex items-center gap-1 text-[9px] text-purple-400">
                                    <Volume2 className="w-3 h-3" />
                                    Play Sample Mix
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                        </div>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}

export default EntertainmentSelection;
