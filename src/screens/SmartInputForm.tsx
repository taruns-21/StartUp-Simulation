"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, DollarSign, Check, Brain, Sparkles, TrendingDown, AlertCircle } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { getDateDemand } from "@/lib/mockData";

interface SmartInputFormProps {
    onNext?: () => void;
}

const locations = [
    { name: "Bangalore", venues: 24, avgPrice: "₹6.5L" },
    { name: "Indiranagar", venues: 12, avgPrice: "₹7.2L" },
    { name: "Whitefield", venues: 8, avgPrice: "₹5.8L" },
    { name: "Koramangala", venues: 10, avgPrice: "₹6.8L" },
    { name: "MG Road", venues: 6, avgPrice: "₹8.5L" }
];

export function SmartInputForm({ onNext }: SmartInputFormProps) {
    const { smartInput, setSmartInput, nextScreen, addDecision, triggerAgent, eventLabel } = useSimulation();

    const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
    const [locationInput, setLocationInput] = useState(smartInput.location);

    // Calculate recommended budget based on guest count
    const recommendedBudget = useMemo(() => {
        return smartInput.guestCount * 1800; // ₹1800 per guest average
    }, [smartInput.guestCount]);

    // Feasibility check
    const feasibility = useMemo(() => {
        const avgBudget = (smartInput.budgetMin + smartInput.budgetMax) / 2;
        const ratio = avgBudget / recommendedBudget;
        if (ratio >= 0.9) return { score: 94, status: "✅ Highly Feasible", color: "emerald" };
        if (ratio >= 0.7) return { score: 78, status: "⚠️ Tight but doable", color: "amber" };
        return { score: 52, status: "⚠️ May need adjustments", color: "red" };
    }, [smartInput.budgetMin, smartInput.budgetMax, recommendedBudget]);

    // Date demand
    const dateDemand = useMemo(() => getDateDemand(smartInput.date), [smartInput.date]);

    const handleNext = () => {
        triggerAgent('budget-optimizer', `Analyzing ₹${((smartInput.budgetMin + smartInput.budgetMax) / 200000).toFixed(1)}L budget for ${smartInput.guestCount} guests...`);

        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'ai',
            message: `Budget analysis: ${feasibility.status}. ${dateDemand === 'low' ? 'Great date choice - lower demand!' : dateDemand === 'high' ? 'Peak demand date - expect premium pricing' : 'Moderate demand date'}`
        });

        if (onNext) onNext();
        nextScreen();
    };

    const handleLocationSelect = (loc: typeof locations[0]) => {
        setLocationInput(loc.name);
        setSmartInput({ location: loc.name });
        setShowLocationSuggestions(false);

        addDecision({
            agentId: 'venue-checker',
            agentName: 'Venue Checker',
            type: 'ai',
            message: `${loc.name}: ${loc.venues} venues found, avg. price ${loc.avgPrice}`
        });
    };

    const filteredLocations = locations.filter(l =>
        l.name.toLowerCase().includes(locationInput.toLowerCase())
    );

    return (
        <motion.div
            className="flex flex-col h-full space-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="flex items-center gap-2">
                <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #6C5CE7, #8E2DE2)" }}
                >
                    <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                    <h2 className="text-sm font-bold text-white">Tell us more</h2>
                    <p className="text-[9px] text-slate-400">{eventLabel || 'Your event'} details</p>
                </div>
            </div>

            {/* Location Input with Autocomplete */}
            <div className="relative">
                <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/50">
                    <label className="text-[9px] text-slate-500 flex items-center gap-1 mb-1">
                        <MapPin className="w-2.5 h-2.5" /> Location
                    </label>
                    <input
                        type="text"
                        value={locationInput}
                        onChange={(e) => {
                            setLocationInput(e.target.value);
                            setShowLocationSuggestions(true);
                        }}
                        onFocus={() => setShowLocationSuggestions(true)}
                        placeholder="Enter city..."
                        className="w-full bg-transparent text-xs text-white outline-none placeholder-slate-600"
                    />
                </div>

                {/* Location Suggestions */}
                {showLocationSuggestions && filteredLocations.length > 0 && (
                    <motion.div
                        className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-lg overflow-hidden z-10"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {filteredLocations.slice(0, 3).map((loc) => (
                            <button
                                key={loc.name}
                                onClick={() => handleLocationSelect(loc)}
                                className="w-full px-2 py-1.5 text-left hover:bg-slate-800 flex justify-between items-center"
                            >
                                <span className="text-[10px] text-white">{loc.name}</span>
                                <span className="text-[9px] text-slate-400">{loc.venues} venues</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </div>

            {/* Guest Count Slider with Live Calculator */}
            <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/50">
                <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-400 flex items-center gap-1">
                        <Users className="w-2.5 h-2.5" /> Guests
                    </span>
                    <span className="font-mono text-white font-bold">{smartInput.guestCount}</span>
                </div>
                <input
                    type="range"
                    min="50"
                    max="1000"
                    step="10"
                    value={smartInput.guestCount}
                    onChange={(e) => setSmartInput({ guestCount: Number(e.target.value) })}
                    className="w-full h-1.5 rounded cursor-pointer accent-indigo-500"
                />
                <div className="mt-1 text-[9px] text-slate-500">
                    Recommended budget: <span className="text-emerald-400 font-medium">₹{(recommendedBudget / 100000).toFixed(1)}L</span>
                </div>
            </div>

            {/* Budget Range */}
            <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/50">
                <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-slate-400 flex items-center gap-1">
                        <DollarSign className="w-2.5 h-2.5" /> Budget Range
                    </span>
                    <span className="font-mono text-emerald-400 font-bold">
                        ₹{(smartInput.budgetMin / 100000).toFixed(0)}L - ₹{(smartInput.budgetMax / 100000).toFixed(0)}L
                    </span>
                </div>
                <div className="space-y-1.5">
                    <input
                        type="range"
                        min="100000"
                        max="5000000"
                        step="50000"
                        value={smartInput.budgetMax}
                        onChange={(e) => setSmartInput({ budgetMax: Number(e.target.value) })}
                        className="w-full h-1.5 rounded cursor-pointer accent-emerald-500"
                    />
                </div>
            </div>

            {/* Date with Demand Indicator */}
            <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/50">
                <div className="flex justify-between items-center">
                    <label className="text-[9px] text-slate-500 flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" /> Event Date
                    </label>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded ${dateDemand === 'low' ? 'bg-emerald-500/20 text-emerald-400' :
                            dateDemand === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                                'bg-red-500/20 text-red-400'
                        }`}>
                        {dateDemand === 'low' ? '🟢 Low Demand' : dateDemand === 'medium' ? '🟡 Medium' : '🔴 High Demand'}
                    </span>
                </div>
                <input
                    type="date"
                    value={smartInput.date}
                    onChange={(e) => setSmartInput({ date: e.target.value })}
                    className="mt-1 bg-transparent text-xs w-full outline-none text-white font-mono"
                />
                {dateDemand === 'high' && (
                    <div className="mt-1 flex items-center gap-1 text-[9px] text-amber-400">
                        <TrendingDown className="w-2.5 h-2.5" />
                        Tip: Friday saves ~₹80k
                    </div>
                )}
            </div>

            {/* Preferences */}
            <div className="grid grid-cols-3 gap-1.5">
                <button
                    onClick={() => setSmartInput({ preferences: { ...smartInput.preferences, vegNonVeg: smartInput.preferences.vegNonVeg === 'both' ? 'veg' : smartInput.preferences.vegNonVeg === 'veg' ? 'non-veg' : 'both' } })}
                    className={`p-1.5 rounded-lg text-[9px] border transition-all ${smartInput.preferences.vegNonVeg === 'both'
                            ? 'bg-green-500/20 border-green-500/50 text-green-400'
                            : 'bg-slate-900/50 border-slate-800/50 text-slate-400'
                        }`}
                >
                    🥗 {smartInput.preferences.vegNonVeg === 'veg' ? 'Veg Only' : smartInput.preferences.vegNonVeg === 'non-veg' ? 'Non-veg' : 'Both'}
                </button>
                <button
                    onClick={() => setSmartInput({ preferences: { ...smartInput.preferences, alcohol: !smartInput.preferences.alcohol } })}
                    className={`p-1.5 rounded-lg text-[9px] border transition-all ${smartInput.preferences.alcohol
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
                            : 'bg-slate-900/50 border-slate-800/50 text-slate-400'
                        }`}
                >
                    🍷 {smartInput.preferences.alcohol ? 'Alcohol' : 'No Alcohol'}
                </button>
                <button
                    onClick={() => setSmartInput({ preferences: { ...smartInput.preferences, venueType: smartInput.preferences.venueType === 'any' ? 'indoor' : smartInput.preferences.venueType === 'indoor' ? 'outdoor' : 'any' } })}
                    className={`p-1.5 rounded-lg text-[9px] border transition-all ${smartInput.preferences.venueType !== 'any'
                            ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400'
                            : 'bg-slate-900/50 border-slate-800/50 text-slate-400'
                        }`}
                >
                    🏠 {smartInput.preferences.venueType === 'indoor' ? 'Indoor' : smartInput.preferences.venueType === 'outdoor' ? 'Outdoor' : 'Any'}
                </button>
            </div>

            {/* AI Feasibility Card */}
            <motion.div
                className={`p-2 rounded-lg border ${feasibility.color === 'emerald'
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : feasibility.color === 'amber'
                            ? 'bg-amber-500/10 border-amber-500/30'
                            : 'bg-red-500/10 border-red-500/30'
                    }`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${feasibility.color === 'emerald' ? 'bg-emerald-500/20' :
                            feasibility.color === 'amber' ? 'bg-amber-500/20' : 'bg-red-500/20'
                        }`}>
                        <Brain className={`w-4 h-4 ${feasibility.color === 'emerald' ? 'text-emerald-400' :
                                feasibility.color === 'amber' ? 'text-amber-400' : 'text-red-400'
                            }`} />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] text-white font-medium">AI Reality Check</span>
                            <span className={`text-[10px] font-bold ${feasibility.color === 'emerald' ? 'text-emerald-400' :
                                    feasibility.color === 'amber' ? 'text-amber-400' : 'text-red-400'
                                }`}>
                                {feasibility.score}% feasible
                            </span>
                        </div>
                        <p className="text-[9px] text-slate-400">{feasibility.status}</p>
                    </div>
                </div>
            </motion.div>

            {/* CTA */}
            <motion.button
                onClick={handleNext}
                className="w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white mt-auto"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                whileTap={{ scale: 0.98 }}
            >
                Find My Options <Check className="w-3.5 h-3.5" />
            </motion.button>
        </motion.div>
    );
}

export default SmartInputForm;
