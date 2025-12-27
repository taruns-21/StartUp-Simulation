"use client";

import { motion } from "framer-motion";
import { Check, ChevronRight, Users } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockAddOns } from "@/lib/mockData";

interface AddOnsProps {
    onNext?: () => void;
}

export function AddOns({ onNext }: AddOnsProps) {
    const { selectedAddOns, toggleAddOn, nextScreen, addDecision, totalCost } = useSimulation();

    const handleNext = () => {
        if (selectedAddOns.length > 0) {
            addDecision({
                agentId: 'budget-optimizer',
                agentName: 'Budget Optimizer',
                type: 'ai',
                message: `Added ${selectedAddOns.length} add-on(s). Total now ₹${(totalCost / 100000).toFixed(1)}L`
            });
        }

        if (onNext) onNext();
        nextScreen();
    };

    const totalAddOnCost = selectedAddOns.reduce((sum, ao) => sum + ao.price, 0);

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="mb-3">
                <h2 className="text-sm font-bold text-white">Optional Add-ons</h2>
                <p className="text-[9px] text-slate-400">Enhance your event experience</p>
            </div>

            {/* Add-on Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {mockAddOns.map((addOn, index) => {
                    const isSelected = selectedAddOns.some(ao => ao.id === addOn.id);

                    return (
                        <motion.button
                            key={addOn.id}
                            onClick={() => toggleAddOn(addOn)}
                            className={`w-full p-3 rounded-xl text-left transition-all ${isSelected
                                    ? 'bg-indigo-500/20 border border-indigo-500/50'
                                    : 'bg-slate-900/60 border border-slate-800/50 hover:border-slate-700'
                                }`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="flex items-start gap-3">
                                <div className="text-2xl">{addOn.icon}</div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xs font-bold text-white">{addOn.name}</h3>
                                            <p className="text-[9px] text-slate-400">{addOn.description}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs font-bold text-emerald-400">
                                                +₹{(addOn.price / 1000).toFixed(0)}k
                                            </div>
                                        </div>
                                    </div>

                                    {/* Popularity */}
                                    <div className="mt-1.5 flex items-center justify-between">
                                        <div className="flex items-center gap-1 text-[9px] text-slate-500">
                                            <Users className="w-2.5 h-2.5" />
                                            {addOn.popularityPercent}% chose this
                                        </div>

                                        {/* Selection indicator */}
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isSelected
                                                ? 'bg-indigo-500'
                                                : 'border border-slate-600'
                                            }`}>
                                            {isSelected && <Check className="w-3 h-3 text-white" />}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* Summary */}
            {selectedAddOns.length > 0 && (
                <motion.div
                    className="mb-2 p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex justify-between items-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <span className="text-[10px] text-indigo-300">
                        {selectedAddOns.length} add-on(s) selected
                    </span>
                    <span className="text-xs font-bold text-indigo-400">
                        +₹{(totalAddOnCost / 1000).toFixed(0)}k
                    </span>
                </motion.div>
            )}

            {/* CTA */}
            <motion.button
                onClick={handleNext}
                className="w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                whileTap={{ scale: 0.98 }}
            >
                Review Your Event <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>

            {/* Skip hint */}
            <div className="mt-2 text-center text-[9px] text-slate-500">
                No add-ons needed? Just continue
            </div>
        </motion.div>
    );
}

export default AddOns;
