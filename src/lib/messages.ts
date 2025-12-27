// AI Agent personality messages and responses

export const agentMessages = {
    'intent-router': {
        idle: 'Ready to analyze event requirements',
        working: (eventType: string) => `Parsing ${eventType} event parameters...`,
        complete: (eventType: string) => `✅ ${eventType} event identified`,
        noResults: 'Unable to parse event type'
    },
    'memory-engine': {
        idle: 'Ready to find similar events',
        working: (count: number) => `Analyzing ${count} past events...`,
        complete: (matches: number) => `🎯 Found ${matches} similar events`,
        noResults: 'This is unique! Let\'s build from scratch...'
    },
    'venue-checker': {
        idle: 'Standing by for venue analysis',
        working: (count: number) => `Checking ${count} venues for availability...`,
        complete: (available: number) => `✨ ${available} venues available`,
        conflict: 'Date conflict detected - suggesting alternatives'
    },
    'budget-optimizer': {
        idle: 'Ready to optimize costs',
        working: 'Analyzing budget distribution...',
        complete: (saved: number) => `💰 Optimized! Saved ₹${(saved / 1000).toFixed(0)}k`,
        warning: (over: number) => `⚠️ Over budget by ₹${(over / 1000).toFixed(0)}k`
    },
    'service-coordinator': {
        idle: 'Awaiting vendor coordination',
        working: (vendors: number) => `Contacting ${vendors} vendors...`,
        complete: (confirmed: number) => `🔗 ${confirmed} services coordinated`,
        pending: 'Waiting for vendor responses...'
    },
    'confirmation-engine': {
        idle: 'Ready to finalize booking',
        working: 'Securing reservations...',
        complete: (time: number) => `✅ Locked in ${time.toFixed(1)}s`,
        error: 'Reservation conflict - retrying'
    }
};

export const celebrationMessages = {
    venueSelected: [
        '🎉 Excellent choice! This venue is perfect.',
        '✨ Great pick! Guests will love this location.',
        '🏆 Premium venue secured!',
    ],
    budgetOptimized: [
        '💰 Nice! I saved you ₹18k.',
        '💎 Smart choices leading to big savings!',
        '📊 Budget optimized perfectly.',
    ],
    eventLocked: [
        '✅ All set! Your event is locked in 8.3s.',
        '🎯 Booking confirmed in record time!',
        '🚀 Done! Fastest booking this week.',
    ],
    serviceAdded: [
        '👍 Added successfully',
        '✔️ Service confirmed',
        '⚡ Quick selection!',
    ]
};

export const systemMessages = {
    screenTransitions: {
        0: { agent: 'intent-router', message: 'Initializing event orchestration engine...' },
        1: { agent: 'memory-engine', message: 'Searching vector database for similar events...' },
        2: { agent: 'budget-optimizer', message: 'Analyzing budget constraints...' },
        3: { agent: 'venue-checker', message: 'Scanning venue inventory...' },
        4: { agent: 'service-coordinator', message: 'Coordinating vendor services...' },
        5: { agent: 'budget-optimizer', message: 'Final cost optimization...' },
        6: { agent: 'confirmation-engine', message: 'Securing all reservations...' }
    },
    insights: [
        '🔥 12 users are viewing this venue right now',
        '📸 This photographer was just booked for a similar event',
        '💰 Users save avg ₹25k using AI suggestions',
        '👰 5-star review just posted for this vendor',
        '⚡ Only 3 slots left for this date',
        '🎯 AI confidence: 94% match for your requirements',
        '📊 This package is 18% below market average',
    ]
};

export const getRandomCelebration = (type: keyof typeof celebrationMessages): string => {
    const messages = celebrationMessages[type];
    return messages[Math.floor(Math.random() * messages.length)];
};

export const getRandomInsight = (): string => {
    return systemMessages.insights[Math.floor(Math.random() * systemMessages.insights.length)];
};
