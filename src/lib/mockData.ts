// Mock data for EOE 2.0 Enhanced Simulation
import type { Venue, Service, Template, Package, AddOn, MenuItem, SocialProofItem } from './types';

// ============================================
// VENUES
// ============================================
export const mockVenues: Venue[] = [
    {
        id: 'v1',
        name: 'The Grand Ballroom',
        image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop',
        rating: 4.8,
        reviews: 342,
        capacity: 800,
        price: 250000,
        type: 'indoor',
        location: 'Indiranagar',
        badges: ['verified', 'premium', 'ai-pick'],
        available: true,
        matchScore: 94,
        amenities: ['AC Halls', '200 Car Parking', 'In-house Catering', 'Bridal Suite'],
        restrictions: ['No alcohol after 11 PM', 'Music till 11 PM'],
        matchBreakdown: { capacity: 100, budget: 95, location: 100, amenities: 85, availability: 100 }
    },
    {
        id: 'v2',
        name: 'Sunset Gardens',
        image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=600&h=400&fit=crop',
        rating: 4.5,
        reviews: 218,
        capacity: 500,
        price: 180000,
        type: 'outdoor',
        location: 'Whitefield',
        badges: ['verified'],
        available: true,
        matchScore: 87,
        amenities: ['Open Lawn', '100 Car Parking', 'Generator Backup'],
        restrictions: ['Weather dependent', 'No loud music after 10 PM'],
        matchBreakdown: { capacity: 90, budget: 100, location: 80, amenities: 75, availability: 100 }
    },
    {
        id: 'v3',
        name: 'Royal Orchid Resort',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop',
        rating: 4.9,
        reviews: 456,
        capacity: 1000,
        price: 350000,
        type: 'resort',
        location: 'Yelahanka',
        badges: ['premium'],
        available: true,
        matchScore: 91,
        amenities: ['Multiple Halls', 'Pool Area', '300 Rooms', 'Full Alcohol License'],
        restrictions: [],
        matchBreakdown: { capacity: 100, budget: 80, location: 90, amenities: 100, availability: 100 }
    },
    {
        id: 'v4',
        name: 'Lakeside Pavilion',
        image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&h=400&fit=crop',
        rating: 4.6,
        reviews: 189,
        capacity: 400,
        price: 150000,
        type: 'outdoor',
        location: 'Sarjapur',
        badges: ['new'],
        available: true,
        matchScore: 82,
        amenities: ['Lakefront Views', 'Boat Entry', '80 Car Parking'],
        restrictions: ['Limited indoor space'],
        matchBreakdown: { capacity: 70, budget: 100, location: 75, amenities: 80, availability: 100 }
    },
    {
        id: 'v5',
        name: 'City Heights Hotel',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop',
        rating: 4.4,
        reviews: 267,
        capacity: 600,
        price: 200000,
        type: 'hotel',
        location: 'MG Road',
        badges: ['verified'],
        available: false,
        matchScore: 79,
        amenities: ['Central Location', '150 Rooms', 'Valet Parking'],
        restrictions: ['Booked for your date'],
        matchBreakdown: { capacity: 95, budget: 90, location: 100, amenities: 70, availability: 0 }
    }
];

// ============================================
// CATERERS
// ============================================
export const mockCaterers: Service[] = [
    {
        id: 'c1',
        name: 'Royal Kitchens',
        icon: 'utensils',
        price: 0,
        pricePerHead: 800,
        vendor: 'Royal Kitchens',
        rating: 4.7,
        style: 'North Indian',
        status: 'quoted',
        badges: ['verified', 'premium'],
        includes: ['8 Main Courses', 'Live Counters', 'Dessert Station'],
        addOns: [
            { id: 'c1-a1', name: 'Ice Cream Counter', price: 15000 },
            { id: 'c1-a2', name: 'Chaat Counter', price: 12000 }
        ]
    },
    {
        id: 'c2',
        name: 'Udupi Grand',
        icon: 'utensils',
        price: 0,
        pricePerHead: 450,
        vendor: 'Udupi Grand',
        rating: 4.5,
        style: 'South Indian',
        status: 'available',
        badges: ['new'],
        includes: ['5 Main Courses', 'Filter Coffee', 'Traditional Sweets'],
        addOns: []
    },
    {
        id: 'c3',
        name: 'Gourmet Catering',
        icon: 'utensils',
        price: 0,
        pricePerHead: 1500,
        vendor: 'Gourmet Catering',
        rating: 4.9,
        style: 'Multi-Cuisine',
        status: 'quoted',
        badges: ['premium'],
        includes: ['12 Main Courses', 'Continental Options', 'Molecular Desserts', 'Sommelier Service'],
        addOns: [
            { id: 'c3-a1', name: 'Sushi Counter', price: 25000 },
            { id: 'c3-a2', name: 'Wine Pairing', price: 50000 }
        ]
    }
];

