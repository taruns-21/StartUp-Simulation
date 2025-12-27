"use client";

import { useEffect, useRef } from "react";
import { Server, Router, Shield, Zap, Lock, CheckCircle } from "lucide-react";
import { SystemNode } from "./SystemNode";

interface SystemVisualizationProps {
    step: number;
}

const nodes = [
    {
        label: "Intent Router",
        sublabel: "Parsing event requirements",
        icon: <Router className="w-5 h-5" />,
        activeStep: 0
    },
    {
        label: "Template Matcher",
        sublabel: "AI-powered template matching",
        icon: <Zap className="w-5 h-5" />,
        activeStep: 1
    },
    {
        label: "Config Validator",
        sublabel: "Validating event parameters",
        icon: <Shield className="w-5 h-5" />,
        activeStep: 2
    },
    {
        label: "Service Coordinator",
        sublabel: "Coordinating vendor services",
        icon: <Server className="w-5 h-5" />,
        activeStep: 3
    },
    {
        label: "Resource Lock",
        sublabel: "Securing reservations",
        icon: <Lock className="w-5 h-5" />,
        activeStep: 4
    },
    {
        label: "Confirmation Engine",
        sublabel: "Finalizing booking",
        icon: <CheckCircle className="w-5 h-5" />,
        activeStep: 5
    }
];

export function SystemVisualization({ step }: SystemVisualizationProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

    // Auto-scroll to active node
    useEffect(() => {
        const activeNodeIndex = nodes.findIndex(node => node.activeStep === step);
        if (activeNodeIndex >= 0 && nodeRefs.current[activeNodeIndex] && containerRef.current) {
            nodeRefs.current[activeNodeIndex]?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }, [step]);

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center gap-2 mb-6 shrink-0">
                <Server className="w-4 h-4 text-slate-500" />
                <h3 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em]">
                    Backend Orchestration
                </h3>
                <div className="ml-auto text-[10px] font-mono text-indigo-400">
                    Step {step + 1} of {nodes.length}
                </div>
            </div>

            {/* Pipeline */}
            <div ref={containerRef} className="flex-1 overflow-y-auto no-scrollbar pr-4">
                <div className="relative border-l-2 border-slate-800 ml-6 pl-8 space-y-4 py-2">
                    {nodes.map((node, index) => (
                        <div
                            key={node.label}
                            ref={el => { nodeRefs.current[index] = el; }}
                        >
                            <SystemNode
                                index={index}
                                label={node.label}
                                sublabel={node.sublabel}
                                icon={node.icon}
                                isActive={step === node.activeStep}
                                isComplete={step > node.activeStep}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default SystemVisualization;
