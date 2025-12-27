"use client";

import { motion } from "framer-motion";
import { Star, Users, ChevronRight, Sparkles, Check, TrendingDown } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockPackages, calculatePackageSavings } from "@/lib/mockData";
import type { Package } from "@/lib/types";

interface PackageSelectionProps {
    onSelect?: (pkg: Package) => void;
}

export function PackageSelection({ onSelect }: PackageSelectionProps) {
    const { selectPackage, nextScreen, addDecision, smartInput } = useSimulation();

    const handleSelect = (pkg: Package) => {
        selectPackage(pkg);

        addDecision({
            agentId: 'memory-engine',
            agentName: 'Memory Engine',
            type: 'ai',
            message: `Selected "${pkg.name}" package (${pkg.matchScore}% match). Includes ${pkg.venue.name}, ${pkg.caterer.name}, and more.`
        });

        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'success',
            message: `Bundle savings applied! ₹${(calculatePackageSavings(pkg) / 1000).toFixed(0)}k saved (${Math.round((calculatePackageSavings(pkg) / pkg.originalCost) * 100)}% discount)`
        });

        if (onSelect) onSelect(pkg);
        nextScreen();
    };

    const tierColors = {
        budget: { bg: 'from-emerald-500/20 to-green-500/20', border: 'border-emerald-500/30', text: 'text-emerald-400' },
        premium: { bg: 'from-indigo-500/20 to-purple-500/20', border: 'border-indigo-500/30', text: 'text-indigo-400' },
        luxury: { bg: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-500/30', text: 'text-amber-400' }
    };

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h2 className="text-sm font-bold text-white">Pick Your Package</h2>
                    <p className="text-[9px] text-slate-400">AI-curated for {smartInput.guestCount} guests</p>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[8px] text-purple-200"
                    style={{
                        background: "linear-gradient(90deg, rgba(108,92,231,0.3), rgba(142,45,226,0.4))",
                        border: "1px solid rgba(108,92,231,0.5)"
                    }}
                >
                    <Sparkles className="w-2.5 h-2.5" /> AI MATCHED
                </div>
            </div>

            {/* Package Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {mockPackages.map((pkg, index) => {
                    const colors = tierColors[pkg.tier];
                    const savings = calculatePackageSavings(pkg);

                    return (
                        <motion.button
                            key={pkg.id}
                            onClick={() => handleSelect(pkg)}
                            className={`w-full rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border} overflow-hidden text-left active:scale-[0.98] transition-all`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Image Header */}
                            <div className="h-20 relative">
                                <img
                                    src={pkg.image}
                                    alt={pkg.name}
                                    className="w-full h-full object-cover opacity-60"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

                                {/* Tier Badge */}
                                <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${colors.text} bg-black/50`}>
                                    {pkg.tier}
                                </div>

                                {/* Match Score */}
                                <div className="absolute top-2 right-2 flex items-center gap-1 bg-indigo-500/40 px-1.5 py-0.5 rounded">
                                    <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                    <span className="text-[9px] text-white font-bold">{pkg.matchScore}%</span>
                                </div>

                                {/* Price */}
                                <div className="absolute bottom-2 right-2 text-right">
                                    <div className="text-[9px] text-slate-400 line-through">₹{(pkg.originalCost / 100000).toFixed(1)}L</div>
                                    <div className="text-sm font-bold text-emerald-400">₹{(pkg.totalCost / 100000).toFixed(1)}L</div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-2.5">
                                <div className="flex justify-between items-start mb-1.5">
                                    <div>
                                        <h3 className="text-xs font-bold text-white">{pkg.name}</h3>
                                        <div className="flex items-center gap-2 text-[9px] text-slate-400">
                                            <span className="flex items-center gap-0.5">
                                                <Users className="w-2.5 h-2.5" /> {pkg.eventsUsed} used
                                            </span>
                                            <span>•</span>
                                            <span className="flex items-center gap-0.5">
                                                <Star className="w-2.5 h-2.5 text-yellow-400" /> {pkg.avgRating}
                                            </span>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                                </div>

                                {/* Included Services Preview */}
                                <div className="flex flex-wrap gap-1 mb-1.5">
                                    <span className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-300">
                                        📍 {pkg.venue.name.split(' ').slice(0, 2).join(' ')}
                                    </span>
                                    <span className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-300">
                                        🍽️ {pkg.caterer.name}
                                    </span>
                                    <span className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-300">
                                        📸 {pkg.photographer.name}
                                    </span>
                                    <span className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-300">
                                        +3 more
                                    </span>
                                </div>

                                {/* Savings Banner */}
                                {savings > 0 && (
                                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-[8px] text-emerald-400">
                                        <TrendingDown className="w-2.5 h-2.5" />
                                        Save ₹{(savings / 1000).toFixed(0)}k with bundle
                                    </div>
                                )}
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* Comparison Hint */}
            <motion.div
                className="mt-2 text-center text-[9px] text-slate-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Tap a package to see full details & swap options
            </motion.div>
        </motion.div>
    );
}

export default PackageSelection;
