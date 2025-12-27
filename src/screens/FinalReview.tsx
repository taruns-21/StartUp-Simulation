"use client";

import { motion } from "framer-motion";
import { MapPin, Utensils, Camera, Music, Sparkles, Palette, ChevronRight, Edit2, TrendingDown, Shield } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { format } from "date-fns";

interface FinalReviewProps {
    onNext?: () => void;
}

export function FinalReview({ onNext }: FinalReviewProps) {
    const {
        selectedPath,
        selectedPackage,
        selectedVenue,
        selectedCaterer,
        selectedPhotographer,
        selectedEntertainment,
        selectedMakeover,
        selectedDecor,
        selectedAddOns,
        smartInput,
        eventLabel,
        nextScreen,
        goToScreen,
        metrics
    } = useSimulation();

    const handleNext = () => {
        if (onNext) onNext();
        nextScreen();
    };

    // Calculate totals directly here instead of relying on store
    let subtotal = 0;

    const services = selectedPath === 'curated' && selectedPackage
        ? [
            { type: 'venue', icon: MapPin, color: 'indigo', name: selectedPackage.venue.name, price: selectedPackage.venue.price, label: 'Venue' },
            { type: 'caterer', icon: Utensils, color: 'amber', name: selectedPackage.caterer.name, price: selectedPackage.caterer.price || (selectedPackage.caterer.pricePerHead || 0) * smartInput.guestCount, label: 'Catering' },
            { type: 'photographer', icon: Camera, color: 'pink', name: selectedPackage.photographer.name, price: selectedPackage.photographer.price, label: 'Photography' },
            { type: 'entertainment', icon: Music, color: 'purple', name: selectedPackage.entertainment.name, price: selectedPackage.entertainment.price, label: 'Entertainment' },
            { type: 'makeover', icon: Sparkles, color: 'rose', name: selectedPackage.makeover.name, price: selectedPackage.makeover.price, label: 'Makeover' },
            { type: 'decor', icon: Palette, color: 'emerald', name: selectedPackage.decor.name, price: selectedPackage.decor.price, label: 'Decor' },
        ]
        : [
            selectedVenue && { type: 'venue', icon: MapPin, color: 'indigo', name: selectedVenue.name, price: selectedVenue.price, label: 'Venue' },
            selectedCaterer && { type: 'caterer', icon: Utensils, color: 'amber', name: selectedCaterer.name, price: selectedCaterer.pricePerHead ? selectedCaterer.pricePerHead * smartInput.guestCount : selectedCaterer.price, label: 'Catering' },
            selectedPhotographer && { type: 'photographer', icon: Camera, color: 'pink', name: selectedPhotographer.name, price: selectedPhotographer.price, label: 'Photography' },
            selectedEntertainment && { type: 'entertainment', icon: Music, color: 'purple', name: selectedEntertainment.name, price: selectedEntertainment.price, label: 'Entertainment' },
            selectedMakeover && { type: 'makeover', icon: Sparkles, color: 'rose', name: selectedMakeover.name, price: selectedMakeover.price, label: 'Makeover' },
            selectedDecor && { type: 'decor', icon: Palette, color: 'emerald', name: selectedDecor.name, price: selectedDecor.price, label: 'Decor' },
        ].filter(Boolean);

    // Calculate subtotal from services
    services.forEach(service => {
        if (service) {
            subtotal += service.price;
        }
    });

    // Add add-ons
    selectedAddOns.forEach(addon => {
        subtotal += addon.price;
    });

    // If curated path, use package total as base (includes bundle discount)
    if (selectedPath === 'curated' && selectedPackage) {
        subtotal = selectedPackage.totalCost;
        selectedAddOns.forEach(addon => {
            subtotal += addon.price;
        });
    }

    const platformFee = subtotal * 0.075;
    const insurance = subtotal * 0.05;
    const gst = subtotal * 0.18;
    const finalTotal = subtotal + platformFee + insurance + gst;
    const savings = smartInput.budgetMax > finalTotal ? smartInput.budgetMax - finalTotal : 0;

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
                    <h2 className="text-sm font-bold text-white">Final Review</h2>
                    <p className="text-[9px] text-slate-400">{eventLabel} • {smartInput.location}</p>
                </div>
                <div className="text-right">
                    <div className="text-[9px] text-slate-500">AI Confidence</div>
                    <div className="text-xs font-bold text-emerald-400">{metrics.confidenceScore || 94}%</div>
                </div>
            </div>

            {/* Event Details */}
            <div className="mb-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                        <div className="text-[9px] text-slate-500">Date</div>
                        <div className="text-[10px] text-white font-medium">
                            {format(new Date(smartInput.date), 'MMM dd')}
                        </div>
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-500">Guests</div>
                        <div className="text-[10px] text-white font-medium">{smartInput.guestCount}</div>
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-500">Location</div>
                        <div className="text-[10px] text-white font-medium">{smartInput.location}</div>
                    </div>
                </div>
            </div>

            {/* Services List */}
            <div className="space-y-1.5 flex-1 overflow-y-auto no-scrollbar pb-2">
                <div className="text-[10px] text-slate-400 mb-1">Services Selected</div>

                {services.map((service, index) => {
                    if (!service) return null;
                    const Icon = service.icon;

                    return (
                        <motion.div
                            key={service.type}
                            className="flex items-center gap-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.03 }}
                        >
                            <div className={`w-7 h-7 rounded-lg bg-${service.color}-500/20 flex items-center justify-center shrink-0`}>
                                <Icon className={`w-3.5 h-3.5 text-${service.color}-400`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-[10px] text-slate-500">{service.label}</div>
                                <div className="text-xs text-white truncate">{service.name}</div>
                            </div>
                            <div className="text-[10px] font-bold text-emerald-400">
                                ₹{(service.price / 1000).toFixed(0)}k
                            </div>
                            <button
                                onClick={() => goToScreen(3)}
                                className="p-1 rounded bg-slate-800 hover:bg-slate-700"
                            >
                                <Edit2 className="w-2.5 h-2.5 text-slate-400" />
                            </button>
                        </motion.div>
                    );
                })}

                {/* Add-ons */}
                {selectedAddOns.length > 0 && (
                    <>
                        <div className="text-[10px] text-slate-400 mt-2 mb-1">Add-ons</div>
                        {selectedAddOns.map((addOn) => (
                            <div key={addOn.id} className="flex items-center gap-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                                <span className="text-lg">{addOn.icon}</span>
                                <div className="flex-1">
                                    <div className="text-xs text-white">{addOn.name}</div>
                                </div>
                                <div className="text-[10px] font-bold text-emerald-400">
                                    +₹{(addOn.price / 1000).toFixed(0)}k
                                </div>
                            </div>
                        ))}
                    </>
                )}
            </div>

            {/* Cost Breakdown */}
            <div className="mb-2 p-2 bg-gradient-to-br from-slate-900/80 to-slate-900/50 rounded-xl border border-slate-800/50">
                <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400">Subtotal</span>
                        <span className="text-white">₹{(subtotal / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400">Platform Fee (7.5%)</span>
                        <span className="text-white">₹{(platformFee / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400">Insurance (5%)</span>
                        <span className="text-white">₹{(insurance / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400">GST (18%)</span>
                        <span className="text-white">₹{(gst / 1000).toFixed(0)}k</span>
                    </div>

                    <div className="border-t border-slate-700 pt-1 mt-1">
                        <div className="flex justify-between">
                            <span className="text-xs font-bold text-white">Total</span>
                            <span className="text-xs font-bold text-emerald-400">
                                ₹{(finalTotal / 100000).toFixed(2)}L
                            </span>
                        </div>
                    </div>

                    {savings > 0 && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 rounded border border-emerald-500/30 mt-1">
                            <TrendingDown className="w-3 h-3 text-emerald-400" />
                            <span className="text-[9px] text-emerald-400">
                                Under budget by ₹{(savings / 1000).toFixed(0)}k
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Protection Badge */}
            <div className="mb-2 p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <div className="text-[9px] text-indigo-300">
                    🛡️ 48-hour free swap • Vendor no-show backup • Quality guarantee
                </div>
            </div>

            {/* CTA */}
            <motion.button
                onClick={handleNext}
                className="w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                whileTap={{ scale: 0.98 }}
            >
                Lock & Proceed to Payment <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>
        </motion.div>
    );
}

export default FinalReview;
