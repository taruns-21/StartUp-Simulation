"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Star, Check, ChevronRight, Clock, MapPin } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockMakeover, mockDecor } from "@/lib/mockData";
import type { Service } from "@/lib/types";

interface MakeoverSelectionProps {
    onNext?: () => void;
}

export function MakeoverSelection({ onNext }: MakeoverSelectionProps) {
    const {
        selectMakeover,
        selectDecor,
        selectedMakeover,
        selectedDecor,
        nextScreen,
        addDecision,
        smartInput
    } = useSimulation();

    const [step, setStep] = useState<'makeover' | 'decor'>('makeover');
    const [serviceMode, setServiceMode] = useState<'venue' | 'studio'>('venue');

    const handleMakeoverSelect = (makeover: Service) => {
        selectMakeover(makeover);

        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'ai',
            message: `Selected ${makeover.name} (${makeover.style}). ${serviceMode === 'venue' ? 'At-venue service +₹5k travel fee' : 'At studio'}`
        });

        setStep('decor');
    };

    const handleDecorSelect = (decor: Service) => {
        selectDecor(decor);

        addDecision({
            agentId: 'venue-checker',
            agentName: 'Venue Checker',
            type: 'success',
            message: `All custom selections complete! ${decor.name} decor added.`
        });

        if (onNext) onNext();
        nextScreen();
    };

    if (step === 'decor') {
        return (
            <motion.div
                className="flex flex-col h-full"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-2">
                    <div>
                        <h2 className="text-sm font-bold text-white">Select Decor</h2>
                        <p className="text-[9px] text-slate-400">Set the perfect ambiance</p>
                    </div>
                    <button
                        onClick={() => setStep('makeover')}
                        className="text-[10px] text-indigo-400"
                    >
                        Back to Makeover
                    </button>
                </div>

                {/* Decor Cards */}
                <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                    {mockDecor.map((decor, index) => (
                        <motion.button
                            key={decor.id}
                            onClick={() => handleDecorSelect(decor)}
                            className={`w-full p-3 rounded-xl text-left transition-all active:scale-[0.98] ${selectedDecor?.id === decor.id
                                    ? 'bg-emerald-500/20 border border-emerald-500/50'
                                    : 'bg-slate-900/60 border border-slate-800/50 hover:border-emerald-500/30'
                                }`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                                    🌸
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xs font-bold text-white">{decor.name}</h3>
                                            <p className="text-[9px] text-slate-400">{decor.style}</p>
                                        </div>
                                        <div className="text-xs font-bold text-emerald-400">
                                            ₹{(decor.price / 1000).toFixed(0)}k
                                        </div>
                                    </div>

                                    {/* Includes */}
                                    {decor.includes && (
                                        <div className="mt-1.5 flex flex-wrap gap-1">
                                            {decor.includes.map((item, i) => (
                                                <span key={i} className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-400">
                                                    ✓ {item}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                            </div>
                        </motion.button>
                    ))}
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="mb-2">
                <h2 className="text-sm font-bold text-white">Select Makeover</h2>
                <p className="text-[9px] text-slate-400">Bridal & family beauty services</p>
            </div>

            {/* Service Mode Toggle */}
            <div className="mb-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                <div className="text-[10px] text-slate-400 mb-1.5">Service Location</div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setServiceMode('venue')}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 transition-all ${serviceMode === 'venue'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                    >
                        <MapPin className="w-3 h-3" /> At Venue
                    </button>
                    <button
                        onClick={() => setServiceMode('studio')}
                        className={`flex-1 py-1.5 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 transition-all ${serviceMode === 'studio'
                                ? 'bg-indigo-500 text-white'
                                : 'bg-slate-800 text-slate-400'
                            }`}
                    >
                        At Studio
                    </button>
                </div>
                {serviceMode === 'venue' && (
                    <div className="mt-1 text-[9px] text-amber-400">
                        +₹5k travel fee applies
                    </div>
                )}
            </div>

            {/* Timing Info */}
            <div className="mb-2 p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" />
                <div>
                    <div className="text-[10px] text-indigo-300">Event starts: 6 PM</div>
                    <div className="text-[9px] text-indigo-300/70">Recommended arrival: 2 PM (4-hour buffer)</div>
                </div>
            </div>

            {/* Makeover Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {mockMakeover.map((makeover, index) => (
                    <motion.button
                        key={makeover.id}
                        onClick={() => handleMakeoverSelect(makeover)}
                        className={`w-full p-3 rounded-xl text-left transition-all active:scale-[0.98] ${selectedMakeover?.id === makeover.id
                                ? 'bg-rose-500/20 border border-rose-500/50'
                                : 'bg-slate-900/60 border border-slate-800/50 hover:border-rose-500/30'
                            }`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center shrink-0">
                                <Sparkles className="w-5 h-5 text-rose-400" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xs font-bold text-white">{makeover.name}</h3>
                                        <p className="text-[9px] text-slate-400">{makeover.style}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold text-emerald-400">
                                            ₹{(makeover.price / 1000).toFixed(0)}k
                                        </div>
                                        {serviceMode === 'venue' && (
                                            <div className="text-[8px] text-amber-400">+₹5k travel</div>
                                        )}
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="mt-1 flex items-center gap-2">
                                    <span className="flex items-center gap-0.5 text-[9px] text-slate-400">
                                        <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                        {makeover.rating}
                                    </span>
                                </div>

                                {/* Includes */}
                                {makeover.includes && (
                                    <div className="mt-1.5 space-y-0.5">
                                        {makeover.includes.slice(0, 3).map((item, i) => (
                                            <div key={i} className="flex items-center gap-1 text-[8px] text-slate-400">
                                                <Check className="w-2.5 h-2.5 text-emerald-400" />
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Add-ons */}
                                {makeover.addOns && makeover.addOns.length > 0 && (
                                    <div className="mt-1.5 flex flex-wrap gap-1">
                                        {makeover.addOns.map(addOn => (
                                            <span key={addOn.id} className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-400">
                                                + {addOn.name} (₹{(addOn.price / 1000).toFixed(0)}k)
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                        </div>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}

export default MakeoverSelection;
