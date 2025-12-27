"use client";

import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

interface SystemNodeProps {
    index: number;
    label: string;
    sublabel: string;
    isActive: boolean;
    isComplete: boolean;
    icon: React.ReactNode;
}

export function SystemNode({
    index,
    label,
    sublabel,
    isActive,
    isComplete,
    icon
}: SystemNodeProps) {
    return (
        <motion.div
            className={`relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-500 ${isActive
                    ? "bg-indigo-500/10 border-indigo-500/50 shadow-lg shadow-indigo-500/20"
                    : isComplete
                        ? "bg-emerald-500/5 border-emerald-500/30"
                        : "bg-slate-900/50 border-slate-800/50"
                }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
        >
            {/* Timeline dot */}
            <div className={`absolute -left-[41px] w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isActive
                    ? "bg-indigo-500 border-indigo-400 animate-pulse"
                    : isComplete
                        ? "bg-emerald-500 border-emerald-400"
                        : "bg-slate-800 border-slate-700"
                }`}>
                {isComplete && <Check className="w-3 h-3 text-white" />}
                {isActive && <div className="w-2 h-2 bg-white rounded-full" />}
            </div>

            {/* Icon */}
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${isActive
                    ? "bg-indigo-500/20 text-indigo-400"
                    : isComplete
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-slate-800 text-slate-500"
                }`}>
                {isActive ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                    icon
                )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <h4 className={`font-semibold text-sm ${isActive ? "text-white" : isComplete ? "text-emerald-300" : "text-slate-400"
                    }`}>
                    {label}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{sublabel}</p>

                {/* Progress bar when active */}
                {isActive && (
                    <div className="mt-2 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                )}
            </div>

            {/* Status */}
            <div className={`text-[10px] font-mono px-2 py-1 rounded ${isActive
                    ? "bg-indigo-500/20 text-indigo-300"
                    : isComplete
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-slate-800 text-slate-500"
                }`}>
                {isActive ? "PROCESSING" : isComplete ? "DONE" : "PENDING"}
            </div>
        </motion.div>
    );
}

export default SystemNode;
