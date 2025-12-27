"use client";

import { motion } from 'framer-motion';
import { MapPin, Utensils, Camera, Music, ChevronRight, Sparkles, TrendingDown } from 'lucide-react';
import { useSimulation } from '@/store/simulation';
import { format } from 'date-fns';

export function Summary() {
    const {
        selectedVenue,
        selectedServices,
        guestCount,
        budget,
        date,
        eventLabel,
        location,
        totalCost,
        nextScreen
    } = useSimulation();

    const platformFee = totalCost * 0.05;
    const tax = totalCost * 0.18;
    const finalTotal = totalCost + platformFee + tax;
    const savings = budget > finalTotal ? budget - finalTotal : 0;

    return (
        <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-base font-bold text-white">Your Event Summary</h2>
                    <p className="text-[9px] text-slate-400">{eventLabel} • {location}</p>
                </div>
                <div className="text-right">
                    <div className="text-[9px] text-slate-500">AI Confidence</div>
                    <div className="text-xs font-bold text-emerald-400">94%</div>
                </div>
            </div>

            {/* Event Details Card */}
            <div className="p-2.5 bg-slate-900/50 rounded-xl border border-slate-800/50">
                <div className="text-[10px] text-slate-400 mb-1.5">Event Details</div>
                <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Date</span>
                        <span className="text-white font-medium">{format(new Date(date), 'MMM dd, yyyy')}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Guests</span>
                        <span className="text-white font-medium">{guestCount}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-300">Location</span>
                        <span className="text-white font-medium">{location}</span>
                    </div>
                </div>
            </div>

            {/* Selected Services */}
            <div className="space-y-2">
                <div className="text-[10px] text-slate-400">Selected Services</div>

                {/* Venue */}
                {selectedVenue && (
                    <div className="flex items-center gap-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                            <MapPin className="w-4 h-4 text-indigo-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-white truncate">{selectedVenue.name}</div>
                            <div className="text-[9px] text-slate-500">Venue</div>
                        </div>
                        <div className="text-xs font-bold text-emerald-400">
                            ₹{(selectedVenue.price / 1000).toFixed(0)}k
                        </div>
                    </div>
                )}

                {/* Other Services */}
                {selectedServices.map((service) => {
                    const icons = {
                        utensils: Utensils,
                        camera: Camera,
                        music: Music
                    };
                    const Icon = icons[service.icon as keyof typeof icons] || Sparkles;
                    const cost = service.pricePerHead
                        ? service.pricePerHead * guestCount
                        : service.price;

                    return (
                        <div key={service.id} className="flex items-center gap-2 p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                                <Icon className="w-4 h-4 text-purple-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-xs font-medium text-white truncate">{service.name}</div>
                                <div className="text-[9px] text-slate-500">{service.vendor}</div>
                            </div>
                            <div className="text-xs font-bold text-emerald-400">
                                ₹{(cost / 1000).toFixed(0)}k
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Cost Breakdown */}
            <div className="p-2.5 bg-gradient-to-br from-slate-900/80 to-slate-900/50 rounded-xl border border-slate-800/50">
                <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Subtotal</span>
                        <span className="text-white">₹{(totalCost / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Platform Fee (5%)</span>
                        <span className="text-white">₹{(platformFee / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Tax (18%)</span>
                        <span className="text-white">₹{(tax / 1000).toFixed(0)}k</span>
                    </div>

                    <div className="border-t border-slate-700 pt-1.5 mt-1.5">
                        <div className="flex justify-between">
                            <span className="text-sm font-bold text-white">Total</span>
                            <span className="text-sm font-bold text-emerald-400">
                                ₹{(finalTotal / 100000).toFixed(2)}L
                            </span>
                        </div>
                    </div>

                    {savings > 0 && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/30 mt-2">
                            <TrendingDown className="w-3 h-3 text-emerald-400" />
                            <span className="text-[9px] text-emerald-400 font-medium">
                                Saved ₹{(savings / 1000).toFixed(0)}k from budget
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* CTA */}
            <motion.button
                onClick={nextScreen}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium text-xs flex items-center justify-center gap-1.5"
                whileTap={{ scale: 0.98 }}
            >
                Lock & Confirm Booking
                <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>
        </motion.div>
    );
}
