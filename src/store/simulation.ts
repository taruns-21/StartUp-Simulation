"use client";

import { create } from 'zustand';
import type {
    SimulationState,
    Agent,
    Metrics,
    SmartInputData,
    ResourceLockStatus,
    PathType,
    Package,
    Service,
    Venue,
    MenuItem,
    AddOn,
    Decision,
    ResourceCheck,
    Conflict,
} from '@/lib/types';

// ============================================
// INITIAL AGENTS
// ============================================
const initialAgents: Agent[] = [
    {
        id: 'intent-router',
        name: 'Intent Router',
        role: 'Parsing event requirements',
        avatar: '🎯',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'blue',
        personality: 'Analytical and precise'
    },
    {
        id: 'memory-engine',
        name: 'Memory Engine',
        role: 'Finding similar events',
        avatar: '🧠',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'purple',
        personality: 'Knowledgeable and helpful'
    },
    {
        id: 'venue-checker',
        name: 'Venue Checker',
        role: 'Analyzing venue availability',
        avatar: '🏛️',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'emerald',
        personality: 'Thorough and detail-oriented'
    },
    {
        id: 'budget-optimizer',
        name: 'Budget Optimizer',
        role: 'Optimizing costs',
        avatar: '💰',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'amber',
        personality: 'Savvy and resourceful'
    },
    {
        id: 'clash-predictor',
        name: 'Clash Predictor',
        role: 'Detecting conflicts',
        avatar: '⚠️',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'red',
        personality: 'Vigilant and proactive'
    },
    {
        id: 'confirmation-engine',
        name: 'Confirmation Engine',
        role: 'Finalizing booking',
        avatar: '✅',
        status: 'idle',
        progress: 0,
        currentTask: null,
        color: 'green',
        personality: 'Reliable and celebratory'
    }
];

// ============================================
// INITIAL METRICS
// ============================================
const initialMetrics: Metrics = {
    apiCalls: 0,
    processingTime: 0,
    confidenceScore: 0,
    budgetUtilization: 0,
    vendorsContacted: 0,
    optionsAnalyzed: 0,
    greenScore: 0
};

// ============================================
// INITIAL SMART INPUT
// ============================================
const initialSmartInput: SmartInputData = {
    guestCount: 300,
    location: 'Bangalore',
    date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 90 days from now
    budgetMin: 300000,
    budgetMax: 800000,
    preferences: {
        vegNonVeg: 'both',
        alcohol: false,
        venueType: 'any'
    }
};

// ============================================
// INITIAL RESOURCE LOCK
// ============================================
const initialResourceLock: ResourceLockStatus = {
    isLocking: false,
    progress: 0,
    checks: [],
    conflicts: [],
    timeElapsed: 0
};

