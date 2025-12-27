"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Utensils, Star, Check, ChevronRight, AlertCircle } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockCaterers, mockMenuItems } from "@/lib/mockData";
import type { Service, MenuItem } from "@/lib/types";

interface CateringSelectionProps {
    onNext?: () => void;
}

export function CateringSelection({ onNext }: CateringSelectionProps) {
    const {
        selectCaterer,
        selectedCaterer,
        selectedMenu,
        toggleMenuItem,
        foodBuffer,
        setFoodBuffer,
        nextScreen,
        addDecision,
        smartInput
    } = useSimulation();

    const [step, setStep] = useState<'caterer' | 'menu'>('caterer');

    const menuByCategory = useMemo(() => {
        const categories: Record<MenuItem['category'], MenuItem[]> = {
            starters: [],
            main: [],
            desserts: [],
            beverages: []
        };
        mockMenuItems.forEach(item => {
            categories[item.category].push(item);
        });
        return categories;
    }, []);

    const handleCatererSelect = (caterer: Service) => {
        selectCaterer(caterer);

        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'ai',
            message: `Selected ${caterer.name} (${caterer.style}). Rate: ₹${caterer.pricePerHead}/head`
        });

        setStep('menu');
    };

    const handleNext = () => {
        const catererCost = selectedCaterer?.pricePerHead
            ? selectedCaterer.pricePerHead * smartInput.guestCount * (1 + foodBuffer / 100)
            : 0;

        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'success',
            message: `Catering finalized: ${selectedMenu.length} items, ${foodBuffer}% buffer. Total: ₹${(catererCost / 1000).toFixed(0)}k`
        });

        if (onNext) onNext();
        nextScreen();
    };

    const totalCost = useMemo(() => {
        if (!selectedCaterer?.pricePerHead) return 0;
        return selectedCaterer.pricePerHead * smartInput.guestCount * (1 + foodBuffer / 100);
    }, [selectedCaterer, smartInput.guestCount, foodBuffer]);

    if (step === 'menu' && selectedCaterer) {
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
                        <h2 className="text-sm font-bold text-white">Build Your Menu</h2>
                        <p className="text-[9px] text-slate-400">{selectedCaterer.name} • {selectedCaterer.style}</p>
                    </div>
                    <button
                        onClick={() => setStep('caterer')}
                        className="text-[10px] text-indigo-400"
                    >
                        Change Caterer
                    </button>
                </div>

                {/* Menu Categories */}
                <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 pb-2">
                    {Object.entries(menuByCategory).map(([category, items]) => (
                        <div key={category}>
                            <div className="text-[10px] text-slate-400 uppercase mb-1.5 capitalize">{category}</div>
                            <div className="space-y-1">
                                {items.map(item => {
                                    const isSelected = selectedMenu.some(m => m.id === item.id);
                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => toggleMenuItem(item)}
                                            className={`w-full p-2 rounded-lg flex items-center justify-between transition-all ${isSelected
                                                    ? 'bg-indigo-500/20 border border-indigo-500/50'
                                                    : 'bg-slate-900/50 border border-slate-800/50'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                                                <span className="text-xs text-white">{item.name}</span>
                                            </div>
                                            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${isSelected ? 'bg-indigo-500' : 'border border-slate-600'
                                                }`}>
                                                {isSelected && <Check className="w-2.5 h-2.5 text-white" />}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Buffer Selection */}
                <div className="mb-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <div className="text-[10px] text-slate-400 mb-1.5">Food Buffer (for extra guests)</div>
                    <div className="flex gap-2">
                        {([5, 10, 15] as const).map(buffer => (
                            <button
                                key={buffer}
                                onClick={() => setFoodBuffer(buffer)}
                                className={`flex-1 py-1.5 rounded-lg text-[10px] font-medium transition-all ${foodBuffer === buffer
                                        ? 'bg-indigo-500 text-white'
                                        : 'bg-slate-800 text-slate-400'
                                    }`}
                            >
                                {buffer}%
                            </button>
                        ))}
                    </div>
                    <div className="mt-1 text-[9px] text-slate-500">
                        💡 85% of events have 5-10% more guests show up
                    </div>
                </div>

                {/* Cost Summary */}
                <div className="mb-2 p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex justify-between items-center">
                    <div>
                        <div className="text-[9px] text-slate-400">{selectedMenu.length} items selected</div>
                        <div className="text-[10px] text-slate-300">{smartInput.guestCount} guests + {foodBuffer}% buffer</div>
                    </div>
                    <div className="text-sm font-bold text-emerald-400">₹{(totalCost / 1000).toFixed(0)}k</div>
                </div>

                {/* CTA */}
                <motion.button
                    onClick={handleNext}
                    disabled={selectedMenu.length < 3}
                    className="w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white disabled:opacity-50"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                    whileTap={{ scale: 0.98 }}
                >
                    Continue to Photography <ChevronRight className="w-3.5 h-3.5" />
                </motion.button>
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
                <h2 className="text-sm font-bold text-white">Select Catering</h2>
                <p className="text-[9px] text-slate-400">For {smartInput.guestCount} guests</p>
            </div>

            {/* Caterer Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {mockCaterers.map((caterer, index) => (
                    <motion.button
                        key={caterer.id}
                        onClick={() => handleCatererSelect(caterer)}
                        className="w-full p-3 rounded-xl bg-slate-900/60 border border-slate-800/50 text-left hover:border-indigo-500/30 transition-all active:scale-[0.98]"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                                <Utensils className="w-5 h-5 text-amber-400" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xs font-bold text-white">{caterer.name}</h3>
                                        <p className="text-[9px] text-slate-400">{caterer.style}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs font-bold text-emerald-400">
                                            ₹{caterer.pricePerHead}/head
                                        </div>
                                        <div className="text-[9px] text-slate-500">
                                            ~₹{((caterer.pricePerHead || 0) * smartInput.guestCount / 1000).toFixed(0)}k total
                                        </div>
                                    </div>
                                </div>

                                {/* Rating & Badges */}
                                <div className="mt-1.5 flex items-center gap-2">
                                    <span className="flex items-center gap-0.5 text-[9px] text-slate-400">
                                        <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                        {caterer.rating}
                                    </span>
                                    {caterer.badges.map(badge => (
                                        <span key={badge} className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${badge === 'premium' ? 'bg-amber-500/20 text-amber-400' :
                                                badge === 'verified' ? 'bg-emerald-500/20 text-emerald-400' :
                                                    'bg-indigo-500/20 text-indigo-400'
                                            }`}>
                                            {badge}
                                        </span>
                                    ))}
                                </div>

                                {/* Includes */}
                                {caterer.includes && (
                                    <div className="mt-1.5 flex flex-wrap gap-1">
                                        {caterer.includes.slice(0, 2).map((item, i) => (
                                            <span key={i} className="text-[8px] text-slate-500">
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

export default CateringSelection;
