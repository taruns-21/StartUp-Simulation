"use client";

import { create } from 'zustand';
import type { SimulationState, Venue, Service, Template, Agent, Decision, Metrics } from '@/lib/types';

const initialAgents: Agent[] = [
    {
        id: 'intent-router',
        name: 'Intent Router',
        role: 'Parsing event requirements',
        avatar: '🎯',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'blue'
    },
    {
        id: 'memory-engine',
        name: 'Memory Engine',
        role: 'Finding similar events',
        avatar: '🧠',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'purple'
    },
    {
        id: 'venue-checker',
        name: 'Venue Checker',
        role: 'Analyzing venue availability',
        avatar: '🏛️',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'emerald'
    },
    {
        id: 'budget-optimizer',
        name: 'Budget Optimizer',
        role: 'Optimizing costs',
        avatar: '💰',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'amber'
    },
    {
        id: 'service-coordinator',
        name: 'Service Coordinator',
        role: 'Coordinating vendors',
        avatar: '🔗',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'indigo'
    },
    {
        id: 'confirmation-engine',
        name: 'Confirmation Engine',
        role: 'Finalizing booking',
        avatar: '✅',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'green'
    }
];

const initialMetrics: Metrics = {
    apiCalls: 0,
    processingTime: 0,
    confidenceScore: 0,
    budgetUtilization: 0,
    vendorsContacted: 0,
    optionsAnalyzed: 0
};

export const useSimulation = create<SimulationState>((set, get) => ({
    // Navigation
    currentScreen: 0,
    direction: 1,

    // Event Data
    eventType: null,
    eventLabel: null,
    location: '',
    date: new Date().toISOString().split('T')[0],
    guestCount: 200,
    budget: 500000,
    pathTaken: null,
    selectedTemplate: null,

    // Selections
    selectedVenue: null,
    selectedCaterer: null,
    selectedPhotographer: null,
    selectedMusic: null,
    selectedServices: [],

    // AI State
    agents: initialAgents,
    activeAgent: null,
    decisions: [],
    metrics: initialMetrics,

    // Animation State
    isAnimating: false,
    lastAction: new Date(),
    showConfetti: false,

    // Computed
    get totalCost() {
        const state = get();
        let total = 0;
        if (state.selectedVenue) total += state.selectedVenue.price;
        if (state.selectedCaterer && state.selectedCaterer.pricePerHead) {
            total += state.selectedCaterer.pricePerHead * state.guestCount;
        }
        if (state.selectedPhotographer) total += state.selectedPhotographer.price;
        if (state.selectedMusic) total += state.selectedMusic.price;
        state.selectedServices.forEach(service => {
            if (service.pricePerHead) {
                total += service.pricePerHead * state.guestCount;
            } else {
                total += service.price;
            }
        });
        return total;
    },

    // Actions
    nextScreen: () => set((state) => ({
        currentScreen: Math.min(state.currentScreen + 1, 6),
        direction: 1,
        lastAction: new Date()
    })),

    prevScreen: () => set((state) => ({
        currentScreen: Math.max(state.currentScreen - 1, 0),
        direction: -1,
        lastAction: new Date()
    })),

    setEventType: (type: string, label: string) => set({
        eventType: type,
        eventLabel: label,
        lastAction: new Date()
    }),

    setTemplate: (template: Template) => set({
        selectedTemplate: template,
        guestCount: template.guests,
        budget: template.cost,
        location: template.location,
        lastAction: new Date()
    }),

    setPathTaken: (path: 'template' | 'scratch') => set({
        pathTaken: path,
        lastAction: new Date()
    }),

    setBasics: (data) => set({
        ...data,
        lastAction: new Date()
    }),

    selectVenue: (venue: Venue) => set({
        selectedVenue: venue,
        lastAction: new Date()
    }),

    toggleService: (service: Service) => set((state) => {
        const exists = state.selectedServices.find(s => s.id === service.id);
        return {
            selectedServices: exists
                ? state.selectedServices.filter(s => s.id !== service.id)
                : [...state.selectedServices, service],
            lastAction: new Date()
        };
    }),

    addDecision: (decision) => set((state) => ({
        decisions: [
            {
                ...decision,
                id: `decision-${Date.now()}-${Math.random()}`,
                timestamp: new Date()
            },
            ...state.decisions
        ].slice(0, 50), // Keep last 50 decisions
        lastAction: new Date()
    })),

    triggerAgent: (agentId: string, task: string) => set((state) => ({
        agents: state.agents.map(agent =>
            agent.id === agentId
                ? { ...agent, status: 'processing' as const, currentTask: task, progress: 0 }
                : agent
        ),
        activeAgent: agentId,
        lastAction: new Date()
    })),

    completeAgent: (agentId: string) => set((state) => ({
        agents: state.agents.map(agent =>
            agent.id === agentId
                ? { ...agent, status: 'complete' as const, progress: 100, currentTask: null }
                : agent
        ),
        activeAgent: null,
        lastAction: new Date()
    })),

    updateMetrics: (metrics: Partial<Metrics>) => set((state) => ({
        metrics: { ...state.metrics, ...metrics },
        lastAction: new Date()
    })),

    setConfetti: (show: boolean) => set({ showConfetti: show }),

    reset: () => set({
        currentScreen: 0,
        direction: 1,
        eventType: null,
        eventLabel: null,
        location: '',
        date: new Date().toISOString().split('T')[0],
        guestCount: 200,
        budget: 500000,
        pathTaken: null,
        selectedTemplate: null,
        selectedVenue: null,
        selectedCaterer: null,
        selectedPhotographer: null,
        selectedMusic: null,
        selectedServices: [],
        agents: initialAgents,
        activeAgent: null,
        decisions: [],
        metrics: initialMetrics,
        isAnimating: false,
        lastAction: new Date(),
        showConfetti: false
    })
}));
