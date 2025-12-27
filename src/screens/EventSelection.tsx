"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Building2, PartyPopper, ChevronRight } from "lucide-react";
import { useSimulation } from "@/store/simulation";

interface EventSelectionProps {
    onSelect: (type: string) => void;
}

const eventTypes = [
    { id: "wedding", label: "Wedding", icon: Heart, color: "from-pink-500 to-rose-600", templates: 4 },
    { id: "corporate", label: "Corporate", icon: Building2, color: "from-blue-500 to-indigo-600", templates: 3 },
    { id: "birthday", label: "Birthday", icon: PartyPopper, color: "from-amber-500 to-orange-600", templates: 5 }
];

export function EventSelection({ onSelect }: EventSelectionProps) {
    const { setEventType, nextScreen, addDecision } = useSimulation();

    const handleSelect = (type: typeof eventTypes[0]) => {
        setEventType(type.id, type.label);
        addDecision({
            agentId: 'intent-router',
            agentName: 'Intent Router',
            type: 'user',
            message: `User selected ${type.label} event type`
        });
        onSelect(type.id);
        nextScreen();
    };

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Compact AI Orb Hero */}
            <div className="flex flex-col items-center text-center py-4">
                <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-3 relative"
                    style={{ background: "linear-gradient(135deg, #6C5CE7, #8E2DE2, #FF6FD8)" }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    <div
                        className="absolute inset-[-3px] rounded-full blur-lg opacity-50"
                        style={{ background: "linear-gradient(135deg, #6C5CE7, #8E2DE2, #FF6FD8)" }}
                    />
                    <Sparkles className="w-6 h-6 text-white relative z-10" />
                </motion.div>

                <h1
                    className="text-lg font-bold mb-1"
                    style={{
                        background: "linear-gradient(135deg, #ffffff, #a78bfa, #f472b6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}
                >
                    What are we celebrating?
                </h1>
                <p className="text-slate-400 text-xs">Let AI craft your perfect event</p>
            </div>

            {/* Compact Event Cards */}
            <div className="space-y-2 px-1">
                {eventTypes.map((type, index) => (
                    <motion.button
                        key={type.id}
                        onClick={() => handleSelect(type)}
                        className="w-full p-3 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center gap-3 active:scale-[0.98] transition-all hover:border-indigo-500/30"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${type.color} shadow-lg`}>
                            <type.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                            <h3 className="text-sm font-bold text-white">{type.label}</h3>
                            <p className="text-[10px] text-slate-400">{type.templates} AI templates</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}

export default EventSelection;

