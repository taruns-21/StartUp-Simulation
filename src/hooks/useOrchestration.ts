"use client";

import { useEffect, useCallback } from 'react';
import { useSimulation } from '@/store/simulation';
import { agentMessages, systemMessages } from '@/lib/messages';

// Hook for orchestrating animations and AI reactions
export const useOrchestration = (currentScreen: number) => {
    const { triggerAgent, completeAgent, addDecision, updateMetrics } = useSimulation();

    // Trigger AI agent based on screen with delay
    const triggerAgentWithDelay = useCallback((agentId: string, task: string, delay = 200) => {
        setTimeout(() => {
            triggerAgent(agentId, task);

            // Add decision log
            const agent = agentMessages[agentId as keyof typeof agentMessages];
            addDecision({
                agentId,
                agentName: agentId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
                type: 'ai',
                message: typeof agent?.working === 'function'
                    ? (agent.working as (count: number) => string)(0)
                    : (agent?.working as string) || task
            });

            // Complete after simulation
            setTimeout(() => {
                completeAgent(agentId);
            }, 1500);
        }, delay);
    }, [triggerAgent, completeAgent, addDecision]);

    // Screen-specific orchestration
    useEffect(() => {
        const transition = systemMessages.screenTransitions[currentScreen as keyof typeof systemMessages.screenTransitions];
        if (!transition) return;

        // Trigger the agent for this screen
        triggerAgentWithDelay(transition.agent, transition.message);

        // Update metrics
        setTimeout(() => {
            updateMetrics({
                apiCalls: currentScreen * 3 + Math.floor(Math.random() * 5),
                processingTime: currentScreen * 250 + Math.floor(Math.random() * 200),
                optionsAnalyzed: Math.floor(Math.random() * 20) + 10
            });
        }, 300);
    }, [currentScreen, triggerAgentWithDelay, updateMetrics]);

    return {
        triggerAgentWithDelay
    };
};
