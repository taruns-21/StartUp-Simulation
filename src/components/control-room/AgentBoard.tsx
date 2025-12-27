"use client";

import { motion } from 'framer-motion';
import { useSimulation } from '@/store/simulation';
import { Brain, Zap, CheckCircle } from 'lucide-react';

export function AgentBoard() {
    const { agents } = useSimulation();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'processing':
                return 'border-indigo-500 bg-indigo-500/10';
            case 'complete':
                return 'border-emerald-500 bg-emerald-500/10';
            case 'error':
                return 'border-red-500 bg-red-500/10';
            default:
                return 'border-slate-800 bg-slate-900/40';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'processing':
                return <Zap className="w-3 h-3 text-indigo-400 animate-pulse" />;
            case 'complete':
                return <CheckCircle className="w-3 h-3 text-emerald-400" />;
            default:
                return <Brain className="w-3 h-3 text-slate-500" />;
        }
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-slate-500" />
                <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">
                    AI Agents
                </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
                {agents.map((agent, index) => (
                    <motion.div
                        key={agent.id}
                        className={`p-2.5 rounded-xl border transition-all ${getStatusColor(agent.status)}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <div className="text-xl">{agent.avatar}</div>
                            <div className="flex-1 min-w-0">
                                <div className="text-xs font-bold text-white truncate">{agent.name}</div>
                                <div className="text-[8px] text-slate-500 truncate">{agent.role}</div>
                            </div>
                            {getStatusIcon(agent.status)}
                        </div>

                        {/* Progress Bar */}
                        {agent.status === 'processing' && (
                            <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${agent.progress}%` }}
                                    transition={{ duration: 1.5 }}
                                />
                            </div>
                        )}

                        {/* Current Task */}
                        {agent.currentTask && (
                            <div className="mt-1.5 text-[9px] text-indigo-300 font-mono truncate">
                                {agent.currentTask}
                            </div>
                        )}

                        {/* Completion Status */}
                        {agent.status === 'complete' && (
                            <div className="mt-1.5 text-[9px] text-emerald-400 font-medium">
                                ✓ Complete
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
