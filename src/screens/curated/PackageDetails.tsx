"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Utensils, Camera, Music, Sparkles, Palette, ArrowLeftRight, Check, ChevronRight, X, Star, TrendingDown } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockVenues, mockCaterers, mockPhotographers, mockEntertainment, mockMakeover, mockDecor, calculatePackageSavings } from "@/lib/mockData";
import type { Service, Venue } from "@/lib/types";

interface PackageDetailsProps {
    onNext?: () => void;
}

type ServiceType = 'venue' | 'caterer' | 'photographer' | 'entertainment' | 'makeover' | 'decor';

const serviceIcons: Record<ServiceType, React.ElementType> = {
    venue: MapPin,
    caterer: Utensils,
    photographer: Camera,
    entertainment: Music,
    makeover: Sparkles,
    decor: Palette
};

const serviceColors: Record<ServiceType, string> = {
    venue: 'indigo',
    caterer: 'amber',
    photographer: 'pink',
    entertainment: 'purple',
    makeover: 'rose',
    decor: 'emerald'
};

export function PackageDetails({ onNext }: PackageDetailsProps) {
    const { selectedPackage, packageSwaps, swapService, nextScreen, addDecision } = useSimulation();
    const [swappingService, setSwappingService] = useState<ServiceType | null>(null);

    if (!selectedPackage) {
        return <div className="text-white">No package selected</div>;
    }

    const getAlternatives = (type: ServiceType): (Service | Venue)[] => {
        switch (type) {
            case 'venue': return mockVenues.filter(v => v.id !== selectedPackage.venue.id);
            case 'caterer': return mockCaterers.filter(c => c.id !== selectedPackage.caterer.id);
            case 'photographer': return mockPhotographers.filter(p => p.id !== selectedPackage.photographer.id);
            case 'entertainment': return mockEntertainment.filter(e => e.id !== selectedPackage.entertainment.id);
            case 'makeover': return mockMakeover.filter(m => m.id !== selectedPackage.makeover.id);
            case 'decor': return mockDecor.filter(d => d.id !== selectedPackage.decor.id);
            default: return [];
        }
    };

    const getCurrentService = (type: ServiceType) => {
        if (packageSwaps[type]) return packageSwaps[type];
        switch (type) {
            case 'venue': return selectedPackage.venue;
            case 'caterer': return selectedPackage.caterer;
            case 'photographer': return selectedPackage.photographer;
            case 'entertainment': return selectedPackage.entertainment;
            case 'makeover': return selectedPackage.makeover;
            case 'decor': return selectedPackage.decor;
            default: return null;
        }
    };

    const handleSwap = (type: ServiceType, newService: Service | Venue) => {
        swapService(type, newService as Service);

        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'ai',
            message: `Swapped ${type} to ${newService.name}. Recalculating total...`
        });

        setSwappingService(null);
    };

    const handleNext = () => {
        addDecision({
            agentId: 'venue-checker',
            agentName: 'Venue Checker',
            type: 'success',
            message: `Package customization complete. All ${Object.keys(packageSwaps).length || 0} swaps verified compatible.`
        });

        if (onNext) onNext();
        nextScreen();
    };

    const services: { type: ServiceType; label: string }[] = [
        { type: 'venue', label: 'Venue' },
        { type: 'caterer', label: 'Catering' },
        { type: 'photographer', label: 'Photography' },
        { type: 'entertainment', label: 'Entertainment' },
        { type: 'makeover', label: 'Makeover' },
        { type: 'decor', label: 'Decor' }
    ];

    const savings = calculatePackageSavings(selectedPackage);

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
                    <h2 className="text-sm font-bold text-white">{selectedPackage.name}</h2>
                    <p className="text-[9px] text-slate-400">Swap any service below</p>
                </div>
                <div className="text-right">
                    <div className="text-xs font-bold text-emerald-400">₹{(selectedPackage.totalCost / 100000).toFixed(1)}L</div>
                    <div className="text-[9px] text-slate-500">{selectedPackage.matchScore}% match</div>
                </div>
            </div>

            {/* Bundle Savings Banner */}
            {savings > 0 && (
                <motion.div
                    className="mb-2 p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <TrendingDown className="w-4 h-4 text-emerald-400" />
                    <div className="flex-1">
                        <div className="text-[10px] text-emerald-400 font-medium">Bundle Discount Applied</div>
                        <div className="text-[9px] text-emerald-300/70">Saving ₹{(savings / 1000).toFixed(0)}k from individual prices</div>
                    </div>
                </motion.div>
            )}

            {/* Service Cards */}
            <div className="space-y-1.5 flex-1 overflow-y-auto no-scrollbar pb-2">
                {services.map((svc, index) => {
                    const current = getCurrentService(svc.type);
                    const Icon = serviceIcons[svc.type];
                    const color = serviceColors[svc.type];
                    const isSwapped = !!packageSwaps[svc.type];

                    if (!current) return null;

                    return (
                        <motion.div
                            key={svc.type}
                            className={`p-2 rounded-lg bg-slate-900/60 border ${isSwapped ? 'border-amber-500/50' : 'border-slate-800/50'}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-lg bg-${color}-500/20 flex items-center justify-center shrink-0`}>
                                    <Icon className={`w-4 h-4 text-${color}-400`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[10px] text-slate-500">{svc.label}</span>
                                        {isSwapped && (
                                            <span className="px-1 py-0.5 bg-amber-500/20 rounded text-[7px] text-amber-400">SWAPPED</span>
                                        )}
                                    </div>
                                    <div className="text-xs font-medium text-white truncate">{current.name}</div>
                                </div>
                                <div className="text-right shrink-0">
                                    <div className="text-[10px] font-bold text-emerald-400">
                                        ₹{(current.price / 1000).toFixed(0)}k
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSwappingService(svc.type)}
                                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors shrink-0"
                                >
                                    <ArrowLeftRight className="w-3 h-3 text-slate-400" />
                                </button>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Why This Match */}
            <motion.div
                className="mb-2 p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <div className="text-[9px] text-indigo-300 font-medium mb-1">🎯 Why This Match?</div>
                <div className="space-y-0.5">
                    {selectedPackage.whyMatched.slice(0, 3).map((reason, i) => (
                        <div key={i} className="flex items-start gap-1 text-[9px] text-slate-400">
                            <Check className="w-2.5 h-2.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{reason}</span>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* CTA */}
            <motion.button
                onClick={handleNext}
                className="w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                whileTap={{ scale: 0.98 }}
            >
                Continue to Add-ons <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>

            {/* Swap Panel Overlay */}
            <AnimatePresence>
                {swappingService && (
                    <motion.div
                        className="absolute inset-0 bg-black/80 z-50 flex flex-col"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="p-3 border-b border-slate-700 flex justify-between items-center">
                            <div>
                                <h3 className="text-sm font-bold text-white">Swap {swappingService}</h3>
                                <p className="text-[9px] text-slate-400">Choose an alternative</p>
                            </div>
                            <button
                                onClick={() => setSwappingService(null)}
                                className="p-1.5 rounded-lg bg-slate-800"
                            >
                                <X className="w-4 h-4 text-slate-400" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-3 space-y-2">
                            {getAlternatives(swappingService).map((alt) => (
                                <motion.button
                                    key={alt.id}
                                    onClick={() => handleSwap(swappingService, alt)}
                                    className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-left hover:border-indigo-500/50 transition-all"
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="text-xs font-medium text-white">{alt.name}</div>
                                            <div className="flex items-center gap-1 text-[9px] text-slate-400">
                                                <Star className="w-2.5 h-2.5 text-yellow-400" />
                                                {alt.rating}
                                                {'style' in alt && <span>• {alt.style}</span>}
                                            </div>
                                        </div>
                                        <div className="text-xs font-bold text-emerald-400">
                                            ₹{(alt.price / 1000).toFixed(0)}k
                                        </div>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default PackageDetails;