// ============================================
// STORE
// ============================================
export const useSimulation = create<SimulationState>((set, get) => ({
    // Navigation (10 screens: 0-9)
    currentScreen: 0,
    direction: 1,

    // Path Selection
    selectedPath: null,

    // Event Data
    eventType: null,
    eventLabel: null,
    smartInput: initialSmartInput,

    // Curated Path
    selectedPackage: null,
    packageSwaps: {},
    selectedAddOns: [],

    // Custom Path Selections
    selectedVenue: null,
    selectedCaterer: null,
    selectedPhotographer: null,
    selectedEntertainment: null,
    selectedMakeover: null,
    selectedDecor: null,
    selectedMenu: [],
    foodBuffer: 10,

    // AI State
    agents: initialAgents,
    activeAgent: null,
    decisions: [],
    metrics: initialMetrics,

    // Resource Lock
    resourceLockStatus: initialResourceLock,

    // Payment
    paymentMilestones: [],
    bookingRef: null,

    // Animation State
    isAnimating: false,
    lastAction: new Date(),
    showConfetti: false,

    // ============================================
    // COMPUTED VALUES (as regular properties calculated via get())
    // ============================================
    totalCost: 0,
    platformFee: 0,
    insurance: 0,
    gst: 0,
    finalTotal: 0,
    savings: 0,

    // Helper to recalculate costs
    recalculateCosts: () => set((state) => {
        let total = 0;

        if (state.selectedPath === 'curated' && state.selectedPackage) {
            // Start with package cost
            total = state.selectedPackage.totalCost;

            // Add swaps price differences (the swap replaces service in package)
            // We just use the total cost from package + add-ons

            // Add add-ons
            state.selectedAddOns.forEach(addOn => {
                total += addOn.price;
            });
        } else if (state.selectedPath === 'custom') {
            // Custom path
            if (state.selectedVenue) total += state.selectedVenue.price;

            if (state.selectedCaterer) {
                const catererCost = state.selectedCaterer.pricePerHead
                    ? state.selectedCaterer.pricePerHead * state.smartInput.guestCount * (1 + state.foodBuffer / 100)
                    : state.selectedCaterer.price;
                total += catererCost;
            }

            if (state.selectedPhotographer) total += state.selectedPhotographer.price;
            if (state.selectedEntertainment) total += state.selectedEntertainment.price;
            if (state.selectedMakeover) total += state.selectedMakeover.price;
            if (state.selectedDecor) total += state.selectedDecor.price;
        }

        const platformFee = total * 0.075;
        const insurance = total * 0.05;
        const gst = total * 0.18;
        const finalTotal = total + platformFee + insurance + gst;
        const savings = state.smartInput.budgetMax > finalTotal ? state.smartInput.budgetMax - finalTotal : 0;

        return {
            totalCost: total,
            platformFee,
            insurance,
            gst,
            finalTotal,
            savings,
            lastAction: new Date()
        };
    }),

    // ============================================
    // NAVIGATION ACTIONS
    // ============================================
    nextScreen: () => set((state) => ({
        currentScreen: Math.min(state.currentScreen + 1, 10),
        direction: 1,
        lastAction: new Date()
    })),

    prevScreen: () => set((state) => ({
        currentScreen: Math.max(state.currentScreen - 1, 0),
        direction: -1,
        lastAction: new Date()
    })),

    goToScreen: (screen: number) => set((state) => ({
        currentScreen: Math.max(0, Math.min(screen, 10)),
        direction: screen > state.currentScreen ? 1 : -1,
        lastAction: new Date()
    })),

    // ============================================
    // EVENT SETUP ACTIONS
    // ============================================
    setEventType: (type: string, label: string) => set({
        eventType: type,
        eventLabel: label,
        lastAction: new Date()
    }),

    setSmartInput: (data: Partial<SmartInputData>) => set((state) => ({
        smartInput: { ...state.smartInput, ...data },
        lastAction: new Date()
    })),

    setPath: (path: PathType) => set({
        selectedPath: path,
        lastAction: new Date()
    }),

    // ============================================
    // CURATED PATH ACTIONS
    // ============================================
    selectPackage: (pkg: Package) => set((state) => {
        const total = pkg.totalCost;
        const platformFee = total * 0.075;
        const insurance = total * 0.05;
        const gst = total * 0.18;
        const finalTotal = total + platformFee + insurance + gst;
        const savings = state.smartInput.budgetMax > finalTotal ? state.smartInput.budgetMax - finalTotal : 0;

        return {
            selectedPackage: pkg,
            packageSwaps: {},
            totalCost: total,
            platformFee,
            insurance,
            gst,
            finalTotal,
            savings,
            lastAction: new Date()
        };
    }),

    swapService: (serviceType: string, newService: Service) => set((state) => ({
        packageSwaps: { ...state.packageSwaps, [serviceType]: newService },
        lastAction: new Date()
    })),

    toggleAddOn: (addOn: AddOn) => set((state) => {
        const exists = state.selectedAddOns.find(a => a.id === addOn.id);
        const newAddOns = exists
            ? state.selectedAddOns.filter(a => a.id !== addOn.id)
            : [...state.selectedAddOns, addOn];

        // Recalculate with new add-ons
        let total = state.selectedPackage ? state.selectedPackage.totalCost : 0;
        newAddOns.forEach(ao => { total += ao.price; });

        const platformFee = total * 0.075;
        const insurance = total * 0.05;
        const gst = total * 0.18;
        const finalTotal = total + platformFee + insurance + gst;
        const savings = state.smartInput.budgetMax > finalTotal ? state.smartInput.budgetMax - finalTotal : 0;

        return {
            selectedAddOns: newAddOns,
            totalCost: total,
            platformFee,
            insurance,
            gst,
            finalTotal,
            savings,
            lastAction: new Date()
        };
    }),

    // ============================================
    // CUSTOM PATH ACTIONS
    // ============================================
    selectVenue: (venue: Venue) => set({
        selectedVenue: venue,
        lastAction: new Date()
    }),

    selectCaterer: (caterer: Service) => set({
        selectedCaterer: caterer,
        lastAction: new Date()
    }),

    selectPhotographer: (photographer: Service) => set({
        selectedPhotographer: photographer,
        lastAction: new Date()
    }),

    selectEntertainment: (entertainment: Service) => set({
        selectedEntertainment: entertainment,
        lastAction: new Date()
    }),

    selectMakeover: (makeover: Service) => set({
        selectedMakeover: makeover,
        lastAction: new Date()
    }),

    selectDecor: (decor: Service) => set({
        selectedDecor: decor,
        lastAction: new Date()
    }),

    toggleMenuItem: (item: MenuItem) => set((state) => {
        const exists = state.selectedMenu.find(m => m.id === item.id);
        return {
            selectedMenu: exists
                ? state.selectedMenu.filter(m => m.id !== item.id)
                : [...state.selectedMenu, item],
            lastAction: new Date()
        };
    }),

    setFoodBuffer: (buffer: 5 | 10 | 15) => set({
        foodBuffer: buffer,
        lastAction: new Date()
    }),

    // ============================================
    // AI ACTIONS
    // ============================================
    addDecision: (decision) => set((state) => ({
        decisions: [
            {
                ...decision,
                id: `decision-${Date.now()}-${Math.random()}`,
                timestamp: new Date()
            },
            ...state.decisions
        ].slice(0, 100), // Keep last 100 decisions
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

    // ============================================
    // RESOURCE LOCK ACTIONS
    // ============================================
    startResourceLock: () => set((state) => {
        const checks: ResourceCheck[] = [
            { id: 'venue', name: 'Venue', type: 'venue', status: 'pending' },
            { id: 'caterer', name: 'Caterer', type: 'caterer', status: 'pending' },
            { id: 'photographer', name: 'Photographer', type: 'photographer', status: 'pending' },
            { id: 'entertainment', name: 'Entertainment', type: 'entertainment', status: 'pending' },
            { id: 'makeover', name: 'Makeover', type: 'makeover', status: 'pending' },
            { id: 'decor', name: 'Decor', type: 'decor', status: 'pending' },
        ];

        return {
            resourceLockStatus: {
                isLocking: true,
                progress: 0,
                checks,
                conflicts: [],
                timeElapsed: 0
            },
            lastAction: new Date()
        };
    }),

    updateResourceCheck: (id: string, status: ResourceCheck['status']) => set((state) => ({
        resourceLockStatus: {
            ...state.resourceLockStatus,
            checks: state.resourceLockStatus.checks.map(check =>
                check.id === id ? { ...check, status } : check
            ),
            progress: (state.resourceLockStatus.checks.filter(c =>
                c.status === 'available' || c.status === 'resolved'
            ).length + 1) / state.resourceLockStatus.checks.length * 100
        },
        lastAction: new Date()
    })),

    addConflict: (conflict) => set((state) => ({
        resourceLockStatus: {
            ...state.resourceLockStatus,
            conflicts: [
                ...state.resourceLockStatus.conflicts,
                { ...conflict, id: `conflict-${Date.now()}` }
            ]
        },
        lastAction: new Date()
    })),

    resolveConflict: (id: string) => set((state) => ({
        resourceLockStatus: {
            ...state.resourceLockStatus,
            conflicts: state.resourceLockStatus.conflicts.map(c =>
                c.id === id ? { ...c, resolved: true } : c
            )
        },
        lastAction: new Date()
    })),

    // ============================================
    // PAYMENT ACTIONS
    // ============================================
    initiatePayment: () => set((state) => {
        const total = state.finalTotal;
        const eventDate = new Date(state.smartInput.date);
        const thirtyDaysBefore = new Date(eventDate);
        thirtyDaysBefore.setDate(thirtyDaysBefore.getDate() - 30);
        const twoDaysAfter = new Date(eventDate);
        twoDaysAfter.setDate(twoDaysAfter.getDate() + 2);

        return {
            paymentMilestones: [
                {
                    id: 'milestone-1',
                    name: 'Booking Confirmation',
                    percentage: 10,
                    amount: total * 0.1,
                    dueDate: new Date().toISOString(),
                    status: 'due',
                    description: 'Locks all vendors and secures your date'
                },
                {
                    id: 'milestone-2',
                    name: 'Advance Payment',
                    percentage: 40,
                    amount: total * 0.4,
                    dueDate: thirtyDaysBefore.toISOString(),
                    status: 'pending',
                    description: 'Vendors begin preparing for your event'
                },
                {
                    id: 'milestone-3',
                    name: 'Final Settlement',
                    percentage: 50,
                    amount: total * 0.5,
                    dueDate: twoDaysAfter.toISOString(),
                    status: 'pending',
                    description: 'Released after event completion'
                }
            ],
            bookingRef: `EOE-${state.eventType?.toUpperCase().slice(0, 3) || 'EVT'}-${Date.now().toString().slice(-6)}`,
            lastAction: new Date()
        };
    }),

    completePayment: (milestoneId: string) => set((state) => ({
        paymentMilestones: state.paymentMilestones.map(m =>
            m.id === milestoneId ? { ...m, status: 'paid' as const } : m
        ),
        lastAction: new Date()
    })),

    // ============================================
    // UTILITY ACTIONS
    // ============================================
    setConfetti: (show: boolean) => set({ showConfetti: show }),

    reset: () => set({
        currentScreen: 0,
        direction: 1,
        selectedPath: null,
        eventType: null,
        eventLabel: null,
        smartInput: initialSmartInput,
        selectedPackage: null,
        packageSwaps: {},
        selectedAddOns: [],
        selectedVenue: null,
        selectedCaterer: null,
        selectedPhotographer: null,
        selectedEntertainment: null,
        selectedMakeover: null,
        selectedDecor: null,
        selectedMenu: [],
        foodBuffer: 10,
        agents: initialAgents,
        activeAgent: null,
        decisions: [],
        metrics: initialMetrics,
        resourceLockStatus: initialResourceLock,
        paymentMilestones: [],
        bookingRef: null,
        isAnimating: false,
        lastAction: new Date(),
        showConfetti: false
    })
}));
