"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Utensils, Camera, Music, Check, ChevronRight, Sparkles } from "lucide-react";

interface BuilderProps {
    step: number;
    onNext: () => void;
    mode: "template" | "scratch";
}

const services = [
    { id: "venue", name: "Venue", icon: MapPin, price: 850000, vendor: "Royal Palace", status: "confirmed" },
    { id: "catering", name: "Catering", icon: Utensils, price: 420000, vendor: "Taj Kitchens", status: "quoted" },
    { id: "photography", name: "Photography", icon: Camera, price: 180000, vendor: "WedShoot Pro", status: "quoted" },
    { id: "music", name: "Music/DJ", icon: Music, price: 80000, vendor: "Beat Masters", status: "available" }
];

export function Builder({ step, onNext, mode }: BuilderProps) {
    // Auto-select all if template mode, empty if scratch
    const [selections, setSelections] = useState<Record<string, boolean>>(
        mode === "template"
            ? { venue: true, catering: true, photography: true, music: true }
            : {}
    );

    const toggleService = (id: string) => {
        setSelections(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const selectedCount = Object.values(selections).filter(Boolean).length;
    const totalCost = Object.entries(selections)
        .filter(([_, v]) => v)
        .reduce((sum, [id]) => {
            const service = services.find(s => s.id === id);
            return sum + (service?.price || 0);
        }, 0);

    return (
        <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-base font-bold text-white">
                        {mode === "template" ? "Your Package" : "Build Your Stack"}
                    </h2>
                    <p className="text-[9px] text-slate-400">
                        {mode === "template" ? "Pre-selected from template" : "Pick services you need"}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="h-1.5 w-12 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${selectedCount * 25}%` }}
                        />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">{selectedCount}/4</span>
                </div>
            </div>

            {/* AI Suggestion (Template mode) */}
            {mode === "template" && (
                <motion.div
                    className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <p className="text-[9px] text-indigo-200">AI pre-filled based on Royal Palace template</p>
                </motion.div>
            )}

            {/* Service Cards with Vendor Info */}
            <div className="space-y-2">
                {services.map((service, index) => {
                    const isSelected = selections[service.id];
                    return (
                        <motion.button
                            key={service.id}
                            onClick={() => toggleService(service.id)}
                            className={`w-full p-2.5 rounded-xl flex items-center gap-2.5 transition-all ${isSelected
                                ? "bg-indigo-500/20 border border-indigo-500/50"
                                : "bg-slate-900/50 border border-slate-800/50 hover:border-slate-700"
                                }`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.08 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${isSelected ? "bg-indigo-500" : "bg-slate-800"
                                }`}>
                                <service.icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-slate-400"}`} />
                            </div>

                            <div className="flex-1 text-left">
                                <div className="flex items-center gap-1.5">
                                    <span className={`font-medium text-xs ${isSelected ? "text-white" : "text-slate-300"}`}>
                                        {service.name}
                                    </span>
                                    <span className={`text-[8px] px-1 py-0.5 rounded ${service.status === "confirmed"
                                        ? "bg-emerald-500/20 text-emerald-400"
                                        : service.status === "quoted"
                                            ? "bg-amber-500/20 text-amber-400"
                                            : "bg-slate-700 text-slate-400"
                                        }`}>
                                        {service.status.toUpperCase()}
                                    </span>
                                </div>
                                <div className="text-[9px] text-slate-500">
                                    {service.vendor} • ₹{(service.price / 100000).toFixed(1)}L
                                </div>
                            </div>

                            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isSelected ? "bg-indigo-500" : "bg-slate-800"
                                }`}>
                                {isSelected ? (
                                    <Check className="w-3 h-3 text-white" />
                                ) : (
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                                )}
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* Summary */}
            {selectedCount > 0 && (
                <motion.div
                    className="p-2.5 bg-slate-900/50 rounded-xl border border-slate-800/50"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                >
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-400">{selectedCount} services</span>
                        <span className="text-emerald-400 font-bold">₹{(totalCost / 100000).toFixed(1)}L total</span>
                    </div>
                </motion.div>
            )}

            {/* CTA */}
            <motion.button
                onClick={onNext}
                disabled={selectedCount < 1}
                className={`w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition-all ${selectedCount > 0
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                whileTap={selectedCount > 0 ? { scale: 0.98 } : {}}
            >
                {step === 3 ? "Lock Services" : step === 4 ? "Confirm Booking" : "Complete"}
                <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>
        </motion.div>
    );
}

export default Builder;
