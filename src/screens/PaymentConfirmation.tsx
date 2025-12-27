"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Download, Share2, Calendar, Leaf, CreditCard, MapPin, Utensils, Camera, Music, Sparkles, Palette } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { format } from "date-fns";

export function PaymentConfirmation() {
    const {
        setConfetti,
        initiatePayment,
        paymentMilestones,
        bookingRef,
        smartInput,
        eventLabel,
        metrics,
        selectedPath,
        selectedPackage,
        selectedVenue,
        selectedCaterer,
        selectedPhotographer,
        selectedEntertainment,
        selectedMakeover,
        selectedDecor,
        selectedAddOns
    } = useSimulation();

    useEffect(() => {
        // Initialize payment milestones
        initiatePayment();

        // Trigger confetti
        setConfetti(true);
        const timer = setTimeout(() => setConfetti(false), 5000);
        return () => clearTimeout(timer);
    }, [initiatePayment, setConfetti]);

    // Calculate totals locally
    const { vendors, subtotal, platformFee, insurance, gst, finalTotal } = useMemo(() => {
        let total = 0;
        const vendorList = [];

        if (selectedPath === 'curated' && selectedPackage) {
            vendorList.push(
                { icon: MapPin, name: selectedPackage.venue.name, type: 'Venue', price: selectedPackage.venue.price },
                { icon: Utensils, name: selectedPackage.caterer.name, type: 'Catering', price: selectedPackage.caterer.price || 0 },
                { icon: Camera, name: selectedPackage.photographer.name, type: 'Photography', price: selectedPackage.photographer.price },
                { icon: Music, name: selectedPackage.entertainment.name, type: 'Entertainment', price: selectedPackage.entertainment.price },
                { icon: Sparkles, name: selectedPackage.makeover.name, type: 'Makeover', price: selectedPackage.makeover.price },
                { icon: Palette, name: selectedPackage.decor.name, type: 'Decor', price: selectedPackage.decor.price },
            );
            total = selectedPackage.totalCost;
        } else {
            if (selectedVenue) {
                vendorList.push({ icon: MapPin, name: selectedVenue.name, type: 'Venue', price: selectedVenue.price });
                total += selectedVenue.price;
            }
            if (selectedCaterer) {
                const price = selectedCaterer.pricePerHead ? selectedCaterer.pricePerHead * smartInput.guestCount : selectedCaterer.price;
                vendorList.push({ icon: Utensils, name: selectedCaterer.name, type: 'Catering', price });
                total += price;
            }
            if (selectedPhotographer) {
                vendorList.push({ icon: Camera, name: selectedPhotographer.name, type: 'Photography', price: selectedPhotographer.price });
                total += selectedPhotographer.price;
            }
            if (selectedEntertainment) {
                vendorList.push({ icon: Music, name: selectedEntertainment.name, type: 'Entertainment', price: selectedEntertainment.price });
                total += selectedEntertainment.price;
            }
            if (selectedMakeover) {
                vendorList.push({ icon: Sparkles, name: selectedMakeover.name, type: 'Makeover', price: selectedMakeover.price });
                total += selectedMakeover.price;
            }
            if (selectedDecor) {
                vendorList.push({ icon: Palette, name: selectedDecor.name, type: 'Decor', price: selectedDecor.price });
                total += selectedDecor.price;
            }
        }

        // Add add-ons
        selectedAddOns?.forEach(addon => {
            total += addon.price;
        });

        const pFee = total * 0.075;
        const ins = total * 0.05;
        const g = total * 0.18;
        const final = total + pFee + ins + g;

        return {
            vendors: vendorList,
            subtotal: total,
            platformFee: pFee,
            insurance: ins,
            gst: g,
            finalTotal: final
        };
    }, [selectedPath, selectedPackage, selectedVenue, selectedCaterer, selectedPhotographer, selectedEntertainment, selectedMakeover, selectedDecor, selectedAddOns, smartInput.guestCount]);

    const firstMilestone = paymentMilestones[0];

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Success Icon */}
            <motion.div
                className="mx-auto w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
                <CheckCircle className="w-7 h-7 text-white" />
            </motion.div>

            {/* Success Message */}
            <div className="text-center mb-2">
                <motion.h2
                    className="text-base font-bold text-white mb-0.5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Booking Confirmed! 🎉
                </motion.h2>
                <motion.p
                    className="text-[9px] text-slate-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    Ref: <span className="font-mono font-bold text-white">{bookingRef}</span>
                </motion.p>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar space-y-2">
                {/* Booking Summary */}
                <motion.div
                    className="p-2 bg-slate-900/50 rounded-lg border border-slate-800/50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="text-[9px] text-slate-400 mb-1.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(smartInput.date), 'EEEE, MMMM dd, yyyy')} • {smartInput.guestCount} guests
                    </div>

                    {/* Vendors List */}
                    <div className="space-y-1">
                        {vendors.map((vendor, index) => (
                            <div key={index} className="flex items-center justify-between text-[10px]">
                                <div className="flex items-center gap-1.5">
                                    <vendor.icon className="w-3 h-3 text-slate-500" />
                                    <span className="text-slate-300">{vendor.name}</span>
                                </div>
                                <span className="text-slate-500">₹{(vendor.price / 1000).toFixed(0)}k</span>
                            </div>
                        ))}
                    </div>

                    {/* Add-ons if any */}
                    {selectedAddOns && selectedAddOns.length > 0 && (
                        <div className="mt-1.5 pt-1.5 border-t border-slate-800">
                            <div className="text-[8px] text-slate-500 mb-1">ADD-ONS</div>
                            {selectedAddOns.map(addon => (
                                <div key={addon.id} className="flex items-center justify-between text-[9px]">
                                    <span className="text-slate-400">{addon.icon} {addon.name}</span>
                                    <span className="text-slate-500">₹{(addon.price / 1000).toFixed(0)}k</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Total */}
                    <div className="mt-1.5 pt-1.5 border-t border-slate-800 flex justify-between items-center">
                        <span className="text-[10px] font-medium text-white">Total (incl. fees & GST)</span>
                        <span className="text-sm font-bold text-emerald-400">₹{(finalTotal / 100000).toFixed(2)}L</span>
                    </div>
                </motion.div>

                {/* Payment Schedule */}
                <motion.div
                    className="p-2 bg-slate-900/50 rounded-lg border border-slate-800/50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <div className="text-[9px] text-slate-400 mb-1.5">Payment Timeline</div>
                    <div className="space-y-1.5">
                        {paymentMilestones.map((milestone, index) => (
                            <div
                                key={milestone.id}
                                className={`flex items-center justify-between p-1.5 rounded-lg ${index === 0 ? 'bg-indigo-500/10 border border-indigo-500/30' : 'bg-slate-800/30'
                                    }`}
                            >
                                <div className="flex items-center gap-2">
                                    <div className={`w-1.5 h-1.5 rounded-full ${index === 0 ? 'bg-indigo-400' : index === 1 ? 'bg-amber-400' : 'bg-emerald-400'
                                        }`} />
                                    <div>
                                        <div className={`text-[10px] font-medium ${index === 0 ? 'text-indigo-400' : 'text-white'}`}>
                                            {milestone.name}
                                            {index === 0 && <span className="ml-1 px-1 py-0.5 bg-indigo-500 rounded text-[7px] text-white">DUE NOW</span>}
                                        </div>
                                        <div className="text-[8px] text-slate-500">{milestone.description}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className={`text-[10px] font-bold ${index === 0 ? 'text-indigo-400' : 'text-emerald-400'}`}>
                                        ₹{(milestone.amount / 1000).toFixed(0)}k
                                    </div>
                                    <div className="text-[7px] text-slate-500">{milestone.percentage}%</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Event Timeline */}
                <motion.div
                    className="p-2 bg-slate-900/50 rounded-lg border border-slate-800/50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    <div className="text-[9px] text-slate-400 mb-1.5">Your Journey</div>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[9px]">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                            <span className="text-emerald-400 font-medium">Today</span>
                            <span className="text-slate-400">Booking confirmed!</span>
                        </div>
                        <div className="flex items-center gap-2 text-[9px]">
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                            <span className="text-amber-400 font-medium">30 days before</span>
                            <span className="text-slate-400">2nd payment due</span>
                        </div>
                        <div className="flex items-center gap-2 text-[9px]">
                            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                            <span className="text-purple-400 font-medium">{format(new Date(smartInput.date), 'MMM dd')}</span>
                            <span className="text-slate-400">EVENT DAY! 🎊</span>
                        </div>
                    </div>
                </motion.div>

                {/* Green Score */}
                <motion.div
                    className="p-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                    <div className="flex-1">
                        <div className="text-[9px] text-emerald-400 font-medium">Green Score: 8.5/10</div>
                        <div className="text-[8px] text-emerald-300/70">Eco-friendly choices detected</div>
                    </div>
                </motion.div>
            </div>

            {/* Action Buttons */}
            <motion.div
                className="mt-2 grid grid-cols-2 gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
            >
                <button className="py-1.5 px-2 bg-slate-900/80 border border-slate-800 rounded-lg text-white text-[9px] flex items-center justify-center gap-1 hover:bg-slate-800 transition-colors">
                    <Download className="w-3 h-3" />
                    Invoice
                </button>
                <button className="py-1.5 px-2 bg-slate-900/80 border border-slate-800 rounded-lg text-white text-[9px] flex items-center justify-center gap-1 hover:bg-slate-800 transition-colors">
                    <Share2 className="w-3 h-3" />
                    Share
                </button>
            </motion.div>

            {/* Pay Now CTA */}
            {firstMilestone && (
                <motion.button
                    className="mt-2 w-full py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium text-[11px] flex items-center justify-center gap-1.5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <CreditCard className="w-3.5 h-3.5" />
                    Pay ₹{(firstMilestone.amount / 1000).toFixed(0)}k Now
                </motion.button>
            )}
        </motion.div>
    );
}

export default PaymentConfirmation;