// ============================================
// PHOTOGRAPHERS
// ============================================
export const mockPhotographers: Service[] = [
    {
        id: 'p1',
        name: 'PixelStory',
        icon: 'camera',
        price: 75000,
        vendor: 'PixelStory',
        rating: 4.9,
        style: 'Candid + Drone',
        status: 'quoted',
        badges: ['premium'],
        includes: ['8 Hours Coverage', '2 Photographers', '1000+ Edited Photos', '30-min Highlight Video', 'Same-day Preview'],
        addOns: [
            { id: 'p1-a1', name: 'Drone Shots', price: 15000 },
            { id: 'p1-a2', name: 'Pre-wedding Shoot', price: 25000 },
            { id: 'p1-a3', name: 'Photo Booth', price: 10000 }
        ]
    },
    {
        id: 'p2',
        name: 'Flash Studio',
        icon: 'camera',
        price: 40000,
        vendor: 'Flash Studio',
        rating: 4.4,
        style: 'Traditional',
        status: 'available',
        badges: [],
        includes: ['6 Hours Coverage', '1 Photographer', '500 Edited Photos'],
        addOns: []
    },
    {
        id: 'p3',
        name: 'WedShoot Pro',
        icon: 'camera',
        price: 60000,
        vendor: 'WedShoot Pro',
        rating: 4.7,
        style: 'Cinematic',
        status: 'confirmed',
        badges: ['verified'],
        includes: ['8 Hours Coverage', '2 Photographers', '800 Edited Photos', 'Cinematic Trailer'],
        addOns: [
            { id: 'p3-a1', name: 'Full-length Film', price: 20000 }
        ]
    }
];

// ============================================
// ENTERTAINMENT
// ============================================
export const mockEntertainment: Service[] = [
    {
        id: 'e1',
        name: 'DJ Sensation',
        icon: 'music',
        price: 40000,
        vendor: 'DJ Sensation',
        rating: 4.8,
        style: 'Bollywood/EDM',
        status: 'available',
        badges: ['verified'],
        includes: ['4 Hours Performance', '5000W Sound System', 'Stage Lighting', 'Playlist Customization'],
        addOns: [
            { id: 'e1-a1', name: 'Fog Machine', price: 5000 },
            { id: 'e1-a2', name: 'LED Dance Floor', price: 15000 }
        ]
    },
    {
        id: 'e2',
        name: 'Acoustic Soul',
        icon: 'music',
        price: 35000,
        vendor: 'Acoustic Soul',
        rating: 4.9,
        style: 'Live Band',
        status: 'available',
        badges: ['new'],
        includes: ['3 Hours Performance', '5-piece Band', 'Custom Song Requests'],
        addOns: []
    },
    {
        id: 'e3',
        name: 'Rhythm Masters',
        icon: 'music',
        price: 55000,
        vendor: 'Rhythm Masters',
        rating: 4.7,
        style: 'Orchestra + DJ',
        status: 'quoted',
        badges: ['premium'],
        includes: ['5 Hours Performance', '10-piece Orchestra', 'DJ Combo', 'Lighting Package'],
        addOns: [
            { id: 'e3-a1', name: 'Fireworks Display', price: 30000 }
        ]
    }
];

// ============================================
// MAKEOVER
// ============================================
export const mockMakeover: Service[] = [
    {
        id: 'mk1',
        name: 'Glamour Studio',
        icon: 'sparkles',
        price: 25000,
        vendor: 'Glamour Studio',
        rating: 4.8,
        style: 'HD Bridal',
        status: 'available',
        badges: ['verified'],
        includes: ['HD Bridal Makeup', 'Hair Styling', 'Saree Draping', '2 Touch-ups'],
        addOns: [
            { id: 'mk1-a1', name: 'Trial Session', price: 3000 },
            { id: 'mk1-a2', name: 'Family Makeup (5 people)', price: 15000 }
        ]
    },
    {
        id: 'mk2',
        name: 'Bridal Bliss',
        icon: 'sparkles',
        price: 40000,
        vendor: 'Bridal Bliss',
        rating: 4.9,
        style: 'Luxury Airbrush',
        status: 'quoted',
        badges: ['premium'],
        includes: ['Airbrush Makeup', 'Designer Hair', 'Jewellery Setting', 'All-day Artist'],
        addOns: [
            { id: 'mk2-a1', name: 'Groom Styling', price: 8000 }
        ]
    }
];

