"use client";

import { useEffect, useCallback } from 'react';
import { useSimulation } from '@/store/simulation';

// Messages for AI agents
const screenAgentMapping: Record<number, { agent: string; task: string }> = {
    0: { agent: 'intent-router', task: 'Parsing event type selection...' },
    1: { agent: 'budget-optimizer', task: 'Analyzing budget feasibility...' },
    2: { agent: 'memory-engine', task: 'Preparing path recommendations...' },
    3: { agent: 'venue-checker', task: 'Checking venue availability...' },
    4: { agent: 'budget-optimizer', task: 'Calculating service costs...' },
    5: { agent: 'venue-checker', task: 'Verifying selections...' },
    6: { agent: 'clash-predictor', task: 'Checking for conflicts...' },
    7: { agent: 'clash-predictor', task: 'Running final checks...' },
    8: { agent: 'confirmation-engine', task: 'Preparing summary...' },
    9: { agent: 'confirmation-engine', task: 'Locking resources...' },
    10: { agent: 'confirmation-engine', task: 'Finalizing booking...' }
};

// Hook for orchestrating animations and AI reactions
export const useOrchestration = (currentScreen: number) => {
    const { triggerAgent, completeAgent, addDecision, updateMetrics, selectedPath } = useSimulation();

    // Trigger AI agent based on screen with delay
    const triggerAgentWithDelay = useCallback((agentId: string, task: string, delay = 200) => {
        setTimeout(() => {
            triggerAgent(agentId, task);

            // Add decision log
            addDecision({
                agentId,
                agentName: agentId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
                type: 'ai',
                message: task
            });

            // Complete after simulation
            setTimeout(() => {
                completeAgent(agentId);
            }, 1500);
        }, delay);
    }, [triggerAgent, completeAgent, addDecision]);

    // Screen-specific orchestration
    useEffect(() => {
        const config = screenAgentMapping[currentScreen];
        if (!config) return;

        // Trigger the agent for this screen
        triggerAgentWithDelay(config.agent, config.task);

        // Update metrics
        setTimeout(() => {
            updateMetrics({
                apiCalls: currentScreen * 4 + Math.floor(Math.random() * 8),
                processingTime: currentScreen * 200 + Math.floor(Math.random() * 300),
                optionsAnalyzed: Math.floor(Math.random() * 30) + 10,
                confidenceScore: 85 + Math.floor(Math.random() * 10),
                vendorsContacted: Math.min(currentScreen, 6)
            });
        }, 300);
    }, [currentScreen, triggerAgentWithDelay, updateMetrics]);

    return {
        triggerAgentWithDelay
    };
};
