"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Zap, ChevronRight } from "lucide-react";
import { useSimulation } from "@/store/simulation";

interface ResourceLockProps {
    onNext?: () => void;
}

const CHECKS = ['Venue', 'Caterer', 'Photographer', 'Entertainment', 'Makeover', 'Decor'];

export function ResourceLock({ onNext }: ResourceLockProps) {
    const { addDecision, nextScreen, updateMetrics } = useSimulation();

    const [completedCount, setCompletedCount] = useState(0);
    const [currentlyChecking, setCurrentlyChecking] = useState<number | null>(null);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const [apiCalls, setApiCalls] = useState(0);
    const [allDone, setAllDone] = useState(false);

    // Single interval that handles everything
    useEffect(() => {
        let step = 0;

        const interval = setInterval(() => {
            if (step === 0) {
                setCurrentlyChecking(0);
                setApiCalls(prev => prev + 4);
                step = 1;
            } else if (step <= CHECKS.length) {
                const justCompleted = step - 1;
                setCompletedCount(step);
                setCurrentlyChecking(step < CHECKS.length ? step : null);
                setApiCalls(prev => prev + 4);

                addDecision({
                    agentId: 'venue-checker',
                    agentName: 'Venue Checker',
                    type: 'success',
                    message: `✓ ${CHECKS[justCompleted]} locked successfully`
                });

                if (step === CHECKS.length) {
                    setAllDone(true);
                    addDecision({
                        agentId: 'confirmation-engine',
                        agentName: 'Confirmation Engine',
                        type: 'success',
                        message: `🎉 All resources locked! Ready for payment.`
                    });
                    clearInterval(interval);
                }
                step++;
            }
        }, 600);

        const timer = setInterval(() => {
            setTimeElapsed(prev => prev + 100);
        }, 100);

        return () => {
            clearInterval(interval);
            clearInterval(timer);
        };
    }, [addDecision]);

    const handleContinue = () => {
        updateMetrics({
            apiCalls: apiCalls,
            processingTime: timeElapsed,
            confidenceScore: 94
        });
        if (onNext) onNext();
        nextScreen();
    };

    const progress = (completedCount / CHECKS.length) * 100;

    const getStatus = (index: number) => {
        if (index < completedCount) return 'available';
        if (index === currentlyChecking) return 'checking';
        return 'pending';
    };

    return (
        <motion.div
            className="flex flex-col h-full items-center justify-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Animated Lock Icon */}
            <motion.div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-3 relative"
                animate={allDone ? { scale: 1 } : { scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: allDone ? 0 : Infinity }}
            >
                {!allDone && <div className="absolute inset-[-3px] rounded-full border-2 border-indigo-400/30 animate-ping" />}
                {allDone ? (
                    <Check className="w-7 h-7 text-white" />
                ) : (
                    <Zap className="w-6 h-6 text-white" />
                )}
            </motion.div>

            <h2 className="text-base font-bold text-white mb-1">
                {allDone ? 'All Vendors Locked! ✓' : 'Locking Your Event'}
            </h2>
            <p className="text-[10px] text-slate-400 mb-3">
                {allDone ? 'Proceed to payment to confirm booking' : 'Validating all vendors...'}
            </p>

            {/* Progress Bar */}
            <div className="w-full max-w-xs mb-3">
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        className={`h-full ${allDone ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
                <div className="mt-1 flex justify-between text-[9px] text-slate-500">
                    <span>{completedCount}/{CHECKS.length} verified</span>
                    <span>{progress.toFixed(0)}%</span>
                </div>
            </div>

            {/* Checks List */}
            <div className="w-full max-w-xs space-y-1 mb-3">
                {CHECKS.map((name, index) => {
                    const status = getStatus(index);
                    return (
                        <div
                            key={name}
                            className="flex items-center gap-2 p-1.5 bg-slate-900/50 rounded-lg"
                        >
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center ${status === 'available' ? 'bg-emerald-500' :
                                    status === 'checking' ? 'bg-indigo-500' :
                                        'bg-slate-700'
                                }`}>
                                {status === 'available' ? (
                                    <Check className="w-2.5 h-2.5 text-white" />
                                ) : status === 'checking' ? (
                                    <Loader2 className="w-2.5 h-2.5 text-white animate-spin" />
                                ) : (
                                    <div className="w-1 h-1 bg-slate-500 rounded-full" />
                                )}
                            </div>
                            <span className={`text-[11px] ${status === 'available' ? 'text-emerald-400' :
                                    status === 'checking' ? 'text-indigo-400' :
                                        'text-slate-500'
                                }`}>
                                {name}
                            </span>
                            {status === 'available' && (
                                <span className="ml-auto text-[8px] text-emerald-400">Locked ✓</span>
                            )}
                            {status === 'checking' && (
                                <span className="ml-auto text-[8px] text-indigo-400">Checking...</span>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Stats */}
            <div className="w-full max-w-xs grid grid-cols-2 gap-2">
                <div className="p-1.5 bg-slate-900/50 rounded-lg text-center">
                    <div className="text-[8px] text-slate-500">Time Elapsed</div>
                    <div className="text-xs font-mono text-indigo-400">{(timeElapsed / 1000).toFixed(1)}s</div>
                </div>
                <div className="p-1.5 bg-slate-900/50 rounded-lg text-center">
                    <div className="text-[8px] text-slate-500">API Calls</div>
                    <div className="text-xs font-mono text-purple-400">{apiCalls}</div>
                </div>
            </div>

            {/* Continue Button - shows when all done */}
            {allDone && (
                <motion.button
                    onClick={handleContinue}
                    className="mt-4 w-full max-w-xs py-2.5 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 text-white"
                    style={{ background: "linear-gradient(135deg, #10b981, #059669)" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileTap={{ scale: 0.98 }}
                >
                    Continue to Payment <ChevronRight className="w-3.5 h-3.5" />
                </motion.button>
            )}

            {/* Speed Badge */}
            {progress > 50 && !allDone && (
                <motion.div
                    className="mt-2 px-2 py-0.5 bg-emerald-500/20 rounded-full text-[8px] text-emerald-400"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    ⚡ 20% faster than average!
                </motion.div>
            )}
        </motion.div>
    );
}

export default ResourceLock;
