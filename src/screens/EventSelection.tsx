"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Building2, PartyPopper, Gift, ChevronRight, TrendingUp, Users } from "lucide-react";
import { useSimulation } from "@/store/simulation";

interface EventSelectionProps {
    onSelect?: (type: string) => void;
}

const eventTypes = [
    {
        id: "wedding",
        label: "Wedding",
        icon: Heart,
        color: "from-pink-500 to-rose-600",
        eventsThisMonth: 127,
        trending: "Royal Palace Package"
    },
    {
        id: "birthday",
        label: "Birthday",
        icon: PartyPopper,
        color: "from-amber-500 to-orange-600",
        eventsThisMonth: 89,
        trending: "Garden Party Theme"
    },
    {
        id: "corporate",
        label: "Corporate",
        icon: Building2,
        color: "from-blue-500 to-indigo-600",
        eventsThisMonth: 56,
        trending: "Tech Summit Setup"
    },
    {
        id: "anniversary",
        label: "Anniversary",
        icon: Gift,
        color: "from-purple-500 to-violet-600",
        eventsThisMonth: 34,
        trending: "Intimate Dinner"
    }
];

export function EventSelection({ onSelect }: EventSelectionProps) {
    const { setEventType, nextScreen, addDecision, triggerAgent } = useSimulation();

    const handleSelect = (type: typeof eventTypes[0]) => {
        setEventType(type.id, type.label);

        // Trigger Memory Engine
        triggerAgent('memory-engine', `Loading ${type.label} event data...`);

        addDecision({
            agentId: 'intent-router',
            agentName: 'Intent Router',
            type: 'user',
            message: `User selected: ${type.label}`
        });

        setTimeout(() => {
            addDecision({
                agentId: 'memory-engine',
                agentName: 'Memory Engine',
                type: 'ai',
                message: `Found ${type.eventsThisMonth} similar ${type.label.toLowerCase()} events. Most popular: ${type.trending}`
            });
        }, 500);

        if (onSelect) onSelect(type.id);
        nextScreen();
    };

    // Calculate total events for social proof
    const totalEventsThisWeekend = eventTypes.filter(t => t.id === 'wedding')[0].eventsThisMonth > 100 ? 12 : 8;

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Compact AI Orb Hero */}
            <div className="flex flex-col items-center text-center py-3">
                <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2 relative"
                    style={{ background: "linear-gradient(135deg, #6C5CE7, #8E2DE2, #FF6FD8)" }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    <div
                        className="absolute inset-[-3px] rounded-full blur-lg opacity-50"
                        style={{ background: "linear-gradient(135deg, #6C5CE7, #8E2DE2, #FF6FD8)" }}
                    />
                    <Sparkles className="w-5 h-5 text-white relative z-10" />
                </motion.div>

                <h1
                    className="text-base font-bold mb-0.5"
                    style={{
                        background: "linear-gradient(135deg, #ffffff, #a78bfa, #f472b6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}
                >
                    What are we celebrating?
                </h1>
                <p className="text-slate-400 text-[10px]">Let AI craft your perfect event</p>
            </div>

            {/* Social Proof Banner */}
            <motion.div
                className="mx-1 mb-2 px-2 py-1.5 rounded-lg bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center">
                    <TrendingUp className="w-3 h-3 text-orange-400" />
                </div>
                <span className="text-[9px] text-orange-200">
                    🔥 <strong>{totalEventsThisWeekend} weddings</strong> happening this weekend
                </span>
            </motion.div>

            {/* Event Cards */}
            <div className="space-y-1.5 px-1 flex-1 overflow-y-auto no-scrollbar">
                {eventTypes.map((type, index) => (
                    <motion.button
                        key={type.id}
                        onClick={() => handleSelect(type)}
                        className="w-full p-2.5 rounded-xl bg-slate-900/80 border border-white/5 flex items-center gap-2.5 active:scale-[0.98] transition-all hover:border-indigo-500/30"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 + 0.3 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${type.color} shadow-lg`}>
                            <type.icon className="w-4.5 h-4.5 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                            <h3 className="text-sm font-bold text-white">{type.label}</h3>
                            <div className="flex items-center gap-2 text-[9px]">
                                <span className="text-slate-400 flex items-center gap-0.5">
                                    <Users className="w-2.5 h-2.5" />
                                    {type.eventsThisMonth} this month
                                </span>
                            </div>
                        </div>
                        <div className="text-right mr-1">
                            <ChevronRight className="w-4 h-4 text-slate-500" />
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Bottom Trending */}
            <motion.div
                className="mt-2 px-2 py-1.5 bg-slate-900/50 rounded-lg border border-slate-800/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                <div className="text-[9px] text-slate-500 mb-1">Most Popular Right Now</div>
                <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 bg-indigo-500/20 rounded text-[8px] text-indigo-300 font-medium">
                        👑 Royal Palace Package
                    </span>
                    <span className="px-1.5 py-0.5 bg-pink-500/20 rounded text-[8px] text-pink-300 font-medium">
                        🌸 Garden Ceremony
                    </span>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default EventSelection;