// ============================================
// DECOR
// ============================================
export const mockDecor: Service[] = [
    {
        id: 'd1',
        name: 'Floral Paradise',
        icon: 'flower',
        price: 80000,
        vendor: 'Floral Paradise',
        rating: 4.7,
        style: 'Traditional Floral',
        status: 'available',
        badges: ['verified'],
        includes: ['Mandap Decoration', 'Stage Setup', 'Entrance Arch', 'Table Centerpieces'],
        addOns: [
            { id: 'd1-a1', name: 'Photo Booth Setup', price: 15000 }
        ]
    },
    {
        id: 'd2',
        name: 'Modern Decor Co',
        icon: 'flower',
        price: 120000,
        vendor: 'Modern Decor Co',
        rating: 4.9,
        style: 'Contemporary',
        status: 'quoted',
        badges: ['premium'],
        includes: ['LED Installations', 'Themed Setup', 'Lounge Areas', 'Suspended Florals'],
        addOns: []
    }
];

// ============================================
// TEMPLATES (for legacy support)
// ============================================
export const mockTemplates: Template[] = [
    {
        id: 't1',
        name: 'Royal Palace Wedding',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfe22?w=800&q=80',
        cost: 2500000,
        guests: 400,
        location: 'Udaipur',
        matchScore: 96,
        description: 'Luxury palace wedding with traditional grandeur'
    },
    {
        id: 't2',
        name: 'Garden Celebration',
        image: 'https://images.unsplash.com/photo-1519225421980-715cb0202128?w=800&q=80',
        cost: 800000,
        guests: 250,
        location: 'Bangalore',
        matchScore: 92,
        description: 'Elegant outdoor garden ceremony'
    },
    {
        id: 't3',
        name: 'Beachside Bliss',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
        cost: 1200000,
        guests: 150,
        location: 'Goa',
        matchScore: 88,
        description: 'Intimate beach wedding with sunset views'
    }
];

// ============================================
// CURATED PACKAGES
// ============================================
export const mockPackages: Package[] = [
    {
        id: 'pkg1',
        name: 'Royal Palace Wedding',
        tier: 'premium',
        image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop',
        totalCost: 820000,
        originalCost: 910000,
        matchScore: 94,
        eventsUsed: 127,
        avgRating: 4.9,
        venue: mockVenues[0],
        caterer: mockCaterers[0],
        photographer: mockPhotographers[0],
        entertainment: mockEntertainment[0],
        makeover: mockMakeover[0],
        decor: mockDecor[0],
        whyMatched: [
            'Guest count perfect fit (500 → venue capacity 600)',
            'Budget aligned (you: ₹8L, package: ₹8.2L)',
            'Date available for ALL vendors',
            'Location match (Indiranagar)',
            'Preference match (Veg + Non-veg ✓)'
        ]
    },
    {
        id: 'pkg2',
        name: 'Garden Elegance',
        tier: 'budget',
        image: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?w=600&h=400&fit=crop',
        totalCost: 650000,
        originalCost: 720000,
        matchScore: 87,
        eventsUsed: 89,
        avgRating: 4.7,
        venue: mockVenues[1],
        caterer: mockCaterers[1],
        photographer: mockPhotographers[1],
        entertainment: mockEntertainment[1],
        makeover: mockMakeover[0],
        decor: mockDecor[0],
        whyMatched: [
            'Budget-friendly option',
            'Outdoor garden setting requested',
            'All vendors available on date',
            'Whitefield location (nearby)'
        ]
    },
    {
        id: 'pkg3',
        name: 'Luxury Grand Affair',
        tier: 'luxury',
        image: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&h=400&fit=crop',
        totalCost: 1200000,
        originalCost: 1350000,
        matchScore: 91,
        eventsUsed: 43,
        avgRating: 4.95,
        venue: mockVenues[2],
        caterer: mockCaterers[2],
        photographer: mockPhotographers[0],
        entertainment: mockEntertainment[2],
        makeover: mockMakeover[1],
        decor: mockDecor[1],
        whyMatched: [
            'Premium vendors across all categories',
            'Resort with accommodation included',
            'Multi-cuisine gourmet catering',
            'Full entertainment package'
        ]
    }
];

// ============================================
// ADD-ONS
// ============================================
export const mockAddOns: AddOn[] = [
    {
        id: 'ao1',
        name: 'Drone Videography',
        icon: '🎥',
        description: 'Aerial shots for grand entry',
        price: 25000,
        popularityPercent: 78
    },
    {
        id: 'ao2',
        name: 'Mehendi Artist',
        icon: '🌺',
        description: 'Traditional designs, 50 guests',
        price: 15000,
        popularityPercent: 85
    },
    {
        id: 'ao3',
        name: 'Valet Parking',
        icon: '🚗',
        description: 'Managed parking for 100 cars',
        price: 20000,
        popularityPercent: 65
    },
    {
        id: 'ao4',
        name: 'Fireworks Display',
        icon: '🎆',
        description: '5-minute grand finale show',
        price: 35000,
        popularityPercent: 45
    },
    {
        id: 'ao5',
        name: 'Live Streaming',
        icon: '📡',
        description: 'For guests who can\'t attend',
        price: 18000,
        popularityPercent: 72
    }
];

