"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Brain, Users, DollarSign, Check } from "lucide-react";
import { useSimulation } from "@/store/simulation";

interface BasicsProps {
    onNext: () => void;
}

export function Basics({ onNext }: BasicsProps) {
    const { setBasics, nextScreen, addDecision } = useSimulation();
    const [guestCount, setGuestCount] = useState(300);
    const [budget, setBudget] = useState(2000000);
    const [date, setDate] = useState("2024-10-24");
    const [location, setLocation] = useState("Bangalore");
    const [strictMode, setStrictMode] = useState(false);

    const handleNext = () => {
        setBasics({ location, date, guestCount, budget });
        addDecision({
            agentId: 'budget-optimizer',
            agentName: 'Budget Optimizer',
            type: 'ai',
            message: `Analyzing ₹${(budget / 100000).toFixed(1)}L budget for ${guestCount} guests...`
        });
        nextScreen();
        onNext();
    };

    return (
        <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Compact Header */}
            <div className="flex items-center gap-2">
                <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #6C5CE7, #8E2DE2, #FF6FD8)" }}
                >
                    <User className="w-4 h-4 text-white" />
                </div>
                <div>
                    <h2 className="text-sm font-bold text-white">The Basics</h2>
                    <p className="text-[9px] text-slate-400">Configure your event</p>
                </div>
            </div>

            {/* Compact AI Card */}
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/10">
                <div className="flex gap-2.5 items-center">
                    <motion.div
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)" }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <Brain className="w-4 h-4 text-white" />
                    </motion.div>
                    <div className="flex-1">
                        <div className="text-[10px] text-white font-medium">AI Reality Check</div>
                        <p className="text-[9px] text-slate-400">
                            {guestCount} guests → ₹{(guestCount * 1800 / 100000).toFixed(1)}L recommended
                        </p>
                    </div>
                </div>
            </div>

            {/* Location Input */}
            <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/50">
                <label className="text-[9px] text-slate-500 block mb-1.5">Location</label>
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter city..."
                    className="w-full bg-transparent text-xs text-white outline-none placeholder-slate-600"
                />
            </div>

            {/* Compact Sliders */}
            <div className="space-y-2">
                <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/50">
                    <div className="flex justify-between text-[10px] mb-1.5">
                        <span className="text-slate-400 flex items-center gap-1"><Users className="w-3 h-3" /> Guests</span>
                        <span className="font-mono text-white font-bold">{guestCount}</span>
                    </div>
                    <input type="range" min="50" max="1000" step="10" value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-full h-1.5 rounded cursor-pointer accent-indigo-500" />
                </div>

                <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/50">
                    <div className="flex justify-between text-[10px] mb-1.5">
                        <span className="text-slate-400 flex items-center gap-1"><DollarSign className="w-3 h-3" /> Budget</span>
                        <span className="font-mono text-emerald-400 font-bold">₹{(budget / 100000).toFixed(1)}L</span>
                    </div>
                    <input type="range" min="100000" max="5000000" step="50000" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full h-1.5 rounded cursor-pointer accent-emerald-500" />
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/50">
                        <label className="text-[9px] text-slate-500 block mb-1">Date</label>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-transparent text-[10px] w-full outline-none text-white font-mono" />
                    </div>
                    <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/50 flex items-center justify-between">
                        <span className="text-[9px] text-slate-500">Strict</span>
                        <button onClick={() => setStrictMode(!strictMode)} className={`w-8 h-4 rounded-full relative transition-all ${strictMode ? "bg-red-500" : "bg-slate-700"}`}>
                            <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-all ${strictMode ? "left-4" : "left-0.5"}`} />
                        </button>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <motion.button
                onClick={handleNext}
                className="w-full py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
                whileTap={{ scale: 0.98 }}
            >
                Find Venues <Check className="w-3.5 h-3.5" />
            </motion.button>
        </motion.div>
    );
}

export default Basics;
