"use client";

import { motion } from "framer-motion";
import { Camera, Star, Check, ChevronRight, Play } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockPhotographers } from "@/lib/mockData";
import type { Service } from "@/lib/types";

interface PhotographySelectionProps {
    onNext?: () => void;
}

export function PhotographySelection({ onNext }: PhotographySelectionProps) {
    const { selectPhotographer, selectedPhotographer, nextScreen, addDecision } = useSimulation();

    const handleSelect = (photographer: Service) => {
        selectPhotographer(photographer);

        addDecision({
            agentId: 'venue-checker',
            agentName: 'Venue Checker',
            type: 'ai',
            message: `Selected ${photographer.name} (${photographer.style}). ₹${(photographer.price / 1000).toFixed(0)}k`
        });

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
                <h2 className="text-sm font-bold text-white">Select Photography</h2>
                <p className="text-[9px] text-slate-400">Capture your special moments</p>
            </div>

            {/* Photographer Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {mockPhotographers.map((photographer, index) => (
                    <motion.button
                        key={photographer.id}
                        onClick={() => handleSelect(photographer)}
                        className={`w-full p-3 rounded-xl text-left transition-all active:scale-[0.98] ${selectedPhotographer?.id === photographer.id
                                ? 'bg-pink-500/20 border border-pink-500/50'
                                : 'bg-slate-900/60 border border-slate-800/50 hover:border-pink-500/30'
                            }`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center shrink-0">
                                <Camera className="w-5 h-5 text-pink-400" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xs font-bold text-white">{photographer.name}</h3>
                                        <p className="text-[9px] text-slate-400">{photographer.style}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold text-emerald-400">
                                            ₹{(photographer.price / 1000).toFixed(0)}k
                                        </div>
                                    </div>
                                </div>

                                {/* Rating & Badges */}
                                <div className="mt-1.5 flex items-center gap-2">
                                    <span className="flex items-center gap-0.5 text-[9px] text-slate-400">
                                        <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                        {photographer.rating}
                                    </span>
                                    {photographer.badges.map(badge => (
                                        <span key={badge} className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${badge === 'premium' ? 'bg-amber-500/20 text-amber-400' :
                                                badge === 'verified' ? 'bg-emerald-500/20 text-emerald-400' :
                                                    'bg-indigo-500/20 text-indigo-400'
                                            }`}>
                                            {badge}
                                        </span>
                                    ))}
                                </div>

                                {/* Includes */}
                                {photographer.includes && (
                                    <div className="mt-1.5 space-y-0.5">
                                        {photographer.includes.slice(0, 3).map((item, i) => (
                                            <div key={i} className="flex items-center gap-1 text-[8px] text-slate-400">
                                                <Check className="w-2.5 h-2.5 text-emerald-400" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Add-ons */}
                                {photographer.addOns && photographer.addOns.length > 0 && (
                                    <div className="mt-1.5 flex flex-wrap gap-1">
                                        {photographer.addOns.map(addOn => (
                                            <span key={addOn.id} className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-400">
                                                + {addOn.name} (₹{(addOn.price / 1000).toFixed(0)}k)
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Portfolio CTA */}
                                <div className="mt-2 flex items-center gap-1 text-[9px] text-pink-400">
                                    <Play className="w-3 h-3" />
                                    View Portfolio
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

export default PhotographySelection;
