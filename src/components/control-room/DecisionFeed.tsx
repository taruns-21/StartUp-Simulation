"use client";

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSimulation } from '@/store/simulation';
import { Clock, User, Brain, AlertTriangle, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export function DecisionFeed() {
    const { decisions } = useSimulation();
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Auto-scroll to top when new decision arrives
        if (containerRef.current) {
            containerRef.current.scrollTop = 0;
        }
    }, [decisions.length]);

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'user':
                return 'border-blue-500/30 bg-blue-500/10 text-blue-300';
            case 'ai':
                return 'border-purple-500/30 bg-purple-500/10 text-purple-300';
            case 'warning':
                return 'border-amber-500/30 bg-amber-500/10 text-amber-300';
            case 'success':
                return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';
            default:
                return 'border-slate-700 bg-slate-800/50 text-slate-300';
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'user':
                return <User className="w-3 h-3" />;
            case 'ai':
                return <Brain className="w-3 h-3" />;
            case 'warning':
                return <AlertTriangle className="w-3 h-3" />;
            case 'success':
                return <CheckCircle className="w-3 h-3" />;
            default:
                return <Clock className="w-3 h-3" />;
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-3 shrink-0">
                <Clock className="w-4 h-4 text-slate-500" />
                <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">
                    Decision Feed
                </h3>
                <div className="ml-auto text-[9px] text-slate-600 font-mono">
                    {decisions.length} events
                </div>
            </div>

            <div ref={containerRef} className="flex-1 overflow-y-auto space-y-2 no-scrollbar">
                <AnimatePresence initial={false}>
                    {decisions.map((decision, index) => (
                        <motion.div
                            key={decision.id}
                            className={`p-2 rounded-lg border ${getTypeColor(decision.type)}`}
                            initial={{ opacity: 0, x: 20, height: 0 }}
                            animate={{ opacity: 1, x: 0, height: 'auto' }}
                            exit={{ opacity: 0, x: -20, height: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="flex items-start gap-2">
                                <div className="mt-0.5 shrink-0">{getIcon(decision.type)}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-[9px] font-bold truncate">{decision.agentName}</span>
                                        <span className="text-[8px] text-slate-500 shrink-0">
                                            {format(new Date(decision.timestamp), 'HH:mm:ss')}
                                        </span>
                                    </div>
                                    <p className="text-[10px] leading-tight">{decision.message}</p>
                                    {decision.details && (
                                        <p className="text-[9px] text-slate-500 mt-1 leading-tight">
                                            {decision.details}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {decisions.length === 0 && (
                    <div className="text-center py-8 text-[10px] text-slate-600">
                        No decisions yet. AI agents will log their actions here.
                    </div>
                )}
            </div>
        </div>
    );
}
