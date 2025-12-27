"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";

interface TerminalLogProps {
    step: number;
}

interface LogEntry {
    id: number;
    timestamp: string;
    type: "info" | "success" | "warning" | "system";
    message: string;
}

const logsByStep: Record<number, string[]> = {
    0: [
        "[INTENT] Analyzing user event requirements...",
        "[INTENT] Event type detected: Wedding",
        "[INTENT] Processing natural language parameters...",
    ],
    1: [
        "[MATCH] Querying 450k+ event templates...",
        "[MATCH] AI scoring templates by compatibility...",
        "[MATCH] Top matches: Royal Palace (98%), Garden Estate (92%)",
    ],
    2: [
        "[CONFIG] Validating guest count: 300",
        "[CONFIG] Budget analysis: ₹20L (OPTIMAL)",
        "[CONFIG] Date availability check: Oct 24, 2024",
    ],
    3: [
        "[COORD] Connecting to vendor network...",
        "[COORD] Venue: Locked ✓",
        "[COORD] Catering: Pending quotes...",
        "[COORD] Photography: 3 vendors available",
    ],
    4: [
        "[LOCK] Initiating resource reservation...",
        "[LOCK] Venue: RESERVED for 24 hours",
        "[LOCK] Deposit: Pending payment confirmation",
    ],
    5: [
        "[CONFIRM] All services locked ✓",
        "[CONFIRM] Contract generation complete",
        "[CONFIRM] Booking ID: EOE-2024-78432",
        "[SUCCESS] Event orchestration complete!",
    ],
};

export function TerminalLog({ step }: TerminalLogProps) {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const logIdRef = useRef(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stepLogs = logsByStep[step] || [];

        stepLogs.forEach((message, index) => {
            setTimeout(() => {
                const now = new Date();
                const timestamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

                const type: LogEntry["type"] =
                    message.includes("SUCCESS") ? "success" :
                        message.includes("✓") ? "success" :
                            message.includes("Pending") ? "warning" :
                                message.includes("[") ? "system" : "info";

                setLogs(prev => [...prev.slice(-20), {
                    id: logIdRef.current++,
                    timestamp,
                    type,
                    message
                }]);
            }, index * 800);
        });
    }, [step]);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [logs]);

    const getTypeColor = (type: LogEntry["type"]) => {
        switch (type) {
            case "success": return "text-emerald-400";
            case "warning": return "text-amber-400";
            case "system": return "text-indigo-400";
            default: return "text-slate-400";
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-950/50 rounded-xl border border-slate-800/50 overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800/50 bg-slate-900/50">
                <Terminal className="w-4 h-4 text-slate-500" />
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    Live Terminal
                </span>
                <div className="ml-auto flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                </div>
            </div>

            {/* Log content */}
            <div
                ref={containerRef}
                className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1 no-scrollbar"
            >
                <AnimatePresence>
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex gap-3"
                        >
                            <span className="text-slate-600 shrink-0">{log.timestamp}</span>
                            <span className={getTypeColor(log.type)}>{log.message}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Cursor */}
                <div className="flex items-center gap-1 text-slate-600">
                    <span>{">"}</span>
                    <motion.span
                        className="w-2 h-4 bg-indigo-500"
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                    />
                </div>
            </div>
        </div>
    );
}

export default TerminalLog;