// ============================================
// MENU ITEMS
// ============================================
export const mockMenuItems: MenuItem[] = [
    // Starters
    { id: 'menu-1', name: 'Paneer Tikka', category: 'starters', isVeg: true },
    { id: 'menu-2', name: 'Chicken Malai Kebab', category: 'starters', isVeg: false },
    { id: 'menu-3', name: 'Veg Spring Rolls', category: 'starters', isVeg: true },
    { id: 'menu-4', name: 'Fish Fingers', category: 'starters', isVeg: false },
    { id: 'menu-5', name: 'Hara Bhara Kebab', category: 'starters', isVeg: true },
    // Main Course
    { id: 'menu-6', name: 'Butter Chicken', category: 'main', isVeg: false },
    { id: 'menu-7', name: 'Paneer Butter Masala', category: 'main', isVeg: true },
    { id: 'menu-8', name: 'Dal Makhani', category: 'main', isVeg: true },
    { id: 'menu-9', name: 'Biryani', category: 'main', isVeg: false },
    { id: 'menu-10', name: 'Naan/Roti', category: 'main', isVeg: true },
    { id: 'menu-11', name: 'Vegetable Pulao', category: 'main', isVeg: true },
    // Desserts
    { id: 'menu-12', name: 'Gulab Jamun', category: 'desserts', isVeg: true },
    { id: 'menu-13', name: 'Ice Cream Station', category: 'desserts', isVeg: true },
    { id: 'menu-14', name: 'Kheer', category: 'desserts', isVeg: true },
    // Beverages
    { id: 'menu-15', name: 'Mocktails', category: 'beverages', isVeg: true },
    { id: 'menu-16', name: 'Fresh Juices', category: 'beverages', isVeg: true }
];

// ============================================
// SOCIAL PROOF
// ============================================
export const mockSocialProof: SocialProofItem[] = [
    { id: 'sp1', type: 'booking', message: '🔥 Riya just booked The Grand Ballroom for Dec 2025', timestamp: new Date() },
    { id: 'sp2', type: 'completion', message: '👰 Arun\'s corporate event completed (₹6.2L, 4.9★)', timestamp: new Date() },
    { id: 'sp3', type: 'trending', message: '📸 125 events happening this month', timestamp: new Date() },
    { id: 'sp4', type: 'booking', message: '🎂 Priya booked Birthday Bash package', timestamp: new Date() },
    { id: 'sp5', type: 'trending', message: '🔥 12 weddings happening this weekend', timestamp: new Date() }
];

// ============================================
// HELPER FUNCTIONS
// ============================================
export const getServicesByType = (type: 'caterer' | 'photographer' | 'entertainment' | 'makeover' | 'decor'): Service[] => {
    switch (type) {
        case 'caterer': return mockCaterers;
        case 'photographer': return mockPhotographers;
        case 'entertainment': return mockEntertainment;
        case 'makeover': return mockMakeover;
        case 'decor': return mockDecor;
        default: return [];
    }
};

export const getVenuesByFilter = (filters: {
    minPrice?: number;
    maxPrice?: number;
    minCapacity?: number;
    maxCapacity?: number;
    type?: Venue['type'];
    location?: string;
}): Venue[] => {
    return mockVenues.filter(venue => {
        if (filters.minPrice && venue.price < filters.minPrice) return false;
        if (filters.maxPrice && venue.price > filters.maxPrice) return false;
        if (filters.minCapacity && venue.capacity < filters.minCapacity) return false;
        if (filters.maxCapacity && venue.capacity > filters.maxCapacity) return false;
        if (filters.type && venue.type !== filters.type) return false;
        if (filters.location && !venue.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
        return true;
    });
};

export const calculatePackageSavings = (pkg: Package): number => {
    return pkg.originalCost - pkg.totalCost;
};

export const getDateDemand = (date: string): 'low' | 'medium' | 'high' => {
    const d = new Date(date);
    const dayOfWeek = d.getDay();
    // Weekend = high demand
    if (dayOfWeek === 0 || dayOfWeek === 6) return 'high';
    // Friday = medium demand
    if (dayOfWeek === 5) return 'medium';
    // Weekdays = low demand
    return 'low';
};
