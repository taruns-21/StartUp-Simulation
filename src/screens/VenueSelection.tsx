"use client";

import { motion } from 'framer-motion';
import { MapPin, Users, Star, Check, Sparkles } from 'lucide-react';
import { useSimulation } from '@/store/simulation';
import { mockVenues } from '@/lib/mockData';

export function VenueSelection() {
    const { selectedVenue, selectVenue, nextScreen, guestCount, budget } = useSimulation();

    const handleSelect = (venue: typeof mockVenues[0]) => {
        selectVenue(venue);
        // Auto-advance after selection
        setTimeout(() => {
            nextScreen();
        }, 800);
    };

    return (
        <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-base font-bold text-white">Choose Your Venue</h2>
                    <p className="text-[9px] text-slate-400">
                        {guestCount} guests • ₹{(budget / 100000).toFixed(1)}L budget
                    </p>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
                    <Sparkles className="w-3 h-3 text-indigo-400" />
                    <span className="text-[9px] text-indigo-300 font-medium">AI RANKED</span>
                </div>
            </div>

            {/* Venue Cards */}
            <div className="space-y-2.5">
                {mockVenues.map((venue, index) => {
                    const isSelected = selectedVenue?.id === venue.id;
                    const isAffordable = venue.price <= budget;

                    return (
                        <motion.button
                            key={venue.id}
                            onClick={() => isAffordable && venue.available && handleSelect(venue)}
                            disabled={!isAffordable || !venue.available}
                            className={`w-full text-left rounded-xl overflow-hidden transition-all ${isSelected
                                ? 'ring-2 ring-indigo-500 bg-indigo-500/20'
                                : isAffordable && venue.available
                                    ? 'bg-slate-900/50 border border-slate-800/50 hover:border-indigo-500/30'
                                    : 'bg-slate-900/30 border border-slate-800/30 opacity-50 cursor-not-allowed'
                                }`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08 }}
                            whileTap={isAffordable && venue.available ? { scale: 0.98 } : {}}
                        >
                            {/* Image */}
                            <div className="relative h-24">
                                <img
                                    src={venue.image}
                                    alt={venue.name}
                                    className="w-full h-full object-cover opacity-70"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                                {/* Match Score Badge */}
                                {venue.badges.includes('ai-pick') && (
                                    <div className="absolute top-2 right-2 px-2 py-1 bg-indigo-500 rounded-lg text-[9px] font-bold text-white shadow-lg flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" />
                                        {venue.matchScore}% MATCH
                                    </div>
                                )}

                                {/* Price */}
                                <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 backdrop-blur rounded-lg">
                                    <span className="text-[11px] font-bold text-emerald-400">
                                        ₹{(venue.price / 100000).toFixed(1)}L
                                    </span>
                                </div>

                                {/* Not Available Overlay */}
                                {!venue.available && (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                        <span className="text-xs font-bold text-red-400">Unavailable</span>
                                    </div>
                                )}
                            </div>

                            {/* Details */}
                            <div className="p-2.5">
                                <div className="flex justify-between items-start mb-1.5">
                                    <div className="flex-1">
                                        <h3 className="text-xs font-bold text-white">{venue.name}</h3>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <div className="flex items-center gap-0.5">
                                                <MapPin className="w-3 h-3 text-slate-500" />
                                                <span className="text-[9px] text-slate-400">{venue.location}</span>
                                            </div>
                                            <div className="flex items-center gap-0.5">
                                                <Users className="w-3 h-3 text-slate-500" />
                                                <span className="text-[9px] text-slate-400">{venue.capacity}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {isSelected && (
                                        <div className="w-5 h-5 rounded-full bg-indigo-500flex items-center justify-center">
                                            <Check className="w-3 h-3 text-white" />
                                        </div>
                                    )}
                                </div>

                                {/* Rating & Badges */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                        <span className="text-[10px] font-medium text-white">{venue.rating}</span>
                                        <span className="text-[9px] text-slate-500">({venue.reviews})</span>
                                    </div>

                                    <div className="flex gap-1">
                                        {venue.badges.map(badge => (
                                            <span
                                                key={badge}
                                                className={`text-[8px] px-1.5 py-0.5 rounded ${badge === 'verified'
                                                    ? 'bg-blue-500/20 text-blue-400'
                                                    : badge === 'premium'
                                                        ? 'bg-purple-500/20 text-purple-400'
                                                        : badge === 'ai-pick'
                                                            ? 'bg-indigo-500/20 text-indigo-400'
                                                            : 'bg-emerald-500/20 text-emerald-400'
                                                    }`}
                                            >
                                                {badge.toUpperCase()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </motion.div>
    );
}
