"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Users, Star, Check, Sparkles, Filter, X, ChevronRight } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockVenues } from "@/lib/mockData";
import type { Venue } from "@/lib/types";

interface VenueSelectionProps {
    onSelect?: (venue: Venue) => void;
}

export function VenueSelection({ onSelect }: VenueSelectionProps) {
    const { selectVenue, nextScreen, addDecision, smartInput, selectedVenue } = useSimulation();
    const [showFilters, setShowFilters] = useState(false);
    const [selectedType, setSelectedType] = useState<Venue['type'] | 'all'>('all');
    const [showMatchBreakdown, setShowMatchBreakdown] = useState<string | null>(null);

    const filteredVenues = useMemo(() => {
        return mockVenues.filter(venue => {
            if (selectedType !== 'all' && venue.type !== selectedType) return false;
            return true;
        }).sort((a, b) => b.matchScore - a.matchScore);
    }, [selectedType]);

    const handleSelect = (venue: Venue) => {
        selectVenue(venue);

        addDecision({
            agentId: 'venue-checker',
            agentName: 'Venue Checker',
            type: 'ai',
            message: `Selected ${venue.name} (${venue.matchScore}% match). Capacity: ${venue.capacity}, fits your ${smartInput.guestCount} guests perfectly.`
        });

        if (onSelect) onSelect(venue);
        nextScreen();
    };

    const venueTypes: { value: Venue['type'] | 'all'; label: string }[] = [
        { value: 'all', label: 'All' },
        { value: 'indoor', label: 'Indoor' },
        { value: 'outdoor', label: 'Outdoor' },
        { value: 'resort', label: 'Resort' },
        { value: 'hotel', label: 'Hotel' }
    ];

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
                    <h2 className="text-sm font-bold text-white">Choose Your Venue</h2>
                    <p className="text-[9px] text-slate-400">For {smartInput.guestCount} guests in {smartInput.location}</p>
                </div>
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`p-1.5 rounded-lg ${showFilters ? 'bg-indigo-500' : 'bg-slate-800'} transition-colors`}
                >
                    <Filter className="w-3.5 h-3.5 text-white" />
                </button>
            </div>

            {/* Filters */}
            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        className="mb-2 flex gap-1.5 overflow-x-auto no-scrollbar"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        {venueTypes.map(type => (
                            <button
                                key={type.value}
                                onClick={() => setSelectedType(type.value)}
                                className={`px-2.5 py-1 rounded-full text-[9px] whitespace-nowrap transition-all ${selectedType === type.value
                                    ? 'bg-indigo-500 text-white'
                                    : 'bg-slate-800 text-slate-400'
                                    }`}
                            >
                                {type.label}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Venue Cards */}
            <div className="space-y-2 flex-1 overflow-y-auto no-scrollbar pb-2">
                {filteredVenues.map((venue, index) => {
                    const isAIPick = venue.badges.includes('ai-pick');
                    const isUnavailable = !venue.available;

                    return (
                        <motion.div
                            key={venue.id}
                            className={`rounded-xl overflow-hidden ${isUnavailable ? 'opacity-50' : ''}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div
                                onClick={() => !isUnavailable && handleSelect(venue)}
                                className={`w-full bg-slate-900/60 border border-slate-800/50 rounded-xl overflow-hidden text-left transition-all cursor-pointer ${isUnavailable ? '' : 'hover:border-indigo-500/30 active:scale-[0.98]'}`}
                            >
                                {/* Image */}
                                <div className="h-24 relative">
                                    <img
                                        src={venue.image}
                                        alt={venue.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

                                    {/* Badges */}
                                    <div className="absolute top-2 left-2 flex gap-1">
                                        {isAIPick && (
                                            <span className="px-1.5 py-0.5 bg-indigo-500 rounded text-[8px] font-bold text-white flex items-center gap-0.5">
                                                <Sparkles className="w-2.5 h-2.5" /> AI Pick
                                            </span>
                                        )}
                                        {venue.badges.includes('premium') && (
                                            <span className="px-1.5 py-0.5 bg-amber-500 rounded text-[8px] font-bold text-white">
                                                Premium
                                            </span>
                                        )}
                                    </div>

                                    {/* Match Score */}
                                    <span
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowMatchBreakdown(showMatchBreakdown === venue.id ? null : venue.id);
                                        }}
                                        className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 px-1.5 py-0.5 rounded cursor-pointer hover:bg-black/80"
                                    >
                                        <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                        <span className="text-[9px] text-white font-bold">{venue.matchScore}%</span>
                                    </span>

                                    {/* Price */}
                                    <div className="absolute bottom-2 right-2">
                                        <span className="text-sm font-bold text-emerald-400">
                                            ₹{(venue.price / 100000).toFixed(1)}L
                                        </span>
                                    </div>

                                    {/* Unavailable overlay */}
                                    {isUnavailable && (
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                            <span className="px-2 py-1 bg-red-500/80 rounded text-[10px] text-white font-medium">
                                                Booked for your date
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="p-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xs font-bold text-white">{venue.name}</h3>
                                            <div className="flex items-center gap-2 text-[9px] text-slate-400">
                                                <span className="flex items-center gap-0.5">
                                                    <MapPin className="w-2.5 h-2.5" /> {venue.location}
                                                </span>
                                                <span className="flex items-center gap-0.5">
                                                    <Users className="w-2.5 h-2.5" /> {venue.capacity}
                                                </span>
                                                <span className="flex items-center gap-0.5">
                                                    <Star className="w-2.5 h-2.5 text-yellow-400" /> {venue.rating}
                                                </span>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-500" />
                                    </div>

                                    {/* Amenities */}
                                    {venue.amenities && (
                                        <div className="mt-1.5 flex flex-wrap gap-1">
                                            {venue.amenities.slice(0, 3).map((amenity, i) => (
                                                <span key={i} className="px-1.5 py-0.5 bg-slate-800/50 rounded text-[8px] text-slate-400">
                                                    ✓ {amenity}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Match Breakdown (expandable) */}
                                    <AnimatePresence>
                                        {showMatchBreakdown === venue.id && venue.matchBreakdown && (
                                            <motion.div
                                                className="mt-2 p-2 bg-indigo-500/10 border border-indigo-500/30 rounded-lg"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                            >
                                                <div className="text-[9px] text-indigo-300 font-medium mb-1">Match Breakdown</div>
                                                <div className="space-y-1">
                                                    {Object.entries(venue.matchBreakdown).map(([key, value]) => (
                                                        <div key={key} className="flex items-center gap-2">
                                                            <span className="text-[8px] text-slate-400 capitalize w-16">{key}</span>
                                                            <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                                                                <div
                                                                    className={`h-full rounded-full ${value >= 90 ? 'bg-emerald-500' : value >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                                                                    style={{ width: `${value}%` }}
                                                                />
                                                            </div>
                                                            <span className="text-[8px] text-slate-400 w-8">{value}%</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}

export default VenueSelection;
