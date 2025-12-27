"use client";

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Share2, Calendar } from 'lucide-react';
import { useSimulation } from '@/store/simulation';

export function LockConfirmation() {
    const { setConfetti, totalCost } = useSimulation();

    useEffect(() => {
        // Trigger confetti on mount
        setConfetti(true);

        // Stop confetti after 5 seconds
        const timer = setTimeout(() => {
            setConfetti(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, [setConfetti]);

    const bookingRef = `EOE-${Date.now().toString().slice(-8)}`;

    return (
        <motion.div
            className="space-y-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >            {/* Success Icon */}
            <motion.div
                className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
                <CheckCircle className="w-10 h-10 text-white" />
            </motion.div>

            {/* Success Message */}
            <div>
                <motion.h2
                    className="text-xl font-bold text-white mb-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    Booking Confirmed!
                </motion.h2>
                <motion.p
                    className="text-xs text-slate-400"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Your event is now secured
                </motion.p>
            </div>

            {/* Booking Reference */}
            <motion.div
                className="p-3 bg-slate-900/50 rounded-xl border border-slate-800/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <div className="text-[9px] text-slate-500 uppercase tracking-wider mb-1">
                    Booking Reference
                </div>
                <div className="text-lg font-mono font-bold text-white">
                    {bookingRef}
                </div>
            </motion.div>

            {/* Stats */}
            <motion.div
                className="grid grid-cols-3 gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
            >
                <div className="p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <div className="text-[9px] text-slate-500">Total</div>
                    <div className="text-xs font-bold text-emerald-400">
                        ₹{(totalCost / 100000).toFixed(1)}L
                    </div>
                </div>
                <div className="p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <div className="text-[9px] text-slate-500">Time</div>
                    <div className="text-xs font-bold text-indigo-400">8.3s</div>
                </div>
                <div className="p-2 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <div className="text-[9px] text-slate-500">Vendors</div>
                    <div className="text-xs font-bold text-purple-400">4</div>
                </div>
            </motion.div>

            {/* Next Steps */}
            <motion.div
                className="text-left p-3 bg-slate-900/50 rounded-xl border border-slate-800/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
            >
                <div className="text-[10px] text-slate-400 mb-2">Next Steps</div>
                <div className="space-y-2">
                    <div className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                        <div className="text-[10px] text-slate-300">
                            Check your email for confirmation details
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-indigo-500 rounded-full mt-1.5 shrink-0" />
                        <div className="text-[10px] text-slate-300">
                            Vendors will contact you within 24 hours
                        </div>
                    </div>
                    <div className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-purple-500 rounded-full mt-1.5 shrink-0" />
                        <div className="text-[10px] text-slate-300">
                            Payment link sent to your registered mobile
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                className="grid grid-cols-2 gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
            >
                <button className="py-2 px-3 bg-slate-900/80 border border-slate-800 rounded-lg text-white text-xs flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors">
                    <Download className="w-3.5 h-3.5" />
                    Download
                </button>
                <button className="py-2 px-3 bg-slate-900/80 border border-slate-800 rounded-lg text-white text-xs flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors">
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                </button>
            </motion.div>

            {/* Add to Calendar */}
            <motion.button
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium text-xs flex items-center justify-center gap-1.5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileTap={{ scale: 0.98 }}
            >
                <Calendar className="w-3.5 h-3.5" />
                Add to Calendar
            </motion.button>
        </motion.div>
    );
}
