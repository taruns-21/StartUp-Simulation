"use client";

import CountUp from 'react-countup';
import { useSimulation } from '@/store/simulation';
import { Activity, Clock, Target, Wallet, Users, Database } from 'lucide-react';

export function MetricsPanel() {
    const { metrics } = useSimulation();

    const metricCards = [
        {
            label: 'API Calls',
            value: metrics.apiCalls,
            icon: Activity,
            color: 'text-blue-400',
            bgColor: 'bg-blue-500/10',
            borderColor: 'border-blue-500/30'
        },
        {
            label: 'Processing Time',
            value: metrics.processingTime,
            suffix: 'ms',
            icon: Clock,
            color: 'text-purple-400',
            bgColor: 'bg-purple-500/10',
            borderColor: 'border-purple-500/30'
        },
        {
            label: 'Confidence',
            value: metrics.confidenceScore,
            suffix: '%',
            icon: Target,
            color: 'text-emerald-400',
            bgColor: 'bg-emerald-500/10',
            borderColor: 'border-emerald-500/30'
        },
        {
            label: 'Budget Used',
            value: metrics.budgetUtilization,
            suffix: '%',
            icon: Wallet,
            color: 'text-amber-400',
            bgColor: 'bg-amber-500/10',
            borderColor: 'border-amber-500/30'
        },
        {
            label: 'Vendors',
            value: metrics.vendorsContacted,
            icon: Users,
            color: 'text-indigo-400',
            bgColor: 'bg-indigo-500/10',
            borderColor: 'border-indigo-500/30'
        },
        {
            label: 'Options Analyzed',
            value: metrics.optionsAnalyzed,
            icon: Database,
            color: 'text-pink-400',
            bgColor: 'bg-pink-500/10',
            borderColor: 'border-pink-500/30'
        }
    ];

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-slate-500" />
                <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">
                    Live Metrics
                </h3>
            </div>

            <div className="grid grid-cols-3 gap-2">
                {metricCards.map((metric, index) => (
                    <div
                        key={metric.label}
                        className={`p-2 rounded-xl border ${metric.bgColor} ${metric.borderColor}`}
                    >
                        <div className="flex items-center gap-1.5 mb-1">
                            <metric.icon className={`w-3 h-3 ${metric.color}`} />
                            <span className="text-[8px] text-slate-400 uppercase tracking-wider">
                                {metric.label}
                            </span>
                        </div>
                        <div className={`text-lg font-bold font-mono ${metric.color}`}>
                            <CountUp
                                end={metric.value}
                                duration={0.8}
                                decimals={0}
                                suffix={metric.suffix || ''}
                            />
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary Stats */}
            {metrics.confidenceScore > 0 && (
                <div className="p-2.5 bg-slate-900/50 rounded-xl border border-slate-800/50">
                    <div className="grid grid-cols-2 gap-2 text-[9px]">
                        <div>
                            <span className="text-slate-500">Avg Response:</span>
                            <span className="text-white font-medium ml-1">{(metrics.processingTime / metrics.apiCalls || 0).toFixed(0)}ms</span>
                        </div>
                        <div>
                            <span className="text-slate-500">Efficiency:</span>
                            <span className="text-emerald-400 font-medium ml-1">High</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
