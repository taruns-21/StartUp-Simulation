"use client";

import { AgentBoard } from '@/components/control-room/AgentBoard';
import { DecisionFeed } from '@/components/control-room/DecisionFeed';
import { Brain } from 'lucide-react';
import { useSimulation } from '@/store/simulation';

export function ControlRoom() {
    const { currentScreen, selectedPath } = useSimulation();

    // Calculate total steps based on path
    const totalSteps = selectedPath === 'curated' ? 8 : (selectedPath === 'custom' ? 10 : 7);

    return (
        <>
            {/* Header */}
            <div className="border-b border-slate-800/50 px-6 py-3 shrink-0">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Brain className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white">
                                EOE <span className="text-indigo-400">2.0</span>
                            </h1>
                            <div className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">
                                AI Control Room
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900/80 rounded-lg border border-slate-800">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-[10px] text-slate-400 font-mono">Online</span>
                        <span className="text-[9px] text-slate-600">•</span>
                        <span className="text-[10px] text-slate-400 font-mono">Step {currentScreen + 1}/{totalSteps}</span>
                    </div>
                </div>
            </div>

            {/* Content Grid - Just Agent Board and Decision Feed */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 no-scrollbar">
                {/* Agent Board */}
                <AgentBoard />

                {/* Decision Feed */}
                <div className="flex-1 min-h-[350px]">
                    <DecisionFeed />
                </div>
            </div>
        </>
    );
}
